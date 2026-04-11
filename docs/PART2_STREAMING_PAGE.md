# Part 2 — Event Streaming Page

## Overview

The Event Streaming Page is displayed when a user clicks on any event card. It provides a full streaming experience with a responsive video player, live chat panel, and event description.

---

## File Structure

```
app/
  app/
    event/
      [id]/
        page.tsx              ← Server Component (metadata + data fetching)
        EventStreamingPage.tsx ← Client Component (all interactive UI)
  components/
    VideoPlayer.tsx           ← Responsive YouTube iframe embed
    LiveChat.tsx              ← Live chat panel with simulation
  data/
    chatMessages.ts           ← Initial + simulated chat messages
```

---

## Architecture: Server + Client Split

The `[id]/page.tsx` is a **Next.js Server Component** that:
- Fetches the event from the static mock data
- Generates per-page SEO metadata (`generateMetadata`)
- Pre-generates all static paths (`generateStaticParams`)
- Returns `notFound()` for invalid event IDs

The `EventStreamingPage.tsx` is a **Client Component** that:
- Receives the event object as a prop
- Handles all interactivity (like, share, chat)

---

## Features

### 🎥 Video Player
- **File**: `components/VideoPlayer.tsx`
- Wrapper div with `paddingTop: 56.25%` achieves a **responsive 16:9 aspect ratio** without JavaScript
- Uses a YouTube `<iframe>` embed with `autoplay=1&mute=1` for immediate playback
- `allowFullScreen` enabled
- Purple glow shadow (`box-shadow`) for premium visual polish

```
+------------------------------------------+
|                                          |
|        YouTube Video (16:9)               |
|                                          |
+------------------------------------------+
```

### 💬 Live Chat Panel
- **File**: `components/LiveChat.tsx`
- **Initial messages**: 16 pre-seeded messages loaded from `data/chatMessages.ts`
- **Simulated incoming messages**: A `setInterval` fires every 2–3 seconds (randomized) pulling from a pool of 20 simulated messages, cycling in order
- **Auto-scroll**: A `useRef` to the bottom of the message list, triggered via `useEffect` whenever `messages` updates
- **Message cap**: Max 80 messages kept in state (old ones trimmed) to prevent memory issues
- **Viewer count fluctuation**: ±100 viewers randomly every interval, simulating a live stream
- **Emoji picker**: 12 common emojis that append to the input on click
- **Keyboard shortcut**: `Enter` to send, `Shift+Enter` would allow multiline (capped by `maxLength=200`)

#### Message Types
| Type | Visual Indicator |
|---|---|
| System messages (StreamBot) | Purple border + background |
| Regular messages | No background |
| User's own messages | Purple username color |

### 📝 Description Section
- Event description in clean typography with 1.75 line-height
- Tag list with `#` prefix icons
- Host info, schedule, viewer count, and duration in a meta info strip

### ↩️ Navigation
- Sticky back button returns to listing page
- Breadcrumb trail shows event title

---

## Layout (Responsive)

### Desktop (≥ 900px)
```
+--------------------+--------+
|                    |        |
|   Video (70%)      | Chat   |
|                    | (30%)  |
+--------------------+        |
|                    | 360px  |
|   Description      | sticky |
|                    |        |
+--------------------+--------+
```

### Mobile/Tablet (< 900px)
```
+--------------------+
|   Video (100%)     |
+--------------------+
|   Live Chat (480px)|
+--------------------+
|   Description      |
+--------------------+
```

The switch is achieved by a `<style jsx>` block that overrides `grid-template-columns: 1fr !important` at `max-width: 900px`.

---

## State Management

```typescript
const [liked, setLiked]       ← heart button toggle
const [likeCount, setLikeCount] ← live count display
const [shared, setShared]     ← share button feedback (2.5s)
```

In `LiveChat.tsx`:
```typescript
const [messages, setMessages] ← all chat messages
const [input, setInput]       ← chat input value
const [showEmoji, setShowEmoji] ← emoji picker visibility
const [liveViewers, setLiveViewers] ← fluctuating viewer count
```

---

## SEO

Each event page gets unique metadata via `generateMetadata`:
- `title`: `{event.title} — StreamVerse`
- `description`: First 160 chars of event description
- `openGraph.images`: Event thumbnail image URL

`generateStaticParams` pre-generates all 15 event paths at build time for optimal performance.

---

## No-Backend Strategy

Since no backend is required:
- All event data lives in `data/events.ts`
- Chat messages are simulated with `setInterval` + a rotating pool from `data/chatMessages.ts`
- Likes/shares are client-side state only (resets on refresh — intentional for demo)
- URL sharing copies the current `window.location.href` to clipboard via the Clipboard API
