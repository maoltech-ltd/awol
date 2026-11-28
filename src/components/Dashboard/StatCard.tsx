"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { AnimatedCounter, fadeUpItem } from "../motion";

interface Props {
  title: string;
  value: number | null;
  icon: ReactNode;
  hint?: string;
  prefix?: string;
  tone?: "brand" | "sun" | "sky" | "red";
  format?: (n: number) => string;
}

const TONES = {
  brand: "from-brand-400 to-brand-600 shadow-brand-500/30",
  sun: "from-sun-300 to-sun-500 shadow-sun-500/30",
  sky: "from-sky-400 to-indigo-500 shadow-sky-500/30",
  red: "from-rose-400 to-red-600 shadow-red-500/30",
};

export default function StatCard({ title, value, icon, hint, prefix, tone = "brand", format }: Props) {
  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="card group relative overflow-hidden p-5"
    >
      <div
        aria-hidden
        className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-10 blur-xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-25 ${TONES[tone]}`}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white md:text-3xl">
            {value === null ? (
              <span className="skeleton block h-8 w-28" />
            ) : (
              <AnimatedCounter value={value} prefix={prefix} format={format} />
            )}
          </div>
          {hint && <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
        </div>
        <motion.div
          whileHover={{ rotate: 12, scale: 1.1 }}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg ${TONES[tone]}`}
        >
          {icon}
        </motion.div>
      </div>
    </motion.div>
  );
}
