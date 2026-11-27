# AWOL

Storefront and back office for AWOL (electric mobility, solar and electronics on
installment). Next.js 14 App Router, deployed to **Cloudflare Workers** via
[OpenNext](https://opennext.js.org/cloudflare). All data comes from the
`naijup-blog` Django API (`/api/v1/awol/…` for staff, `/api/v1/customer-awol/…`
for the public storefront).

## Configuration

| Variable | Example | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_URL` | `https://api.naijup.ng/api/` | naijup-blog API root, trailing slash. Inlined at **build** time. |

Copy `.env.example` to `.env.local` for local work. Because `NEXT_PUBLIC_*` values are
baked into the client bundle at build time, set it wherever `npm run deploy` runs
(your shell, CI, or Cloudflare Workers Builds → *Build variables*), not as a Worker
runtime variable.

The API must allow the site's origin in `CORS_ALLOWED_ORIGINS`
(`mjblogserver/settings.py`). `https://awol.naijup.ng` is already listed; add the
`*.workers.dev` URL too if you want to test on it before the custom domain is live.

## Scripts

```bash
npm run dev      # next dev on http://localhost:3000
npm run build    # plain Next.js build (type-check + lint)
npm run preview  # build the Worker and run it locally in workerd
npm run deploy   # build the Worker and deploy it (needs `npx wrangler login`)
```

## Cloudflare notes

- `wrangler.jsonc` — Worker name `awol`. Uncomment `routes` to attach
  `awol.naijup.ng` once the domain's DNS is on Cloudflare.
- `open-next.config.ts` — no incremental cache (every page is client-rendered and
  calls the API from the browser).
- Images: there is no `/_next/image` optimizer on Workers. `src/utils/imageLoader.ts`
  asks Cloudinary to resize/convert instead; local `/public` images are served as-is.
- `public/_headers` sets cache headers on static assets; `www.` → apex redirects
  live in `next.config.mjs`.

## Auth

Staff routes (`/dashboard`, `/companies`, `/customers`, `/products`, `/payments`,
`/defaulters`, `/userprofile`; see `src/utils/routes.ts`) are wrapped in
`AuthGuard` and redirect to `/signin?next=…` without a session. Any authenticated
API call that returns 401 logs the user out and sends them back to sign-in.
