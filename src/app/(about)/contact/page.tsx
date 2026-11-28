import type { Metadata } from "next";
import siteMetadata from "@/src/utils/sitemetadata";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to AWOL about electric mobility, solar and electronics. Email ${siteMetadata.email} or chat with us on WhatsApp.`,
};

export default function ContactPage() {
  return <ContactContent />;
}
