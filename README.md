# StreamVerse — Live Event Streaming Platform

> A responsive, premium-quality Live Event Streaming Platform UI built for the VickyBytes Frontend Engineering Assignment.

[![Deployed on Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://your-vercel-url.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

---

## 🌐 Deployment Link

> **Live Demo**: https://streamverse-jet.vercel.app/

---

## 📋 Project Overview

StreamVerse is a fully responsive live event streaming platform UI that covers two main sections:

### Part 1 — Event Listing Page (`/`)
- **15 event cards** across 6 categories: Gaming, Music, Sports, Tech, Art, Film
- Real-time **search filtering** by title, streamer, tags, or category
- **Filter chips** for category and "Live Now" toggles with event counts
- Responsive **grid layout**: 3 columns → 2 → 1 depending on screen size
- Custom event cards (no MUI Card) with like toggle, share, and watch button
- Hero section with animated live count badge and stats

### Part 2 — Event Streaming Page (`/event/:id`)
- **Responsive YouTube video embed** (16:9 aspect ratio)
- **Live chat panel** with simulated incoming messages every 2–3 seconds
- Auto-scroll chat, emoji picker, and keyboard send support
- Event description, host info, tags, like, and share actions
- Desktop: 70/30 video-chat split | Mobile: stacked layout

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 14 (App Router) | Framework, routing, SSG, server components |
| **React** | 18 | UI library |
| **TypeScript** | 5 | Type safety across all components |
| **Tailwind CSS** | 4 | Utility classes, responsive layout |
| **Material UI** | 6 | Icons only (not full card components) |
| **Emotion** | Latest | MUI peer dependency |
| **Custom CSS** | — | Design tokens, animations, glassmorphism |

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js `>=18.x`
- npm `>=9.x`

### 1. Clone the repository
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
.
├── app/                        ← Next.js application
│   ├── layout.tsx          ← Root layout (font, metadata)
│   ├── globals.css         ← Design system (CSS vars, animations)
│   ├── page.tsx            ← Event Listing Page (Part 1)
│   └── event/[id]/
│       ├── page.tsx        ← Server component (SEO, data)
│       └── EventStreamingPage.tsx  ← Streaming UI (Part 2)
├── components/
│   ├── Navbar.tsx          ← Sticky navigation with search
│   ├── EventCard.tsx       ← Custom event card
│   ├── FilterChips.tsx     ← Category + live filters
│   ├── VideoPlayer.tsx     ← Responsive YouTube embed
│   └── LiveChat.tsx        ← Live chat with simulation
├── data/
│   ├── events.ts           ← 15 mock events + types
│   └── chatMessages.ts     ← Chat seed + simulation pool
├── public/                 ← Static assets for deployment
├── docs/                   ← Technical documentation
│   ├── PART1_EVENT_LISTING.md
│   ├── PART2_STREAMING_PAGE.md
│   └── ARCHITECTURE.md
├── package.json            ← Dependencies and scripts
├── tailwind.config.js      ← Styling configuration
├── .gitignore
└── README.md
```

---

## 📚 Documentation

Detailed technical documentation for each part lives in the `/docs` folder:

- [`docs/PART1_EVENT_LISTING.md`](./docs/PART1_EVENT_LISTING.md) — Event listing page: search, filters, card design
- [`docs/PART2_STREAMING_PAGE.md`](./docs/PART2_STREAMING_PAGE.md) — Streaming page: video player, live chat, layout
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Design system, tech decisions, SEO

---

## 🎨 Design Highlights

- **Dark theme** with near-black background (`#0a0a0f`)
- **Glassmorphism** on navbar and overlays (`backdrop-filter: blur`)
- **Purple gradient** primary color (`#7c3aed → #a855f7`)
- **Category-specific colors** for each event type
- **Micro-animations**: card hover lift, live pulse, fade-in-up entrance
- **Responsive** across mobile, tablet, and desktop

---

## ✅ Assignment Checklist

### Part 1 — Event Listing Page
- [x] Event Image
- [x] Event Title
- [x] ❤️ Like Button (UI toggle with count)
- [x] 🔗 Share Button (copies URL to clipboard)
- [x] View/Watch Button (navigates to streaming page)
- [x] Schedule Date and Time
- [x] Grid-based layout (12–15 cards) — **15 cards included**
- [x] Clean spacing and alignment
- [x] Search Bar (real-time filtering)
- [x] Filter Options (category + Live Now)
- [x] Mobile / Tablet / Desktop responsive
- [x] Custom card (no MUI Card)

### Part 2 — Event Streaming Page
- [x] Large responsive Video Container (YouTube embed)
- [x] Live Chat panel (beside on desktop, below on mobile)
- [x] Input box + message list
- [x] Auto scroll
- [x] Simulated messages (no backend)
- [x] Event description below video

### Bonus
- [x] Smooth animations (fadeInUp, livePulse, slideInRight)
- [x] Better filtering logic (search + category + live toggle combined)
- [x] Chat UX improvements (emoji picker, keyboard shortcut, viewer count)
- [x] SEO basics (generateMetadata, semantic HTML, Open Graph)

---

## 🌐 Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Ensure **Framework Preset** is set to `Next.js`
5. Ensure **Root Directory** is `left blank`  (Do not type anything)
6. Vercel auto-detects everything — click **Deploy**
7. Update the deployment URL in this README

---

*Built with ❤️ for the VickyBytes Frontend Engineering Assignment*