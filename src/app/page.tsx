"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Bike,
  Calculator,
  CheckCircle2,
  CreditCard,
  Headphones,
  Laptop,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Truck,
  Tv,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { AwolMark } from "../components/Brand/Logo";
import {
  AnimatedCounter,
  AuroraBackground,
  Magnetic,
  Reveal,
  SplitWords,
  Stagger,
  StaggerItem,
  TiltCard,
} from "../components/motion";

const CATEGORIES = [
  { icon: Bike, label: "Electric bikes" },
  { icon: Sun, label: "Solar panels" },
  { icon: BatteryCharging, label: "Lithium batteries" },
  { icon: Zap, label: "Inverters" },
  { icon: Tv, label: "Smart TVs" },
  { icon: Laptop, label: "Laptops" },
  { icon: Headphones, label: "Accessories" },
  { icon: PackageCheck, label: "Home appliances" },
];

const FEATURES = [
  {
    icon: Bike,
    title: "Electric mobility",
    desc: "E-bikes and electric vehicles built for Nigerian roads — cheaper to run, quiet and clean.",
    tint: "from-brand-400 to-teal-500",
  },
  {
    icon: Sun,
    title: "Solar energy",
    desc: "Panels, inverters and batteries sized for your home or shop, so the lights stay on.",
    tint: "from-sun-300 to-sun-500",
  },
  {
    icon: Zap,
    title: "Smart electronics",
    desc: "Phones, laptops, TVs and appliances from brands you trust, ready when you are.",
    tint: "from-emerald-400 to-brand-700",
  },
];

const STEPS = [
  { icon: ShoppingBag, title: "Pick a product", desc: "Browse the store or size a solar system with the calculator." },
  { icon: Wallet, title: "Choose how to pay", desc: "Pay in full, or put a down payment and spread the rest monthly." },
  { icon: BadgeCheck, title: "Quick approval", desc: "Send your details and our team confirms your plan, fast." },
  { icon: Truck, title: "Delivered & set up", desc: "We deliver, install and support you after purchase." },
];

const STATS = [
  { value: 10, suffix: "K+", label: "Happy customers" },
  { value: 500, suffix: "+", label: "Products available" },
  { value: 24, suffix: "/7", label: "Customer support" },
];

function HeroVisual() {
  const orbit = [
    { icon: Sun, className: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2", color: "text-sun-500" },
    { icon: Bike, className: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2", color: "text-brand-600" },
    { icon: BatteryCharging, className: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2", color: "text-teal-600" },
    { icon: Tv, className: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2", color: "text-emerald-600" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative mx-auto aspect-square w-full max-w-[30rem]"
    >
      {/* glow */}
      <div className="absolute inset-[18%] rounded-full bg-brand-400/40 blur-3xl dark:bg-brand-500/30" />

      {/* rings */}
      <div className="absolute inset-[6%] rounded-full border-2 border-dashed border-brand-300/60 dark:border-brand-700/60" />
      <div className="absolute inset-[22%] rounded-full border border-sun-300/70 dark:border-sun-500/30" />

      {/* outer orbit with icon chips (counter-rotated so icons stay upright) */}
      <div className="absolute inset-[6%] animate-spin-slow">
        {orbit.map(({ icon: Icon, className, color }, i) => (
          <div key={i} className={`absolute ${className}`}>
            <div className="animate-spin-slow-reverse">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-slate-200 bg-white shadow-card dark:border-slate-700 dark:bg-slate-900">
                <Icon className={color} size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* energy pulses */}
      <div className="absolute inset-0 grid place-items-center">
        <span className="col-start-1 row-start-1 h-40 w-40 animate-pulse-ring rounded-full border-2 border-brand-400/60" />
        <span
          className="col-start-1 row-start-1 h-40 w-40 animate-pulse-ring rounded-full border-2 border-sun-400/50"
          style={{ animationDelay: "1.2s" }}
        />
      </div>

      {/* center mark */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="animate-float">
          <div className="rounded-[2rem] bg-white/70 p-3 shadow-2xl backdrop-blur dark:bg-slate-900/60">
            <AwolMark size={120} />
          </div>
        </div>
      </div>

      {/* floating cards */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute -left-2 bottom-[14%] w-48 sm:-left-8"
      >
       <div className="glass animate-float-slow rounded-2xl p-3 shadow-card">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <BatteryCharging size={14} className="text-brand-600" /> Battery backup
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
            initial={{ width: "8%" }}
            animate={{ width: ["8%", "92%", "78%", "92%"] }}
            transition={{ duration: 4, delay: 1.3, repeat: Infinity, repeatType: "reverse" }}
          />
        </div>
        <p className="mt-1.5 text-right text-xs font-semibold text-slate-900 dark:text-white">92% · 14 hrs</p>
       </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute -right-2 top-[12%] sm:-right-6"
      >
       <div className="glass flex animate-float items-center gap-2 rounded-2xl p-3 shadow-card" style={{ animationDelay: "-2s" }}>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500 text-white">
          <CheckCircle2 size={16} />
        </span>
        <div>
          <p className="text-xs font-semibold text-slate-900 dark:text-white">Plan approved</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">6 monthly payments</p>
        </div>
       </div>
      </motion.div>
    </motion.div>
  );
}

function StepsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">How it works</span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
          From cart to <span className="text-gradient">power on</span> in four steps
        </h2>
      </Reveal>

      <div ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        {/* track */}
        <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-1 rounded-full bg-slate-200 dark:bg-slate-800 md:block" />
        <motion.div
          style={{ scaleX: progress }}
          className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-1 origin-left rounded-full bg-gradient-to-r from-brand-400 to-sun-400 md:block"
        />
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={i * 0.12} className="relative text-center">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 6 }}
                className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand-600 shadow-glow ring-1 ring-brand-200 dark:bg-slate-900 dark:text-brand-300 dark:ring-brand-800"
              >
                <Icon size={26} />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-sun-400 text-xs font-bold text-ink">
                  {i + 1}
                </span>
              </motion.div>
              <h3 className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-6 text-slate-600 dark:text-slate-400">{s.desc}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [successMessage, setSuccessMessage] = useState("");
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirected = params.get("registration") === "success";
    let stored: string | null = null;
    try {
      stored = window.sessionStorage.getItem("awolRegistrationSuccessMessage");
      window.sessionStorage.removeItem("awolRegistrationSuccessMessage");
    } catch {}
    if (redirected || stored) {
      setSuccessMessage(stored || "Your registration has been submitted successfully. AWOL will contact you shortly.");
      if (redirected) window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Registration success toast */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            role="status"
            className="fixed left-1/2 top-24 z-[60] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-brand-200 bg-white p-4 text-brand-800 shadow-2xl dark:border-brand-800 dark:bg-slate-900 dark:text-brand-200"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 shrink-0 text-brand-500" size={20} />
              <p className="flex-1 text-sm font-medium leading-6">{successMessage}</p>
              <button
                type="button"
                onClick={() => setSuccessMessage("")}
                className="rounded-lg p-1 hover:bg-brand-50 dark:hover:bg-brand-900/40"
                aria-label="Dismiss"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="relative isolate">
        <AuroraBackground />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.1fr_1fr] lg:pt-40">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1.5 text-xs font-semibold text-brand-700 backdrop-blur dark:border-brand-800 dark:bg-slate-900/60 dark:text-brand-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              Pay at once or in installments
            </motion.span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-950 dark:text-white sm:text-5xl md:text-6xl xl:text-7xl">
              <SplitWords text="Clean energy and" delay={0.15} />
              <br />
              <SplitWords text="smart tech," delay={0.4} />{" "}
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.75, type: "spring", stiffness: 200 }}
                className="text-gradient inline-block"
              >
                within reach.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300"
            >
              AWOL brings electric bikes, solar power systems and everyday electronics to Nigerian homes and
              businesses — buy outright or spread the cost with a plan that fits your budget.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <Link href="/customer/products" className="btn-primary btn-shine px-7 py-4 text-base">
                  Explore products <ArrowRight size={18} />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/customer/solar/calculator" className="btn-ghost px-7 py-4 text-base">
                  <Calculator size={18} /> Size my solar
                </Link>
              </Magnetic>
            </motion.div>

            <Stagger delay={1.2} inView={false} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
              {[
                { icon: ShieldCheck, t: "Genuine products" },
                { icon: CreditCard, t: "Flexible plans" },
                { icon: Truck, t: "Delivery & setup" },
              ].map(({ icon: Icon, t }) => (
                <StaggerItem key={t} className="flex items-center gap-2">
                  <Icon size={16} className="text-brand-600 dark:text-brand-400" /> {t}
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* CATEGORY MARQUEE */}
      <section className="relative border-y border-slate-200 bg-slate-50/80 py-5 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex shrink-0 animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused]">
            {[...CATEGORIES, ...CATEGORIES].map(({ icon: Icon, label }, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <Icon size={16} className="text-brand-600 dark:text-brand-400" /> {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">What we offer</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
            Everything you need to go electric
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            One place for the technology that powers modern life — chosen for reliability and backed by our support team.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.12}>
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <StaggerItem key={f.title}>
                <TiltCard className="card h-full overflow-hidden p-8">
                  <div className={`relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${f.tint} text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}>
                    <Icon size={26} />
                  </div>
                  <h3 className="relative mt-6 text-xl font-semibold text-slate-950 dark:text-white">{f.title}</h3>
                  <p className="relative mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{f.desc}</p>
                  <Link
                    href="/customer/products"
                    className="relative mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300"
                  >
                    Shop now
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      <StepsSection />

      {/* PAYMENT OPTIONS */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div aria-hidden className="absolute inset-0 opacity-60">
          <div className="absolute -left-20 top-0 h-96 w-96 animate-blob rounded-full bg-brand-600/40 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 animate-blob rounded-full bg-sun-500/20 blur-3xl" style={{ animationDelay: "-6s" }} />
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Pay the way that works for you</h2>
            <p className="mt-4 text-slate-300">Own it today, or spread the cost — no surprises either way.</p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Wallet,
                title: "Instant payment",
                desc: "Pay once and take full ownership right away, with our best cash prices.",
                href: "/customer/products",
                cta: "Shop now",
              },
              {
                icon: CreditCard,
                title: "Installment plan",
                desc: "Make a down payment and clear the balance in monthly payments on eligible products.",
                href: "/customer/products",
                cta: "See eligible products",
                featured: true,
              },
              {
                icon: Calculator,
                title: "Solar calculator",
                desc: "Add your appliances and hours of use to get the inverter, battery and panels you need.",
                href: "/customer/solar/calculator",
                cta: "Open calculator",
              },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`group relative h-full overflow-hidden rounded-3xl p-8 ${
                      c.featured
                        ? "bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow"
                        : "border border-white/10 bg-white/5 backdrop-blur"
                    }`}
                  >
                    {c.featured && (
                      <span className="absolute right-5 top-5 rounded-full bg-sun-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
                        Popular
                      </span>
                    )}
                    <Icon size={30} className={c.featured ? "text-white" : "text-brand-300"} />
                    <h3 className="mt-6 text-2xl font-bold">{c.title}</h3>
                    <p className={`mt-3 text-sm leading-6 ${c.featured ? "text-brand-50" : "text-slate-300"}`}>{c.desc}</p>
                    <Link
                      href={c.href}
                      className={`mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                        c.featured ? "bg-white text-brand-700 hover:bg-brand-50" : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {c.cta}
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.12}>
              <div className="card relative overflow-hidden p-8 text-center">
                <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-400/15 blur-2xl" />
                <AnimatedCounter
                  value={s.value}
                  suffix={s.suffix}
                  className="text-5xl font-extrabold tracking-tight text-gradient"
                />
                <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6">
        <Reveal>
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-600 via-emerald-500 to-teal-500 bg-[length:200%_auto] px-8 py-16 text-center text-white shadow-glow animate-gradient-x md:py-20">
            <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
            <motion.div
              aria-hidden
              className="absolute -right-10 -top-10 text-white/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <Sun size={220} />
            </motion.div>
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Ready to power up?</h2>
              <p className="mx-auto mt-4 max-w-xl text-brand-50">
                Browse the full catalogue, or tell us what you need and we&apos;ll put a plan together.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Magnetic>
                  <Link href="/customer/products" className="btn bg-white px-7 py-4 text-base text-brand-700 shadow-xl hover:bg-brand-50">
                    Browse products <ArrowRight size={18} />
                  </Link>
                </Magnetic>
                <button
                  type="button"
                  onClick={() => setAboutOpen(true)}
                  className="btn border border-white/40 px-7 py-4 text-base text-white hover:bg-white/10"
                >
                  About AWOL
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* About modal */}
      <AnimatePresence>
        {aboutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAboutOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="about-title"
              className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
              <AwolMark size={48} />
              <h3 id="about-title" className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">
                About AWOL
              </h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                AWOL is a technology company focused on renewable energy, electric mobility and smart electronics. Our
                mission is to make advanced technology accessible through reliable products and flexible payment plans.
              </p>
              <Link href="/about" className="btn-primary mt-6">
                Read our story <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
