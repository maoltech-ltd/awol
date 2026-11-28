import { MetadataRoute } from "next";
import { PROTECTED_PREFIXES } from "../utils/routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [...PROTECTED_PREFIXES, "/customer/register/"],
    },
    sitemap: "https://awol.naijup.ng/sitemap.xml",
  };
}
