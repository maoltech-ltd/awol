"use client";

// Global next/image loader. Cloudflare Workers has no /_next/image optimizer, so
// Cloudinary images are resized and format-converted by Cloudinary itself
// (f_auto picks avif/webp per browser). Everything else is served as-is.
const CLOUDINARY_UPLOAD = /^https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//;

type LoaderParams = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderParams): string {
  const match = src.match(CLOUDINARY_UPLOAD);
  if (match) {
    const base = match[0].replace(/^http:/, "https:");
    const rest = src.slice(match[0].length);
    const q = quality ?? (width <= 384 ? "auto:eco" : "auto");
    return `${base}f_auto,q_${q},w_${width},c_limit/${rest}`;
  }
  return src;
}
