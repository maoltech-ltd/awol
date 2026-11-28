"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { AlertTriangle, ArrowRight, Banknote, Package, Plus, UserPlus, Users, Wallet } from "lucide-react";
import api from "@/src/api";
import type { RootState } from "@/src/redux/store";
import StatCard from "@/src/components/Dashboard/StatCard";
import RevenueChart, { type RevenuePoint } from "@/src/components/Dashboard/RevenueChart";
import { Stagger, StaggerItem, staggerContainer } from "@/src/components/motion";
import { formatNaira } from "@/src/utils/money";

type Payment = {
  id: number;
  amount_paid: string;
  payment_date: string;
  method: string;
  customer_name?: string;
  product_name?: string;
  model_name?: string;
};

type Defaulter = { id: number; balance: string; customer_name?: string };

type Data = {
  customers: number;
  products: number;
  payments: Payment[];
  defaulters: Defaulter[];
};

const monthKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}`;

export default function Dashboard() {
  const token = useSelector((s: RootState) => s.user.token);
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    const since = new Date();
    since.setMonth(since.getMonth() - 5, 1);
    const dateFrom = since.toISOString().slice(0, 10);

    let cancelled = false;
    Promise.allSettled([
      api.get("v1/awol/customers/?page_size=1", { headers }),
      api.get("v1/awol/products/?page_size=1", { headers }),
      api.get(`v1/awol/payments/?page_size=100&date_from=${dateFrom}`, { headers }),
      api.get("v1/awol/customers/defaulters/", { headers }),
    ]).then(([c, p, pay, d]) => {
      if (cancelled) return;
      const val = <T,>(r: PromiseSettledResult<any>, pick: (x: any) => T, fallback: T) =>
        r.status === "fulfilled" ? pick(r.value.data) : fallback;
      if ([c, p, pay, d].every((r) => r.status === "rejected")) {
        setError("Couldn't load dashboard data. Check your connection and try again.");
      }
      setData({
        customers: val(c, (x) => x.count ?? x.length ?? 0, 0),
        products: val(p, (x) => x.count ?? x.length ?? 0, 0),
        payments: val(pay, (x) => x.results ?? x, [] as Payment[]),
        defaulters: val(d, (x) => x.results ?? x, [] as Defaulter[]),
      });
    });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const { chart, thisMonth, overdueBalance } = useMemo(() => {
    const months: RevenuePoint[] = [];
    const idx: Record<string, number> = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      idx[monthKey(d)] = months.length;
      months.push({ month: d.toLocaleDateString("en-NG", { month: "short" }), revenue: 0 });
    }
    let current = 0;
    for (const p of data?.payments ?? []) {
      const d = new Date(p.payment_date);
      const k = monthKey(d);
      const amt = Number(p.amount_paid || 0);
      if (k in idx) months[idx[k]].revenue += amt;
      if (k === monthKey(now)) current += amt;
    }
    const overdue = (data?.defaulters ?? []).reduce((s, d) => s + Number(d.balance || 0), 0);
    return { chart: months, thisMonth: current, overdueBalance: overdue };
  }, [data]);

  const loading = data === null;
  const money = (n: number) => formatNaira(n);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-emerald-500 to-teal-500 bg-[length:200%_auto] p-6 text-white shadow-glow animate-gradient-x md:p-8"
      >
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Installment overview</h2>
            <p className="mt-1 text-brand-50">Track collections, customers and overdue plans at a glance.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/payments/new" className="btn bg-white text-brand-700 shadow-lg hover:bg-brand-50">
              <Plus size={16} /> Record payment
            </Link>
            <Link href="/customers/new" className="btn border border-white/40 text-white hover:bg-white/10">
              <UserPlus size={16} /> New customer
            </Link>
          </div>
        </div>
      </motion.div>

      {error && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      <motion.div variants={staggerContainer(0.08)} initial="hidden" animate="show" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Collected this month" value={loading ? null : thisMonth} format={money} icon={<Banknote size={20} />} tone="brand" />
        <StatCard title="Customers" value={loading ? null : data!.customers} icon={<Users size={20} />} tone="sky" hint="Registered on AWOL" />
        <StatCard title="Products" value={loading ? null : data!.products} icon={<Package size={20} />} tone="sun" hint="In the catalogue" />
        <StatCard
          title="Overdue plans"
          value={loading ? null : data!.defaulters.length}
          icon={<AlertTriangle size={20} />}
          tone="red"
          hint={loading ? undefined : `${formatNaira(overdueBalance)} outstanding`}
        />
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <RevenueChart data={chart} loading={loading} />

        <div className="card flex flex-col p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-950 dark:text-white">Recent payments</h3>
            <Link href="/payments" className="group inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400">
              View all <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-4 flex-1">
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="skeleton h-12 w-full" />
                ))}
              </div>
            ) : data!.payments.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                <Wallet size={28} className="text-slate-300 dark:text-slate-600" />
                No payments recorded in the last 6 months.
              </div>
            ) : (
              <Stagger className="divide-y divide-slate-100 dark:divide-slate-800" inView={false} stagger={0.06}>
                {data!.payments.slice(0, 6).map((p) => (
                  <StaggerItem key={p.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-xs font-bold uppercase text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                        {(p.customer_name || "?").slice(0, 2)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">{p.customer_name || "Customer"}</p>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {[p.product_name, p.model_name].filter(Boolean).join(" · ") || p.method}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">+{formatNaira(p.amount_paid)}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(p.payment_date).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </div>
        </div>
      </div>

      {!loading && data!.defaulters.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Link
            href="/defaulters"
            className="card group flex items-center justify-between gap-4 border-red-200 p-5 transition hover:shadow-lg dark:border-red-900/50"
          >
            <div className="flex items-center gap-4">
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950/60 dark:text-red-400">
                <span className="absolute inset-0 animate-ping rounded-xl bg-red-400/30" />
                <AlertTriangle size={20} />
              </span>
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">
                  {data!.defaulters.length} plan{data!.defaulters.length === 1 ? "" : "s"} past due
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{formatNaira(overdueBalance)} outstanding — follow up today.</p>
              </div>
            </div>
            <ArrowRight className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-red-500" />
          </Link>
        </motion.div>
      )}
    </div>
  );
}
