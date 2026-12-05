# Ben Northeast Tour and Travel (CSC Center)

Production Next.js 14 (App Router), TypeScript, and Tailwind CSS website for **Ben Northeast Tour and Travel (CSC Center)** in Sikanderpur, DLF Phase 1, Sector 26, Gurugram, Haryana.

## Overview

- **Dual Desk Platform**: Northeast India, domestic India, and international holiday packages alongside Flight, IRCTC Train, Bus ticketing, and authorized CSC citizen services (Passport, Aadhaar/PAN updates, Electricity/utility bills, cash deposit, printing, Xerox/scanning, and laptop/desktop software support).
- **Single Source of Truth**: All business details, opening hours, holiday itineraries, packages, reviews, FAQs, services, and travel guides live in [`data/site.ts`](data/site.ts) for easy owner updates.
- **Bilingual Support**: Full English and Hindi (`हिंदी`) interface toggle using `Inter`, `Fraunces`, `Noto Serif Devanagari`, and `Noto Sans Devanagari`.
- **Direct WhatsApp Enquiries**: Forms use `react-hook-form` + `zod` validation and open prefilled WhatsApp enquiries to `088262 19776`.

## Tech Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS
- Lucide Icons, Framer Motion (`Accordion`), Lenis smooth scroll (desktop only)
- `react-hook-form` + `zod`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` — Start local development server
- `npm run lint` — Run Next.js ESLint checks
- `npm run build` — Create production build
- `npm run start` — Serve production build

## Project Structure

- `app/` — App Router pages, dynamic package/blog routes, metadata, `sitemap.ts`, and `robots.ts`
- `components/` — Reusable UI components, corporate header/footer, multi-mode booking workbench, and section modules
- `data/site.ts` — Centralized business data, packages, services, testimonials, and guides
- `lib/` — Language context, UI state context, WhatsApp URL helpers, and image blur placeholders
