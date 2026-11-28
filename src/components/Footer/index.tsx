"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import AwolLogo from "../Brand/Logo";
import siteMetadata from "@/src/utils/sitemetadata";
import { Reveal } from "../motion";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/customer/products", label: "All products" },
      { href: "/customer/solar/calculator", label: "Solar calculator" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About AWOL" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy policy" },
    ],
  },
  {
    title: "Staff",
    links: [
      { href: "/signin", label: "Sign in" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsapp = `https://wa.me/${siteMetadata.whatsapp}?text=${encodeURIComponent("Hello AWOL, I'd like to know more about your products.")}`;

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-400/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <Reveal>
          <AwolLogo height={38} animated={false} />
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
            Electric mobility, solar energy and smart electronics for Nigerian homes and businesses —
            pay at once or spread it out with a flexible installment plan.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
            <a href={`mailto:${siteMetadata.email}`} className="inline-flex items-center gap-2 hover:text-brand-600">
              <Mail size={16} /> {siteMetadata.email}
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-brand-600">
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} /> Nigeria
            </span>
          </div>
        </Reveal>

        {COLUMNS.map((col, i) => (
          <Reveal key={col.title} delay={0.08 * (i + 1)}>
            <h4 className="text-sm font-semibold text-slate-950 dark:text-white">{col.title}</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-slate-600 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300"
                  >
                    <span className="h-px w-0 bg-brand-500 transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="relative border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <span>© {year} AWOL. All rights reserved.</span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Powering a cleaner future
          </motion.span>
        </div>
      </div>
    </footer>
  );
}
