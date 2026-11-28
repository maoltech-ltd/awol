# AWOL

Storefront and back office for AWOL — electric mobility, solar energy and smart electronics,
sold outright or on installment plans.

- **Public site:** landing page, product store (`/customer/products`), product pages with Easy Buy
  eligibility, solar calculator, customer self-registration links, about/contact/privacy.
- **Back office (sign-in required):** dashboard, companies, products & models, customers,
  payments and defaulters.

Built with Next.js 14 (App Router), Tailwind CSS, Redux Toolkit and Framer Motion.

## Getting started

```bash
npm install
echo "NEXT_PUBLIC_BASE_URL=http://127.0.0.1:8000/api/" > .env.local
npm run dev                  # http://localhost:3000
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BASE_URL` | Backend API base URL, e.g. `https://api.example.com/api/` (defaults to `http://127.0.0.1:8000/api/`) |

## Production

```bash
npm run build
PORT=2000 sh ./bin/start.sh
```

Or with Docker (serves on port 2000):

```bash
docker compose up --build
```

## Brand assets

- `public/brand/awol-logo.svg` / `.png` — full logo (mark + wordmark)
- `public/brand/awol-mark.svg` — mark only
- `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png` — favicon (its own design: a bolt inside a sun ring)
- `public/brand/social-banner.png` — 1200×630 Open Graph image

In code, use `src/components/Brand/Logo.tsx` (`<AwolLogo />`, `<AwolMark />`); the wordmark follows the current theme.

## Animation helpers

`src/components/motion` provides `Reveal`, `Stagger`/`StaggerItem`, `AnimatedCounter`, `TiltCard`,
`Magnetic`, `SplitWords` and `AuroraBackground`. Animations respect the user's reduced-motion setting.
