# Surí Furnishing & Design

Editorial, responsive website for Surí Furnishing & Design in Costa Rica. The build uses the approved warm-neutral visual direction, the project’s original photography, and the supplied SURI reference asset pack.

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Radix Dialog and Motion for the responsive navigation
- Optimized local WebP photography through `next/image`

## Routes

- `/` — Home
- `/surifurniturecollections` — Rhythm collection
- `/surifurniturecollections/rhythm-dining-table` — Product detail
- `/work` — Projects
- `/services` — Process
- `/about` — About Surí
- `/contact-us` — Contact form and channels
- `/faq` — Frequently asked questions
- `/turnkey-furnishing` — Turnkey furnishing
- `/our-services` — Atelier and custom work

## Local development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3600`.

## Verification

```bash
npm run lint
npm run build
npm audit --omit=dev
```

The contact form opens a prefilled email in the visitor’s mail client. WhatsApp and Instagram use Surí’s configured direct channels.
