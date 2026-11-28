"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BatteryCharging,
  Calculator,
  CreditCard,
  PackageSearch,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import api from "@/src/api";
import { AnimatedCounter, AuroraBackground, Reveal } from "@/src/components/motion";
import { formatNaira } from "@/src/utils/money";

type ProductModel = {
  id: number;
  model_name: string;
  product_name?: string;
  company_name?: string;
  cash_price: number | string;
  installment_price?: number | string;
  down_payment?: number | string;
  installment_months: number;
  installment_allowed: boolean;
  default_image?: string;
  other_images?: string[];
  stock_quantity: number;
  is_available: boolean;
  is_featured: boolean;
  features?: Record<string, string>;
};

type Product = { id: number; name: string; models: ProductModel[] };
type Company = { id: number; name: string; company_type: string; products: Product[] };

function useDebounced<T>(value: T, delay = 350) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

const inputCls =
  "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-900";

export default function ProductsPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    product: "",
    model: "",
    company: "",
    min_price: "",
    max_price: "",
    installmentOnly: false,
  });
  const debounced = useDebounced(filters);

  const models = useMemo(
    () =>
      companies.flatMap((company) =>
        company.products.flatMap((product) =>
          product.models.map((model) => ({ ...model, product_name: product.name, company_name: company.name }))
        )
      ),
    [companies]
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (debounced.product) params.append("product", debounced.product);
    if (debounced.model) params.append("model", debounced.model);
    if (debounced.company) params.append("company", debounced.company);
    if (debounced.min_price) params.append("min_price", debounced.min_price);
    if (debounced.max_price) params.append("max_price", debounced.max_price);
    if (debounced.installmentOnly) params.append("installment_allowed", "true");

    let cancelled = false;
    setLoading(true);
    setError("");
    api
      .get(`v1/customer-awol/companies-products?${params.toString()}`)
      .then((res) => !cancelled && setCompanies(res.data || []))
      .catch(() => !cancelled && setError("We couldn't load products right now. Please try again shortly."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  const set = (k: keyof typeof filters) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFilters((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const activeFilters = Object.entries(filters).filter(([k, v]) => k !== "product" && Boolean(v)).length;
  const clear = () => setFilters({ product: "", model: "", company: "", min_price: "", max_price: "", installmentOnly: false });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <AuroraBackground className="opacity-70" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-8 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1 text-sm font-medium text-brand-700 backdrop-blur dark:border-brand-800 dark:bg-slate-900/60 dark:text-brand-300"
            >
              <ShieldCheck size={16} /> Cash, Easy Buy and solar-ready products
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white md:text-6xl"
            >
              The AWOL <span className="text-gradient">store</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300"
            >
              Compare solar, mobility and energy devices with clear cash prices, installment terms and an eligibility check before you apply.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a href="#products" className="btn-primary btn-shine">
                <ShoppingBag size={18} /> Browse products
              </a>
              <Link href="/customer/solar/calculator" className="btn-ghost">
                <Calculator size={18} /> Solar calculator
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-2xl"
          >
            <div className="absolute -right-16 -top-16 h-48 w-48 animate-blob rounded-full bg-brand-500/40 blur-3xl" />
            <div className="relative grid grid-cols-3 gap-3">
              {[
                { label: "Products", value: models.length },
                { label: "Easy Buy", value: models.filter((m) => m.installment_allowed).length },
                { label: "Featured", value: models.filter((m) => m.is_featured).length },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-3xl font-bold">
                    {loading ? <span className="inline-block h-8 w-10 animate-pulse rounded bg-white/20" /> : <AnimatedCounter key={s.value} value={s.value} duration={1} />}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wide text-slate-300">{s.label}</div>
                </div>
              ))}
            </div>
            <p className="relative mt-4 flex gap-2 text-sm leading-6 text-slate-300">
              <CreditCard size={18} className="mt-0.5 shrink-0 text-brand-300" />
              Easy Buy estimates use income, existing debt, down payment, guarantor details and product terms. Final approval needs staff verification.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters + grid */}
      <section id="products" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-6 md:px-6">
        <Reveal>
          <div className="card p-3">
            <div className="flex gap-3">
              <label className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input value={filters.product} onChange={set("product")} placeholder="Search products — e.g. inverter, e-bike" className={`${inputCls} pl-11`} aria-label="Search products" />
              </label>
              <button type="button" onClick={() => setShowFilters((v) => !v)} className="btn-ghost relative !px-4" aria-expanded={showFilters}>
                <SlidersHorizontal size={18} />
                <span className="hidden sm:inline">Filters</span>
                {activeFilters > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-brand-500 text-[11px] font-bold text-white"
                  >
                    {activeFilters}
                  </motion.span>
                )}
              </button>
            </div>
            <AnimatePresence initial={false}>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.7fr_0.7fr_auto_auto]">
                    <input value={filters.model} onChange={set("model")} placeholder="Model" className={inputCls} aria-label="Model" />
                    <input value={filters.company} onChange={set("company")} placeholder="Brand / company" className={inputCls} aria-label="Company" />
                    <input type="number" min={0} value={filters.min_price} onChange={set("min_price")} placeholder="Min ₦" className={inputCls} aria-label="Minimum price" />
                    <input type="number" min={0} value={filters.max_price} onChange={set("max_price")} placeholder="Max ₦" className={inputCls} aria-label="Maximum price" />
                    <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium dark:border-slate-700">
                      <input type="checkbox" checked={filters.installmentOnly} onChange={set("installmentOnly")} className="rounded text-brand-600 focus:ring-brand-500" />
                      Easy Buy only
                    </label>
                    <button type="button" onClick={clear} className="inline-flex h-11 items-center justify-center gap-1 rounded-xl px-3 text-sm font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                      <X size={16} /> Clear
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {error && (
          <div role="alert" className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {loading && models.length === 0
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="card overflow-hidden">
                  <div className="skeleton aspect-[4/3] rounded-none" />
                  <div className="space-y-3 p-4">
                    <div className="skeleton h-3 w-1/3" />
                    <div className="skeleton h-5 w-3/4" />
                    <div className="skeleton h-6 w-1/2" />
                  </div>
                </div>
              ))
            : (
              <AnimatePresence mode="popLayout">
                {models.map((model, i) => (
                  <motion.div
                    key={model.id}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: Math.min(i, 12) * 0.04 }}
                  >
                    <Link
                      href={`/customer/products/${model.id}`}
                      className={`card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-glow ${loading ? "opacity-60" : ""}`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                        {model.default_image ? (
                          <Image
                            src={model.default_image}
                            alt={model.model_name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-brand-500">
                            <BatteryCharging size={48} className="transition-transform duration-500 group-hover:scale-125" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="absolute left-3 top-3 flex gap-2">
                          {model.is_featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-sun-400 px-2.5 py-1 text-xs font-bold text-ink shadow">
                              <Sparkles size={12} /> Featured
                            </span>
                          )}
                          {model.installment_allowed && (
                            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brand-700 shadow backdrop-blur dark:bg-slate-900/90 dark:text-brand-300">
                              Easy Buy
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <div className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{model.company_name}</div>
                        <h2 className="mt-1 line-clamp-2 min-h-12 text-base font-semibold leading-6 text-slate-950 dark:text-white">{model.model_name}</h2>
                        <div className="mt-auto pt-3">
                          <div className="text-xl font-bold text-brand-700 dark:text-brand-300">{formatNaira(model.cash_price)}</div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {model.installment_allowed
                              ? `or ${formatNaira(model.installment_price)} over ${model.installment_months} months`
                              : model.stock_quantity > 0
                              ? `${model.stock_quantity} in stock`
                              : "Confirm availability"}
                          </div>
                          <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300">
                            View product
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
        </div>

        {!loading && !error && models.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700"
          >
            <motion.span animate={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}>
              <PackageSearch size={44} className="text-slate-400" />
            </motion.span>
            <p className="mt-4 font-medium text-slate-700 dark:text-slate-200">No products match these filters.</p>
            <button type="button" onClick={clear} className="btn-ghost mt-5">
              Clear filters
            </button>
          </motion.div>
        )}
      </section>
    </div>
  );
}
