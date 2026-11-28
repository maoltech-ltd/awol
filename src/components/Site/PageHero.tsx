"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { AuroraBackground, SplitWords } from "../motion";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <AuroraBackground className="opacity-80" />
      <div className="relative mx-auto max-w-5xl px-6 pb-16 pt-12 text-center md:pt-16">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex rounded-full border border-brand-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-700 backdrop-blur dark:border-brand-800 dark:bg-slate-900/60 dark:text-brand-300"
          >
            {eyebrow}
          </motion.span>
        )}
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white md:text-6xl">
          <SplitWords text={title} delay={0.1} />
        </h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300"
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-8">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
