"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BatteryCharging, Bike, Sun, Zap } from "lucide-react";
import type { ReactNode } from "react";
import AwolLogo, { AwolMark } from "../Brand/Logo";
import { AuroraBackground } from "../motion";

const floating = [
  { icon: Sun, className: "left-[12%] top-[18%]", delay: 0 },
  { icon: Bike, className: "right-[14%] top-[30%]", delay: 1.2 },
  { icon: BatteryCharging, className: "left-[18%] bottom-[22%]", delay: 2.1 },
  { icon: Zap, className: "right-[20%] bottom-[16%]", delay: 0.6 },
];

export default function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen bg-white dark:bg-slate-950 lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-950 lg:block">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="absolute -left-24 top-1/4 h-96 w-96 animate-blob rounded-full bg-brand-400/40 blur-3xl" />
        <div className="absolute -right-10 bottom-10 h-80 w-80 animate-blob rounded-full bg-sun-400/25 blur-3xl" style={{ animationDelay: "-5s" }} />

        {floating.map(({ icon: Icon, className, delay }, i) => (
          <motion.div
            key={i}
            className={`absolute ${className} grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, y: [0, -16, 0] }}
            transition={{ opacity: { delay: 0.3 + i * 0.15 }, scale: { delay: 0.3 + i * 0.15 }, y: { duration: 5, repeat: Infinity, delay } }}
          >
            <Icon size={24} />
          </motion.div>
        ))}

        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link href="/" className="w-fit rounded-xl bg-white/95 px-3 py-2">
            <AwolLogo height={30} animated={false} />
          </Link>
          <div className="mx-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.2 }}
              className="relative"
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-[2rem] border-2 border-white/50" />
              <AwolMark size={132} />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-10 max-w-sm text-3xl font-bold leading-tight"
            >
              Manage sales, customers and payments in one place.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-4 max-w-sm text-brand-100"
            >
              The AWOL back office keeps every installment plan on track.
            </motion.p>
          </div>
          <p className="text-sm text-brand-200">© {new Date().getFullYear()} AWOL</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="relative flex items-center justify-center px-6 py-16">
        <AuroraBackground className="opacity-60 lg:hidden" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-md"
        >
          <Link href="/" className="mb-10 inline-block lg:hidden">
            <AwolLogo height={34} />
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}
