"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function FormAlert({ type, message }: { type: "error" | "success"; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role={type === "error" ? "alert" : "status"}
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1, x: type === "error" ? [0, -6, 6, -4, 4, 0] : 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            type === "error"
              ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              : "border-brand-200 bg-brand-50 text-brand-800 dark:border-brand-800 dark:bg-brand-950/40 dark:text-brand-200"
          }`}
        >
          {type === "error" ? <AlertCircle size={18} className="mt-px shrink-0" /> : <CheckCircle2 size={18} className="mt-px shrink-0" />}
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
