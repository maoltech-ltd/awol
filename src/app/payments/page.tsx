"use client";

import { useEffect, useState } from "react";
import { useAppDispatch } from "@/src/redux/hooks/dispatch";
import { useSelector } from "react-redux";
import { RootState } from "@/src/redux/store";
import { fetchPayments, Payment } from "@/src/redux/slice/awol/paymentSlice";

type Filters = {
  search: string;
  receiver: string;
  customer: string;
  product: string;
  model: string;
  min_amount: string;
  max_amount: string;
  date_from: string;
  date_to: string;
};

const EMPTY_FILTERS: Filters = {
  search: "",
  receiver: "",
  customer: "",
  product: "",
  model: "",
  min_amount: "",
  max_amount: "",
  date_from: "",
  date_to: "",
};

const TEXT_FILTERS: { key: keyof Filters; placeholder: string }[] = [
  { key: "search", placeholder: "Search..." },
  { key: "receiver", placeholder: "Receiver" },
  { key: "customer", placeholder: "Customer" },
  { key: "product", placeholder: "Product" },
  { key: "model", placeholder: "Model" },
];

const currency = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });

const inputClass =
  "rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400";

function useDebounced<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function pageFromUrl(url: string | null): number | null {
  if (!url) return null;
  try {
    return Number(new URL(url).searchParams.get("page") || 1);
  } catch {
    return null;
  }
}

export default function PaymentsPage() {
  const dispatch = useAppDispatch();
  const { token } = useSelector((state: RootState) => state.user);
  const { payments, status, error, next, previous, count } = useSelector((state: RootState) => state.payment);

  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const debouncedFilters = useDebounced(filters);

  useEffect(() => {
    if (!token) return;
    const params: Record<string, string | number> = { page };
    for (const [k, v] of Object.entries(debouncedFilters)) if (v) params[k] = v;
    dispatch(fetchPayments({ token, params }));
  }, [token, debouncedFilters, page, dispatch]);

  // Any filter change goes back to page 1.
  const setFilter = (key: keyof Filters) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((f) => ({ ...f, [key]: e.target.value }));
    setPage(1);
  };

  const nextPage = pageFromUrl(next);
  const prevPage = pageFromUrl(previous);
  const loading = status === "loading" || status === "idle";

  return (
    <div className="min-h-screen bg-slate-50 p-2 text-slate-900 sm:p-6 dark:bg-slate-950 dark:text-slate-100">
      <div className="mb-8 flex items-baseline justify-between">
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Payments</h1>
        {status === "succeeded" && <span className="text-sm text-slate-500">{count} total</span>}
      </div>

      {/* FILTERS — kept mounted while loading so inputs don't lose focus */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        {TEXT_FILTERS.map((f) => (
          <input
            key={f.key}
            placeholder={f.placeholder}
            value={filters[f.key]}
            onChange={setFilter(f.key)}
            className={inputClass}
          />
        ))}
        <input type="number" placeholder="Min Amount" className={inputClass} value={filters.min_amount} onChange={setFilter("min_amount")} />
        <input type="number" placeholder="Max Amount" className={inputClass} value={filters.max_amount} onChange={setFilter("max_amount")} />
        <input type="date" aria-label="From date" className={inputClass} value={filters.date_from} onChange={setFilter("date_from")} />
        <input type="date" aria-label="To date" className={inputClass} value={filters.date_to} onChange={setFilter("date_to")} />
      </div>

      {status === "failed" ? (
        <div className="rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      ) : (
        <div className="relative overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {loading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 dark:bg-slate-900/60">
              <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-t-2 border-emerald-500" />
            </div>
          )}
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-emerald-50 text-slate-700 dark:bg-emerald-950/40 dark:text-slate-200">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Product</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Method</th>
                <th className="p-4">Date</th>
                <th className="p-4">Receiver</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-200">
              {payments.length === 0 && !loading && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-sm text-slate-500">No payments found.</td>
                </tr>
              )}
              {payments.map((p) => (
                <tr key={p.id} className="transition hover:bg-emerald-50 dark:hover:bg-emerald-950/30">
                  <td className="p-4">{p.customer_name}</td>
                  <td className="p-4">{p.product_name} - {p.model_name}</td>
                  <td className="p-4 font-semibold text-emerald-700 dark:text-emerald-300">
                    {currency.format(Number(p.amount_paid))}
                  </td>
                  <td className="p-4">{p.method}</td>
                  <td className="p-4">{p.payment_date}</td>
                  <td className="p-4">{p.received_by}</td>
                  <td className="p-4">
                    <button
                      onClick={() => setSelectedPayment(p)}
                      className="font-medium text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* DETAILS DRAWER */}
      {selectedPayment && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm"
          onClick={() => setSelectedPayment(null)}
        >
          <div
            className="w-full bg-white p-6 text-slate-900 shadow-2xl md:w-[400px] dark:bg-slate-900 dark:text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setSelectedPayment(null)} className="mb-4 text-red-500">
              Close
            </button>
            <h2 className="mb-4 text-xl font-semibold text-slate-950 dark:text-white">Payment Details</h2>
            <div className="space-y-2 text-slate-700 dark:text-slate-300">
              <p><b>Customer:</b> {selectedPayment.customer_name}</p>
              <p><b>Product:</b> {selectedPayment.product_name}</p>
              <p><b>Model:</b> {selectedPayment.model_name}</p>
              <p className="font-bold text-emerald-700 dark:text-emerald-300">
                {currency.format(Number(selectedPayment.amount_paid))}
              </p>
              <p><b>Method:</b> {selectedPayment.method}</p>
              <p><b>Reference:</b> {selectedPayment.reference || "—"}</p>
              <p><b>Date:</b> {selectedPayment.payment_date}</p>
              <p><b>Notes:</b> {selectedPayment.notes || "—"}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between">
        <button
          disabled={!prevPage || loading}
          onClick={() => prevPage && setPage(prevPage)}
          className="rounded-md bg-slate-200 px-4 py-2 text-slate-800 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-100"
        >
          Previous
        </button>
        <span className="text-sm text-slate-500">Page {page}</span>
        <button
          disabled={!nextPage || loading}
          onClick={() => nextPage && setPage(nextPage)}
          className="rounded-md bg-slate-200 px-4 py-2 text-slate-800 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-100"
        >
          Next
        </button>
      </div>
    </div>
  );
}
