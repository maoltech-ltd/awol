"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MessageCircle, Twitter } from "lucide-react";
import PageHero from "@/src/components/Site/PageHero";
import WhatsAppButton from "@/src/components/Buttons/WhatsAppButton";
import { Stagger, StaggerItem } from "@/src/components/motion";
import siteMetadata from "@/src/utils/sitemetadata";

export default function ContactContent() {
  const cards = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      desc: "The fastest way to reach us — get quotes, check stock or ask about a plan.",
      action: <WhatsAppButton message="Hello AWOL, I would like to make an enquiry." />,
    },
    {
      icon: Mail,
      title: "Email",
      desc: "For detailed enquiries, partnerships or after-sales support.",
      action: (
        <a href={`mailto:${siteMetadata.email}`} className="btn-ghost w-full">
          {siteMetadata.email}
        </a>
      ),
    },
    {
      icon: Twitter,
      title: "Social",
      desc: "Follow us for new arrivals, offers and energy tips.",
      action: (
        <a href={siteMetadata.twitter} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
          @awol on X
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's power something together"
        subtitle="Questions about a product, a solar setup or an installment plan? We're happy to help."
      />
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <Stagger className="grid gap-6 md:grid-cols-3" stagger={0.1}>
          {cards.map(({ icon: Icon, title, desc, action }) => (
            <StaggerItem key={title}>
              <motion.div whileHover={{ y: -6 }} className="card flex h-full flex-col p-7">
                <motion.span
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-glow"
                >
                  <Icon size={22} />
                </motion.span>
                <h2 className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{desc}</p>
                <div className="mt-6">{action}</div>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400"
        >
          <Clock size={16} /> We usually reply within a few hours, Monday to Saturday.
        </motion.p>
      </section>
    </>
  );
}
