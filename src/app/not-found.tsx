"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Zap } from "lucide-react";
import { AuroraBackground } from "../components/motion";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-24">
      <AuroraBackground />
      <div className="relative text-center">
        <div className="flex items-center justify-center gap-2 text-8xl font-extrabold tracking-tighter text-slate-950 dark:text-white md:text-9xl">
          <motion.span initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", delay: 0.05 }}>
            4
          </motion.span>
          <motion.span
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 160, delay: 0.2 }}
            className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-sun-300 shadow-glow md:h-32 md:w-32"
          >
            <motion.span animate={{ opacity: [1, 0.3, 1, 0.6, 1] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}>
              <Zap size={56} fill="currentColor" />
            </motion.span>
          </motion.span>
          <motion.span initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", delay: 0.1 }}>
            4
          </motion.span>
        </div>
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 text-2xl font-bold text-slate-950 dark:text-white md:text-3xl">
          Looks like this page lost power
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-3 text-slate-600 dark:text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-primary btn-shine">
            <ArrowLeft size={16} /> Back home
          </Link>
          <Link href="/customer/products" className="btn-ghost">
            Browse products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
