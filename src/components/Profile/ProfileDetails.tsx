"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AtSign, CalendarDays, LayoutDashboard, LogOut, Mail, ShieldCheck } from "lucide-react";
import { useAppDispatch } from "@/src/redux/hooks/dispatch";
import { logoutUser, type UserState } from "@/src/redux/slice/userSlice";
import { Stagger, StaggerItem } from "../motion";

export default function ProfileDetails({ user }: { user: UserState }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.userName || "AWOL staff";
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const joined = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" })
    : "—";
  const bio = Array.isArray(user.bio) ? user.bio.filter(Boolean) : user.bio ? [String(user.bio)] : [];

  const details = [
    { icon: AtSign, label: "Username", value: user.userName ? `@${user.userName}` : "—" },
    { icon: Mail, label: "Email", value: user.userEmail || "—" },
    { icon: CalendarDays, label: "Member since", value: joined },
    { icon: ShieldCheck, label: "Access", value: "Back office" },
  ];

  return (
    <section className="mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card overflow-hidden"
      >
        <div className="relative h-36 overflow-hidden bg-gradient-to-r from-brand-500 via-emerald-500 to-teal-500 bg-[length:200%_auto] animate-gradient-x">
          <div className="grid-bg absolute inset-0 opacity-50" />
        </div>
        <div className="px-6 pb-8 md:px-10">
          <div className="-mt-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="flex items-end gap-4">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
                className="relative grid h-28 w-28 place-items-center overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-br from-brand-400 to-brand-700 text-3xl font-bold text-white shadow-xl dark:border-slate-900"
              >
                {user.profilePicture ? (
                  <Image src={String(user.profilePicture)} alt={name} fill sizes="112px" className="object-cover" />
                ) : (
                  initials
                )}
              </motion.div>
              <div className="pb-1">
                <h1 className="text-2xl font-bold text-slate-950 dark:text-white md:text-3xl">{name}</h1>
                {user.userName && <p className="text-slate-500 dark:text-slate-400">@{user.userName}</p>}
              </div>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => router.push("/dashboard")} className="btn-ghost">
                <LayoutDashboard size={16} /> Dashboard
              </button>
              <button
                type="button"
                onClick={() => {
                  dispatch(logoutUser());
                  router.push("/signin");
                }}
                className="btn border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                <LogOut size={16} /> Sign out
              </button>
            </div>
          </div>

          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2" inView={false} delay={0.2}>
            {details.map(({ icon: Icon, label, value }) => (
              <StaggerItem key={label}>
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-brand-400">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="truncate font-medium text-slate-950 dark:text-white">{value}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {bio.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">About</h2>
              <div className="mt-3 space-y-2 leading-7 text-slate-700 dark:text-slate-300">
                {bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
