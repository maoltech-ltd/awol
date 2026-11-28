import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ClientWrapper from "./ClientWrapper";
import siteMetadata from "../utils/sitemetadata";

const inter = localFont({
  src: [
    { path: "../../public/fonts/inter/Inter-VariableFont_opsz,wght.ttf", style: "normal" },
    { path: "../../public/fonts/inter/Inter-Italic-VariableFont_opsz,wght.ttf", style: "italic" },
  ],
  variable: "--font-in",
  display: "swap",
});

const manrope = localFont({
  src: [{ path: "../../public/fonts/manrope/Manrope-VariableFont_wght.ttf", style: "normal" }],
  variable: "--font-mr",
  display: "swap",
});

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AWOL",
  url: siteMetadata.siteUrl,
  logo: `${siteMetadata.siteUrl}/brand/awol-logo.png`,
  email: siteMetadata.email,
  sameAs: [siteMetadata.twitter, siteMetadata.facebook],
};

// Applied before paint so there is no light/dark flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: { template: `%s | ${siteMetadata.shortTitle}`, default: siteMetadata.title },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  applicationName: "AWOL",
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: "AWOL",
    images: [{ url: siteMetadata.socialBanner, width: 1200, height: 630, alt: "AWOL" }],
    locale: siteMetadata.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [siteMetadata.socialBanner],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body className={`${inter.variable} ${manrope.variable} font-mr bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100`}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
