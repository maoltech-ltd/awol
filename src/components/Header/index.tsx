"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useSelector } from "react-redux";
import ThemeToggle from "../ThemeToggle";
import { NAV_LINKS } from "../SideBar";
import type { RootState } from "@/src/redux/store";

const titleFor = (pathname: string) => {
  const hit = NAV_LINKS.find((l) => pathname === l.href || pathname.startsWith(l.href + "/"));
  if (hit) return hit.name;
  if (pathname.startsWith("/userprofile")) return "My profile";
  return "AWOL";
};

export default function Header({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const user = useSelector((s: RootState) => s.user);
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.userName || "Staff";
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/75">
      <div className="flex h-16 items-center justify-between gap-3 px-4 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenu}
            aria-label="Open navigation"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200 lg:hidden"
          >
            <Menu size={18} />
          </button>
          <div className="min-w-0">
            <motion.h1
              key={pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="truncate text-base font-semibold text-slate-950 dark:text-white md:text-lg"
            >
              {titleFor(pathname)}
            </motion.h1>
            <p className="hidden truncate text-xs text-slate-500 dark:text-slate-400 sm:block">
              {greeting}, {user.firstName || user.userName || "there"} 👋
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />
          <Link
            href="/userprofile"
            className="group flex items-center gap-2 rounded-xl border border-transparent p-1 pr-3 transition hover:border-slate-200 hover:bg-white dark:hover:border-slate-700 dark:hover:bg-slate-900"
          >
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-bold text-white">
              {user.profilePicture ? (
                <Image src={String(user.profilePicture)} alt={name} fill sizes="36px" className="object-cover" />
              ) : (
                initials
              )}
            </span>
            <span className="hidden max-w-[10rem] truncate text-sm font-medium text-slate-800 dark:text-slate-100 md:block">
              {name}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
