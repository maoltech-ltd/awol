"use client";

import { motion } from "framer-motion";
import { useId } from "react";

/** AWOL mark: an "A" whose crossbar is a lightning bolt, under a rising sun. */
export function AwolMark({ size = 40, animated = true, className = "" }: { size?: number; animated?: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <motion.svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="AWOL"
      whileHover={animated ? { rotate: -6, scale: 1.06 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 14 }}
    >
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="0.55" stopColor="#10b981" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`bolt-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#bg-${id})`} />
      <motion.circle
        cx="48"
        cy="15"
        r="5"
        fill="#fbbf24"
        initial={animated ? { scale: 0, opacity: 0 } : false}
        animate={animated ? { scale: [0, 1.25, 1], opacity: 1 } : undefined}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{ transformOrigin: "48px 15px" }}
      />
      <motion.path
        d="M15 49 L32 13 L49 49"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0 } : false}
        animate={animated ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      />
      <motion.path
        d="M37 22.5 L23 40 H31.5 L27 52 L42.5 33 H33.5 Z"
        fill={`url(#bolt-${id})`}
        stroke="#065f46"
        strokeWidth="1.6"
        strokeLinejoin="round"
        initial={animated ? { opacity: 0, scale: 0.4 } : false}
        animate={animated ? { opacity: [0, 1, 0.6, 1], scale: 1 } : undefined}
        transition={{ duration: 0.7, delay: 0.7 }}
        style={{ transformOrigin: "32px 37px" }}
      />
    </motion.svg>
  );
}

/** Full lockup: mark + geometric "AWOL." wordmark. Wordmark follows currentColor. */
export default function AwolLogo({
  height = 36,
  animated = true,
  showWordmark = true,
  className = "",
}: {
  height?: number;
  animated?: boolean;
  showWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <AwolMark size={height} animated={animated} />
      {showWordmark && (
        <svg
          viewBox="78 12 152 40"
          height={height * 0.62}
          className="text-ink dark:text-white"
          aria-hidden
        >
          <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M82 46 L95 18 L108 46" />
            <path d="M87.5 36.5 H102.5" />
            <path d="M116 18 L124 46 L134 27 L144 46 L152 18" />
            <circle cx="174" cy="32" r="13.5" />
            <path d="M200 18 V46 H218" />
          </g>
          <circle cx="226" cy="46" r="3.5" fill="#10b981" />
        </svg>
      )}
    </span>
  );
}
