"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/src/redux/store";
import { useAppDispatch } from "@/src/redux/hooks/dispatch";
import { fetchDefaults } from "@/src/redux/slice/awol/defaultSlice";

const currency = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
const DAY = 24 * 60 * 60 * 1000;

function daysOverdue(due: string | null) {
  if (!due) return 0;
  return Math.max(0, Math.floor((Date.now() - new Date(due).getTime()) / DAY));
}

function overdueTone(days: number) {
  if (days > 60) return "bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300";
  if (days > 30) return "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300";
  return "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300";
}

export default function DefaultersClient() {
  const dispatch = useAppDispatch();
  const { customers, status, error } = useSelector((state: RootState) => state.default);
  const token = useSelector((state: RootState) => state.user.token);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (token) dispatch(fetchDefaults({ token }));
  }, [token, dispatch]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((s) =>
      !q ||
      [s.customer_name, s.customer_phone, s.product_model?.product_name, s.product_model?.model_name]
        .some((v) => v?.toLowerCase().includes(q))
    );
  }, [customers, search]);

  const totalOutstanding = rows.reduce((sum, s) => sum + Number(s.balance || 0), 0);

  return (
    <div className="mx-auto max-w-7xl p-2 text-slate-900 sm:p-6 dark:text-slate-100">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950 sm:text-3xl dark:text-white">Defaulters</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Active installment contracts past their next due date.
          </p>
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone or product…"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-emerald-600 sm:w-72 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-emerald-400"
        />
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Overdue contracts</p>
          <p className="mt-1 text-2xl font-semibold">{rows.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Outstanding balance</p>
          <p className="mt-1 text-2xl font-semibold">{currency.format(totalOutstanding)}</p>
        </div>
      </div>

      {status === "loading" && customers.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500">Loading defaulters…</p>
      ) : status === "failed" ? (
        <div className="flex items-center justify-between rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          <span>{error}</span>
          <button onClick={() => token && dispatch(fetchDefaults({ token }))} className="font-medium underline">
            Retry
          </button>
        </div>
      ) : rows.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500">
          {customers.length === 0 ? "No overdue contracts. 🎉" : "No matches."}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-emerald-50 text-slate-700 dark:bg-emerald-950/40 dark:text-slate-200">
              <tr>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Product</th>
                <th className="p-4 text-right font-medium">Monthly</th>
                <th className="p-4 text-right font-medium">Balance</th>
                <th className="p-4 font-medium">Due date</th>
                <th className="p-4 font-medium">Overdue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {rows.map((s) => {
                const days = daysOverdue(s.next_due_date);
                return (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-4">
                      <Link href={`/customers/single/${s.customer}`} className="font-medium text-emerald-700 hover:underline dark:text-emerald-400">
                        {s.customer_name || `Customer #${s.customer}`}
                      </Link>
                      {s.customer_phone && (
                        <a href={`tel:${s.customer_phone}`} className="block text-xs text-slate-500 hover:underline">
                          {s.customer_phone}
                        </a>
                      )}
                    </td>
                    <td className="p-4">
                      {s.product_model ? (
                        <>
                          <span>{s.product_model.product_name}</span>
                          <span className="block text-xs text-slate-500">{s.product_model.model_name}</span>
                        </>
                      ) : "—"}
                    </td>
                    <td className="p-4 text-right tabular-nums">{currency.format(Number(s.monthly_payment))}</td>
                    <td className="p-4 text-right font-medium tabular-nums">{currency.format(Number(s.balance))}</td>
                    <td className="p-4">{s.next_due_date ? new Date(s.next_due_date).toLocaleDateString("en-NG") : "—"}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${overdueTone(days)}`}>
                        {days} day{days === 1 ? "" : "s"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
