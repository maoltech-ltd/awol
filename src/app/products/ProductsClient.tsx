"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "@/src/redux/store";
import { useAppDispatch } from "@/src/redux/hooks/dispatch";
import useMounted from "@/src/redux/hooks/useMounted";
import { fetchProducts } from "@/src/redux/slice/awol/productSlice";
import PageLoader from "@/src/components/PageLoader";

export default function ProductsClient({ page }: { page: number }) {
  const dispatch = useAppDispatch();
  const { products, status } = useSelector((state: RootState) => state.product);
  const user = useSelector((state: RootState) => state.user);
  const mounted = useMounted();

  useEffect(() => {
    if (!user?.token) return;
    dispatch(fetchProducts({ token: user.token, page }));
  }, [user?.token, page, dispatch]);

  if (!mounted) return null;
  if (!user?.token) return <div className="p-6 text-slate-800 dark:text-slate-100">Please login</div>;
  if (status === "loading") return <PageLoader />;
  if (status === "failed") return <div className="p-6 text-slate-800 dark:text-slate-100">Failed to load products.</div>;

  return (
    <div className="mx-auto max-w-7xl text-slate-900 dark:text-slate-100">
      <div className="flex justify-between mb-6 items-center">
        <h1 className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">Products</h1>

        <div className="flex gap-3">
          <Link href="/products/product" className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400">
            Add Product
          </Link>
          <Link href="/products/model" className="rounded-xl border border-emerald-700 bg-white px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50 dark:border-emerald-400 dark:bg-slate-900 dark:text-emerald-200 dark:hover:bg-slate-800">
            Add Model
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        {products.map((p: any, i: number) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{p.name}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">Company #{p.company}</p>
              </div>

              <Link
                href={`/products/single/${p.id}`}
                className="font-medium text-emerald-700 hover:underline dark:text-emerald-300"
              >
                View
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
