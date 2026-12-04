"use client";

import Link from "next/link";
import { ArrowRight, Bike, HeartHandshake, Leaf, ShieldCheck, Sun, Wallet, Zap } from "lucide-react";
import PageHero from "@/src/components/Site/PageHero";
import WhatsAppButton from "@/src/components/Buttons/WhatsAppButton";
import { Reveal, Stagger, StaggerItem, TiltCard } from "@/src/components/motion";
import { AwolMark } from "@/src/components/Brand/Logo";

const VALUES = [
  { icon: ShieldCheck, title: "Reliable products", desc: "We stock equipment we would put in our own homes, and we stand behind it." },
  { icon: Wallet, title: "Affordable access", desc: "Installment plans turn a big purchase into manageable monthly payments." },
  { icon: Leaf, title: "Cleaner energy", desc: "Every solar system and e-bike means less fuel burned and less noise." },
  { icon: HeartHandshake, title: "Real support", desc: "From sizing to installation and after-sales, our team is a message away." },
];

const OFFER = [
  { icon: Bike, label: "Electric bikes & vehicles" },
  { icon: Sun, label: "Solar panels & inverters" },
  { icon: Zap, label: "Batteries & power backup" },
];

export default function AboutContent() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Powering the future with smart energy"
        subtitle="AWOL is a modern electronics and energy company. We make clean power and advanced technology accessible, affordable and reliable for everyone."
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-2">
        <Reveal direction="right">
          <div className="relative mx-auto aspect-square max-w-sm">
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-brand-300 dark:border-brand-700" />
            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-brand-100 to-sun-300/40 blur-xl dark:from-brand-900/50 dark:to-sun-500/10" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="animate-float">
                <AwolMark size={160} />
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal direction="left" className="space-y-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          <p>
            We specialise in electric vehicles, solar power systems, inverters, batteries and a wide range of smart
            electronics designed to power homes and businesses.
          </p>
          <p>
            From renewable solar solutions to modern EV technology, AWOL helps customers cut energy costs while embracing
            sustainable innovation — with the option to pay outright or over time.
          </p>
          <ul className="space-y-3 pt-2">
            {OFFER.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-base font-medium text-slate-800 dark:text-slate-100">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                  <Icon size={18} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">What we stand for</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <StaggerItem key={title}>
              <TiltCard className="card h-full p-6">
                <Icon className="relative text-brand-600 transition-transform duration-500 group-hover:scale-125 dark:text-brand-400" size={28} />
                <h3 className="relative mt-4 font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="relative mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{desc}</p>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="px-6 py-12">
        <Reveal>
          <div className="card mx-auto flex max-w-4xl flex-col items-center gap-6 p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white md:text-3xl">
              Interested in an EV, solar system or inverter? ⚡
            </h2>
            <p className="max-w-xl text-slate-600 dark:text-slate-400">
              Message us on WhatsApp and our team will help you find the right energy solution for your home or business.
            </p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <WhatsAppButton message="Hello, I am interested in learning more about your products and services." />
              <Link href="/customer/products" className="btn-ghost whitespace-nowrap">
                Browse products <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
