import type { Metadata } from "next";
import siteMetadata from "@/src/utils/sitemetadata";
import PageHero from "@/src/components/Site/PageHero";
import { Reveal } from "@/src/components/motion";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How AWOL collects, uses and protects your data. Contact ${siteMetadata.email} with any questions.`,
};

const SECTIONS = [
  {
    title: "Information we collect",
    body: "We may collect personal information such as your name, phone number, email address, delivery address and payment information when you place an order or contact us. We may also collect technical data such as browser type, device information and website usage statistics to improve our platform.",
  },
  {
    title: "How we use your information",
    body: "Your information is used to process orders, deliver products, manage installment plans, provide customer support, send order updates, improve our services and keep the website secure.",
  },
  {
    title: "Sharing your information",
    body: "We do not sell or rent your personal information. We may share limited information with trusted partners such as payment processors, delivery services or service providers strictly to fulfil your order or operate our business.",
  },
  {
    title: "Data protection",
    body: "We use appropriate security measures to protect your data against unauthorised access, alteration, disclosure or destruction. Your personal information is handled with care and stored securely.",
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" subtitle="At AWOL, your privacy matters. Here's how we handle your information." />
      <section className="mx-auto max-w-3xl space-y-6 px-6 pb-12">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.05}>
            <div className="card p-7">
              <h2 className="flex items-center gap-3 text-lg font-semibold text-slate-950 dark:text-white">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-100 text-xs font-bold text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                  {i + 1}
                </span>
                {s.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">{s.body}</p>
            </div>
          </Reveal>
        ))}
        <Reveal>
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            Questions? Email us at{" "}
            <a href={`mailto:${siteMetadata.email}`} className="font-medium text-brand-600 underline-offset-2 hover:underline">
              {siteMetadata.email}
            </a>
            .
          </p>
        </Reveal>
      </section>
    </>
  );
}
