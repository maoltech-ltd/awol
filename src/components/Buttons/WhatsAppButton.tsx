"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import siteMetadata from "@/src/utils/sitemetadata";

export default function WhatsAppButton({
  message,
  label = "Chat on WhatsApp",
  className = "",
}: {
  message: string;
  label?: string;
  className?: string;
}) {
  const url = `https://wa.me/${siteMetadata.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`btn-shine relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#25D366] px-5 py-3 text-center font-semibold text-white shadow-lg shadow-[#25D366]/30 transition hover:bg-[#1ebe5b] ${className}`}
    >
      <MessageCircle size={18} />
      {label}
    </motion.a>
  );
}
