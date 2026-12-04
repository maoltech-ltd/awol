"use client";

import { motion } from "framer-motion";

/** Animated placeholder shown while back-office data loads. */
export default function PageLoader({ label = "Loading…", rows = 4 }: { label?: string; rows?: number }) {
  return (
    <div className="mx-auto max-w-7xl space-y-4" role="status" aria-live="polite">
      <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-500" />
        </span>
        {label}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="skeleton h-20 w-full rounded-2xl"
        />
      ))}
    </div>
  );
}
