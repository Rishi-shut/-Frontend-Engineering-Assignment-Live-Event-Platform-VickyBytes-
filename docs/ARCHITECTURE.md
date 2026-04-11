# Architecture & Design System

## Overview

This document covers the overall architecture decisions, design system, and technical choices made for StreamVerse.

---

## Project Architecture

```
-Frontend-Engineering-Assignment-Live-Event-Platform-VickyBytes-/
├── app/                        ← Next.js application root
│   ├── app/                    ← App Router pages directory
│   │   ├── layout.tsx          ← Root HTML layout, fonts, global SEO
│   │   ├── globals.css         ← Design system CSS variables + animations
│   │   ├── page.tsx            ← Route: "/" → Event Listing Page
│   │   └── event/
│   │       └── [id]/
│   │           ├── page.tsx    ← Route: "/event/:id" (Server Component)
│   │           └── EventStreamingPage.tsx  ← Client Component
│   ├── components/             ← Reusable UI components
│   │   ├── Navbar.tsx          ← Top navigation
│   │   ├── EventCard.tsx       ← Event card (custom, no MUI Card)
│   │   ├── FilterChips.tsx     ← Category/live filter chips
│   │   ├── VideoPlayer.tsx     ← Responsive YouTube embed
│   │   └── LiveChat.tsx        ← Live chat simulation
│   ├── data/                   ← Static mock data
│   │   ├── events.ts           ← 15 events + types + utilities
│   │   └── chatMessages.ts     ← Chat message seed + simulation pool
│   ├── package.json
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── next.config.ts
├── docs/                       ← Documentation (this folder!)
│   ├── PART1_EVENT_LISTING.md
│   ├── PART2_STREAMING_PAGE.md
│   └── ARCHITECTURE.md
└── README.md
```

---

## Design System

StreamVerse uses a custom CSS variable-based design system defined in `app/globals.css`.

### Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--bg-base` | `#0a0a0f` | Page background |
| `--bg-surface` | `#12121a` | Cards, panels |
| `--bg-elevated` | `#1a1a2e` | Input backgrounds, elevated elements |
| `--primary` | `#7c3aed` | Primary actions, focus states |
| `--primary-light` | `#a855f7` | Hover states, accents |
| `--accent-live` | `#ef4444` | Live indicators, badges |
| `--accent-gold` | `#f59e0b` | Stars, trending |
| `--text-primary` | `#f8fafc` | Main text |
| `--text-secondary` | `#94a3b8` | Subtitles, metadata |
| `--text-muted` | `#475569` | Labels, timestamps |
| `--border` | `rgba(255,255,255,0.08)` | Subtle borders |

### Category Colors

Each event category has its own accent color used consistently across the entire app:

| Category | Color |
|---|---|
| Gaming | `#7c3aed` (purple) |
| Music | `#ec4899` (pink) |
| Sports | `#22c55e` (green) |
| Tech | `#06b6d4` (cyan) |
| Art | `#f97316` (orange) |
| Film | `#eab308` (yellow) |

### Typography

- **Font**: Inter (Google Fonts, loaded via `next/font/google`)
- **Weights**: 300, 400, 500, 600, 700, 800, 900
- Headings use negative letter-spacing (`-0.02em` to `-0.03em`)

### Animations

Defined as `@keyframes` in `globals.css`:

| Name | Usage |
|---|---|
| `livePulse` | Red dot on LIVE badges |
| `fadeInUp` | Card entrance animations |
| `slideInRight` | Chat message entrance |
| `shimmer` | Skeleton loading state |
| `float` | Hero decorative element |

---

## Component Design Decisions

### Why Custom EventCard (no MUI Card)?
The assignment explicitly requires not using MUI `Card` for the entire card. Our `EventCard.tsx` is a native `<article>` element styled with inline CSS, giving us full design control while still using MUI for icons (which is allowed).

### Why Server + Client split on Event Page?
Next.js recommends keeping Server Components as the boundary for data fetching and metadata. By having `page.tsx` as a Server Component, we get:
- Static path generation (`generateStaticParams`)
- Per-page SEO metadata (`generateMetadata`)
- Zero client-side data fetching needed

### Why `useMemo` for filtering?
The filter operation runs over 15 events on every keystroke. `useMemo` with `[searchQuery, activeCategory, showLiveOnly]` deps prevents unnecessary recalculations. At 15 events it's not critical, but it's the right production pattern for when the dataset grows.

### Why `setInterval` for chat simulation?
A `setInterval` with randomized delay (2200–3000ms) creates a natural-feeling chat flow. The cleanup `return () => clearInterval(interval)` in `useEffect` prevents memory leaks. The 80-message cap prevents unbounded state growth.

---

## Routing

| Route | Type | Description |
|---|---|---|
| `/` | Server Component | Event listing with client-side filtering |
| `/event/[id]` | Server → Client | Streaming page for any event |

All 15 event routes are statically generated at build time via `generateStaticParams`.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14+ | Framework, App Router, SSG |
| React | 18+ | UI library |
| TypeScript | 5+ | Type safety |
| Tailwind CSS | 4+ | Utility classes + responsive |
| Material UI | 6+ | Icons only (not full components) |
| Emotion | Latest | MUI peer dependency |
| Lucide React | Latest | Additional icon set |

---

## SEO Implementation

- `layout.tsx` sets global `<title>`, `<meta description>`, `keywords`, and `openGraph`
- Each event page generates unique metadata via `generateMetadata`
- Semantic HTML: `<header>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<nav>`
- Single `<h1>` per page
- All interactive elements have unique `id` attributes
- `lang="en"` on `<html>`
- `next/font` for zero-layout-shift font loading

---

## Deployment

The app is configured for Vercel deployment (default for Next.js apps):
1. Push to GitHub
2. Connect repository to Vercel
3. Vercel auto-detects Next.js and builds with `npm run build`
4. No environment variables required (all data is static)
