import { defineCloudflareConfig } from "@opennextjs/cloudflare/config";

// No incremental cache (no R2/KV): every page is a client-rendered dashboard that
// talks to the naijup-blog API from the browser, so there is nothing worth caching
// server-side. `revalidate` values are effectively ignored on Cloudflare.
export default defineCloudflareConfig({});
