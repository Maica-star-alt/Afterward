# Afterward

A landing page for **Afterward**, a private decision journal: log a hard call along with your reasoning and confidence, get reminded to check in later, and see a calibration chart of how your judgment performs over time.

Built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, and Framer Motion.

## What's included

- Sticky glassmorphism navbar with mobile menu
- Hero with an animated, on-brand calibration scatter chart (the literal product mechanic, not a stock dashboard image)
- About, Features ("how it works"), Testimonials, Pricing, FAQ, and Contact sections
- Light/dark mode (persisted, respects system preference) via `next-themes`
- Scroll-triggered reveal animations, hover micro-interactions, `prefers-reduced-motion` respected throughout
- SEO: per-page metadata, dynamically generated Open Graph image, `sitemap.xml`, `robots.txt`
- Accessibility: semantic landmarks, visible focus rings, labeled form fields, accessible accordion (`aria-expanded` / `aria-controls`), skip-to-content link
- Fully componentized — every section, and every UI primitive (Button, GlassCard, Accordion, etc.), is its own file and reusable

## Folder structure

```
afterward/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, ThemeProvider
│   ├── page.tsx             # Assembles all sections into the homepage
│   ├── globals.css          # CSS variables (color tokens for light/dark), base styles
│   ├── icon.svg              # Favicon (auto-detected by Next.js)
│   ├── opengraph-image.tsx  # Dynamically generated OG/Twitter share image
│   ├── sitemap.ts            # /sitemap.xml
│   └── robots.ts             # /robots.txt
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeToggle.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Features.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQ.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Container.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── GlassCard.tsx
│   │   ├── Reveal.tsx        # Scroll-reveal wrapper (Framer Motion)
│   │   └── Accordion.tsx
│   └── widgets/
│       └── CalibrationScatter.tsx   # The hero's signature animated chart
├── lib/
│   ├── utils.ts              # cn() class-merging helper
│   └── motion.ts             # Shared Framer Motion variants
├── public/                   # Static assets (empty by default, see public/README.md)
├── tailwind.config.ts        # Design tokens: colors, fonts, shadows, animation
├── package.json
└── next.config.js
```

## Design system

Color tokens live as CSS variables in `app/globals.css` (light values in `:root`, dark values in `.dark`) and are wired into Tailwind in `tailwind.config.ts`, so any class like `bg-accent` or `text-ink-muted` automatically respects the active theme, including opacity modifiers (`bg-accent/10`).

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#F4F6F8` | `#0E1116` | Page background |
| `bg-elevated` | `#FFFFFF` | `#161A22` | Cards, nav |
| `ink` | `#1B1F27` | `#E7E9EE` | Primary text |
| `ink-muted` | `#5B6271` | `#9AA1AE` | Secondary text |
| `accent` | `#C9962C` | `#D9A93E` | Buttons, highlights |
| `accent-text` | `#8A6A1E` | `#E6BC64` | AA-contrast-safe accent for links/text |

Type: **Fraunces** (display/headlines), **Inter** (body), **IBM Plex Mono** (timestamps, percentages, labels) — loaded via `next/font/google` in `app/layout.tsx`, so they're self-hosted and zero layout shift, no external font requests at runtime.

## Installation

Requires Node.js 18.17 or later.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# Production build (also a good way to catch type/lint errors)
npm run build
npm run start
```

## Before going live

A few things are intentionally left as placeholders for you to wire up:

1. **Contact form** (`components/sections/Contact.tsx`) — currently simulates a submission client-side. Wire the `handleSubmit` function to an API route, or a service like Resend or Formspree.
2. **CTA buttons** ("Start your first entry", "Start writing", pricing CTAs) — currently inert `<button>` elements. Point them at your signup flow, either by swapping in the `ButtonLink` component (`components/ui/Button.tsx`) with an `href`, or wiring `onClick` handlers.
3. **Social links** (`components/layout/Footer.tsx`) — swap the placeholder `https://twitter.com` etc. URLs for your real profiles.
4. **Domain** — replace `https://afterward.app` in `app/layout.tsx` (the `siteUrl` constant) and `app/sitemap.ts` / `app/robots.ts` with your real domain once you have one.

## Deployment

### Vercel (recommended — built by the makers of Next.js, zero config)

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset is auto-detected as Next.js — no settings to change.
4. Click **Deploy**. You'll get a live URL in about a minute, and every future push to `main` redeploys automatically.

Or from the CLI:

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

### Netlify

1. Push to a Git repo and import it at [app.netlify.com](https://app.netlify.com).
2. Build command: `npm run build`. Publish directory: `.next` (Netlify's Next.js runtime handles the rest automatically via the official Next.js plugin).

### Self-hosted (Docker / a VPS)

```bash
npm run build
npm run start   # serves on port 3000 by default
```

Put this behind a reverse proxy (Nginx, Caddy) with TLS termination, or containerize it with a standard `node:18-alpine` multi-stage Dockerfile if you'd like one — happy to add it.

## Browser support

Targets evergreen browsers (last 2 versions of Chrome, Firefox, Safari, Edge). `backdrop-filter` (used for the glass effect) degrades gracefully to a solid background in browsers that don't support it.
