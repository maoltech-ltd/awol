"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Building2,
  ChevronsLeft,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Package,
  UserRound,
  Users,
} from "lucide-react";
import AwolLogo, { AwolMark } from "../Brand/Logo";
import { useAppDispatch } from "@/src/redux/hooks/dispatch";
import { logoutUser } from "@/src/redux/slice/userSlice";

export const NAV_LINKS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Companies", href: "/companies", icon: Building2 },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Products", href: "/products", icon: Package },
  { name: "Payments", href: "/payments", icon: CreditCard },
  { name: "Defaulters", href: "/defaulters", icon: AlertTriangle },
];

type Props = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
};

function NavList({ collapsed, onNavigate, layoutId }: { collapsed: boolean; onNavigate?: () => void; layoutId: string }) {
  const pathname = usePathname();
  return (
    <nav className="mt-6 flex flex-col gap-1">
      {NAV_LINKS.map((link, i) => {
        const Icon = link.icon;
        const active = pathname === link.href || pathname.startsWith(link.href + "/");
        return (
          <motion.div
            key={link.href}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 * i + 0.1 }}
          >
            <Link
              href={link.href}
              onClick={onNavigate}
              title={collapsed ? link.name : undefined}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              } ${collapsed ? "justify-center" : ""}`}
            >
              {active && (
                <motion.span
                  layoutId={layoutId}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 shadow-glow"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <motion.span
                className="relative z-10"
                whileHover={{ rotate: [0, -12, 10, 0], scale: 1.15 }}
                transition={{ duration: 0.45 }}
              >
                <Icon size={18} className={active ? "text-white" : "text-brand-600 dark:text-brand-400"} />
              </motion.span>
              {!collapsed && <span className="relative z-10">{link.name}</span>}
            </Link>
          </motion.div>
        );
      })}
    </nav>
  );
}

function SidebarFooter({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const item = `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${collapsed ? "justify-center" : ""}`;
  const neutral =
    "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white";
  return (
    <div className="mt-auto flex flex-col gap-1 border-t border-slate-200 pt-4 dark:border-slate-800">
      <Link href="/userprofile" onClick={onNavigate} className={`${item} ${neutral}`} title="My profile">
        <UserRound size={18} />
        {!collapsed && "My profile"}
      </Link>
      <Link href="/customer/products" target="_blank" className={`${item} ${neutral}`} title="Open storefront">
        <ExternalLink size={18} />
        {!collapsed && "Open storefront"}
      </Link>
      <button
        type="button"
        onClick={() => {
          dispatch(logoutUser());
          router.push("/signin");
        }}
        className={`${item} text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/40`}
        title="Sign out"
      >
        <LogOut size={18} />
        {!collapsed && "Sign out"}
      </button>
    </div>
  );
}

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: Props) {
  return (
    <>
      {/* Desktop */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 84 : 256 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="sticky top-0 z-30 hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white/80 px-4 py-5 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 lg:flex"
      >
        <div className={`flex items-center ${collapsed ? "justify-center" : ""}`}>
          <Link href="/dashboard" aria-label="AWOL dashboard">
            {collapsed ? <AwolMark size={36} /> : <AwolLogo height={34} />}
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-8 grid h-6 w-6 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        >
          <motion.span animate={{ rotate: collapsed ? 180 : 0 }}>
            <ChevronsLeft size={14} />
          </motion.span>
        </button>
        <NavList collapsed={collapsed} layoutId="sidebar-active" />
        <SidebarFooter collapsed={collapsed} />
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white px-4 py-5 shadow-2xl dark:bg-slate-950 lg:hidden"
            >
              <AwolLogo height={34} />
              <NavList collapsed={false} onNavigate={() => setMobileOpen(false)} layoutId="sidebar-active-mobile" />
              <SidebarFooter collapsed={false} onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
