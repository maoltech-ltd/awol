"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import ReduxProvider from "../redux/ReduxProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/SideBar";
import SiteHeader from "../components/Site/SiteHeader";
import ScrollProgress from "../components/Site/ScrollProgress";
import ThemeToggle from "../components/ThemeToggle";
import AuthGuard from "../components/AuthGuard";
import { isProtectedPath } from "../utils/routes";

const AUTH_PATHS = ["/signin", "/signup"];

function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem("awol:sidebar") === "collapsed");
    } catch {}
  }, []);

  const toggle = (v: boolean) => {
    setCollapsed(v);
    try {
      window.localStorage.setItem("awol:sidebar", v ? "collapsed" : "open");
    } catch {}
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar collapsed={collapsed} setCollapsed={toggle} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 md:px-8">
          <AuthGuard>{children}</AuthGuard>
        </main>
      </div>
    </div>
  );
}

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";

  let content: React.ReactNode;
  if (AUTH_PATHS.includes(pathname)) {
    content = (
      <>
        <div className="fixed right-4 top-4 z-50">
          <ThemeToggle />
        </div>
        {children}
      </>
    );
  } else if (isProtectedPath(pathname)) {
    content = <AppShell>{children}</AppShell>;
  } else {
    content = (
      <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <ScrollProgress />
        <SiteHeader />
        <main className={`flex-1 ${pathname === "/" ? "" : "pt-24"}`}>{children}</main>
        <Footer />
      </div>
    );
  }

  return (
    <ReduxProvider>
      <MotionConfig reducedMotion="user">{content}</MotionConfig>
    </ReduxProvider>
  );
}
