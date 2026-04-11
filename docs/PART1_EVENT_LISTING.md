# Part 1 — Event Listing Page

## Overview

The Event Listing Page is the main landing page of StreamVerse. It displays all available live and upcoming events in a responsive grid layout with filtering and search functionality.

---

## File Structure

```
app/
  app/page.tsx              ← Homepage (Event Listing Page)
  components/
    Navbar.tsx              ← Top navigation bar
    EventCard.tsx           ← Individual event card
    FilterChips.tsx         ← Category + Live Now filters
  data/
    events.ts               ← 15 mock events + utilities
```

---

## Features

### 🔍 Search Bar
- Located in the Navbar on desktop, expanded in the mobile menu
- Real-time filtering: as you type, cards update instantly (no button press needed)
- Searches across: **title**, **category**, **streamer name**, and **tags**
- Implemented with `useState` + `useMemo` for performance

### 🎯 Filter Chips
The FilterChips component provides:
- **"Live Now" toggle** — filters to only show currently live events (highlighted in red)
- **Category chips** — All, Gaming, Music, Sports, Tech, Art, Film
- Each chip shows a **count badge** of how many events match
- Active chip is visually highlighted with a category-specific color
- Chips use category-appropriate colors (purple for Gaming, pink for Music, green for Sports, etc.)

### 🃏 Event Cards (custom — no MUI Card)
Each card is a fully custom `<article>` element styled with inline CSS and:

| Feature | Details |
|---|---|
| Event Image | Unsplash image with fallback icon |
| Live Badge | Pulsing red "LIVE" badge with animation |
| Category Badge | Color-coded by category |
| Viewer Count | Only shown for live events |
| Duration | Overlay in bottom-right corner |
| Streamer Avatar | Colored initials badge |
| Event Title | 2-line clamp with ellipsis |
| Schedule Date/Time | Formatted with locale |
| ❤️ Like Button | Toggles state, updates count |
| 🔗 Share Button | Copies event URL to clipboard |
| 👁 View/Watch Button | Navigates to streaming page |

### 📐 Layout
- **Desktop**: 3-column grid (`repeat(auto-fill, minmax(300px, 1fr))`)
- **Tablet**: 2-column grid (auto-adjusts)
- **Mobile**: Single-column stack
- Events are split into **"Live Now"** and **"Upcoming Events"** sections

### 🦸 Hero Section
- Animated live event count badge
- Large heading with gradient text
- Stats row (live count, total count, categories)

---

## State Management

```typescript
const [searchQuery, setSearchQuery]         ← controls search text
const [activeCategory, setActiveCategory]   ← active filter chip
const [showLiveOnly, setShowLiveOnly]       ← live-only toggle

// Derived state (no extra state needed)
const filtered = useMemo(() => events.filter(...), [searchQuery, activeCategory, showLiveOnly]);
```

---

## Responsiveness

| Breakpoint | Behavior |
|---|---|
| `≤ 768px` | Single column, search inside hamburger menu |
| `769px – 1024px` | 2-column grid, all filters visible |
| `≥ 1025px` | 3-column grid, search in navbar |

Media queries are handled via inline CSS `className="hidden-mobile"` + `<style jsx>` blocks in Navbar, and CSS `repeat(auto-fill, minmax(300px, 1fr))` for automatic column adjustments.

---

## Performance Notes

- Images use `<img>` with `onError` fallback (no external library needed)
- `useMemo` prevents re-filtering on every render
- Card entrance animation staggered by index (`animationDelay: index * 50ms`)
