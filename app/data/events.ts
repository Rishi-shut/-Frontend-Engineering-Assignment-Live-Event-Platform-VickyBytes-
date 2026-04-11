export interface Event {
  id: string;
  title: string;
  category: "Gaming" | "Music" | "Sports" | "Tech" | "Art" | "Film";
  image: string;
  isLive: boolean;
  viewerCount: number;
  scheduledAt: string;
  description: string;
  tags: string[];
  streamer: string;
  streamerAvatar: string;
  youtubeId: string;
  likes: number;
  duration: string;
}

export const events: Event[] = [
  {
    id: "evt-001",
    title: "World Championship Finals 2026 — League of Legends",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80",
    isLive: true,
    viewerCount: 842500,
    scheduledAt: "2026-04-09T18:00:00Z",
    description:
      "The most anticipated esports event of the year is here. Watch the top 16 teams from around the world battle it out for the Summoner's Cup. Two weeks of intense group stages culminate in this epic Grand Final showdown. Witness history being made live.",
    tags: ["esports", "lol", "championship", "gaming"],
    streamer: "RiotGamesLive",
    streamerAvatar: "RG",
    youtubeId: "dQw4w9WgXcQ",
    likes: 124300,
    duration: "Live",
  },
  {
    id: "evt-002",
    title: "Taylor Swift — The Eras Tour: Live Stream Experience",
    category: "Music",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80",
    isLive: true,
    viewerCount: 2150000,
    scheduledAt: "2026-04-09T20:00:00Z",
    description:
      "Experience the magic of the Eras Tour from anywhere in the world. This exclusive live stream brings Taylor Swift's record-breaking concert directly to your screen in stunning 4K quality with Dolby Atmos audio.",
    tags: ["concert", "pop", "music", "liveshow"],
    streamer: "TaylorSwiftOfficial",
    streamerAvatar: "TS",
    youtubeId: "dQw4w9WgXcQ",
    likes: 891200,
    duration: "Live",
  },
  {
    id: "evt-003",
    title: "UEFA Champions League — Semi Finals Live",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80",
    isLive: true,
    viewerCount: 3400000,
    scheduledAt: "2026-04-09T19:45:00Z",
    description:
      "The Champions League semi-final promises an electrifying clash between two European giants. Watch every tackle, goal, and moment of brilliance as the world's best clubs compete for a spot in the final.",
    tags: ["football", "uefa", "champions", "soccer"],
    streamer: "UEFAOfficial",
    streamerAvatar: "UA",
    youtubeId: "dQw4w9WgXcQ",
    likes: 445000,
    duration: "Live",
  },
  {
    id: "evt-004",
    title: "Google I/O 2026 — Keynote & Developer Deep Dives",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-12T17:00:00Z",
    description:
      "Join us for the most significant tech event of the year. Google's annual developer conference brings announcements across Android, AI, cloud, and more. Watch live keynotes and technical sessions.",
    tags: ["google", "developer", "ai", "android"],
    streamer: "GoogleDevelopers",
    streamerAvatar: "GD",
    youtubeId: "dQw4w9WgXcQ",
    likes: 67800,
    duration: "3h 20m",
  },
  {
    id: "evt-005",
    title: "Digital Art Masters: Live Painting with Procreate",
    category: "Art",
    image: "https://images.unsplash.com/photo-1561909848-977d0e8c5693?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-10T14:00:00Z",
    description:
      "Award-winning digital artist Mia Chen creates a stunning cyberpunk cityscape from scratch in real time. Watch every brush stroke, learn pro techniques, and ask questions in the live Q&A.",
    tags: ["art", "procreate", "digitalart", "tutorial"],
    streamer: "MiaChenArt",
    streamerAvatar: "MC",
    youtubeId: "dQw4w9WgXcQ",
    likes: 23100,
    duration: "2h 45m",
  },
  {
    id: "evt-006",
    title: "Valorant Pro League — Grand Finals Day 2",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-11T16:00:00Z",
    description:
      "The VPL Grand Finals continue with best-of-5 matches across the bracket. Five of the world's top Valorant teams compete for the championship title and a $500K prize pool. Don't miss a single spike plant.",
    tags: ["valorant", "esports", "fps", "competitive"],
    streamer: "ValorantEsports",
    streamerAvatar: "VE",
    youtubeId: "dQw4w9WgXcQ",
    likes: 89300,
    duration: "5h",
  },
  {
    id: "evt-007",
    title: "Billie Eilish — Hit Me Hard and Soft World Tour",
    category: "Music",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-13T21:00:00Z",
    description:
      "Stream Billie Eilish's sold-out world tour live from Madison Square Garden. The Grammy-winning artist performs hits from her critically acclaimed album in a visually stunning production with state-of-the-art lighting.",
    tags: ["concert", "indie-pop", "billie", "livemusic"],
    streamer: "BillieEilishOfficial",
    streamerAvatar: "BE",
    youtubeId: "dQw4w9WgXcQ",
    likes: 312400,
    duration: "2h 10m",
  },
  {
    id: "evt-008",
    title: "NBA Playoffs 2026 — Conference Finals Game 5",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-14T00:30:00Z",
    description:
      "The stakes couldn't be higher as the series is tied 2-2. Game 5 of the NBA Conference Finals is a must-watch as both teams leave everything on the court. Who will advance to the Finals?",
    tags: ["nba", "basketball", "playoffs", "sports"],
    streamer: "NBAOfficial",
    streamerAvatar: "NA",
    youtubeId: "dQw4w9WgXcQ",
    likes: 178900,
    duration: "2h 30m",
  },
  {
    id: "evt-009",
    title: "OpenAI Dev Day 2026 — GPT-5 & New APIs Revealed",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1677442135968-6db3b0025e95?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-15T18:00:00Z",
    description:
      "OpenAI's annual developer day promises major announcements including the official launch of GPT-5, new API features, and a showcase of what's next for AI. Join developers from around the world for this landmark event.",
    tags: ["ai", "openai", "gpt", "developer"],
    streamer: "OpenAI",
    streamerAvatar: "OA",
    youtubeId: "dQw4w9WgXcQ",
    likes: 94200,
    duration: "4h",
  },
  {
    id: "evt-010",
    title: "Abstract Futures — Live Generative Art Exhibition",
    category: "Art",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-16T15:00:00Z",
    description:
      "Five internationally recognized generative artists converge for a 6-hour live exhibition. Watch as algorithms and human creativity combine to produce breathtaking real-time art pieces that evolve every second.",
    tags: ["generative", "nft", "digitalart", "exhibition"],
    streamer: "AbstractFutures",
    streamerAvatar: "AF",
    youtubeId: "dQw4w9WgXcQ",
    likes: 15600,
    duration: "6h",
  },
  {
    id: "evt-011",
    title: "Formula 1 — Monaco Grand Prix Live Coverage",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1558618047-3c0e7f2b7f70?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-17T13:00:00Z",
    description:
      "The crown jewel of motorsport returns. The Monaco Grand Prix winds through the iconic streets of Monte Carlo. Watch live as the world's fastest drivers navigate the tightest, most glamorous circuit on the F1 calendar.",
    tags: ["f1", "formula1", "motorsport", "monaco"],
    streamer: "F1Official",
    streamerAvatar: "F1",
    youtubeId: "dQw4w9WgXcQ",
    likes: 267800,
    duration: "3h",
  },
  {
    id: "evt-012",
    title: "React Summit 2026 — The Future of Frontend",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-18T09:00:00Z",
    description:
      "The world's biggest React conference goes live. Two days of talks, workshops, and panels from the people shaping the future of web development. Topics include Server Components, AI integration, and performance optimization.",
    tags: ["react", "javascript", "frontend", "conference"],
    streamer: "ReactSummit",
    streamerAvatar: "RS",
    youtubeId: "dQw4w9WgXcQ",
    likes: 42100,
    duration: "8h",
  },
  {
    id: "evt-013",
    title: "Minecraft Championship — Season 3 Grand Finale",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1587573578317-44fd2b4c5d2a?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-19T17:00:00Z",
    description:
      "MCC Season 3 reaches its epic conclusion with 40 of the biggest creators and streamers competing in 8 unique Minecraft mini-games. $250K prize pool and the coveted MCC trophy on the line.",
    tags: ["minecraft", "mcc", "creator", "gaming"],
    streamer: "NoxcrewOfficial",
    streamerAvatar: "NO",
    youtubeId: "dQw4w9WgXcQ",
    likes: 198700,
    duration: "4h 30m",
  },
  {
    id: "evt-014",
    title: "Coachella 2026 — Weekend 2 Live Stream",
    category: "Music",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-20T22:00:00Z",
    description:
      "Miss out on the festival? Don't worry — Coachella Weekend 2 is streaming live with full coverage across all three stages. Catch headliners, surprise guests, and the viral moments the internet will be talking about for weeks.",
    tags: ["coachella", "festival", "music", "liveshow"],
    streamer: "CoachellaValleyMusic",
    streamerAvatar: "CV",
    youtubeId: "dQw4w9WgXcQ",
    likes: 423100,
    duration: "10h",
  },
  {
    id: "evt-015",
    title: "Dune: Awakening — World Premiere Screening",
    category: "Film",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80",
    isLive: false,
    viewerCount: 0,
    scheduledAt: "2026-04-22T19:00:00Z",
    description:
      "The most-anticipated film of 2026 holds its global premiere simultaneously in 45 countries. Join millions worldwide for the red carpet livestream, exclusive cast interviews, and the first official screening of Dune: Awakening.",
    tags: ["dune", "film", "premiere", "scifi"],
    streamer: "WarnerBrosOfficial",
    streamerAvatar: "WB",
    youtubeId: "dQw4w9WgXcQ",
    likes: 156300,
    duration: "5h",
  },
];

export const categories = ["All", "Gaming", "Music", "Sports", "Tech", "Art", "Film"] as const;
export type Category = (typeof categories)[number];

export function formatViewerCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return count.toString();
}

export function formatScheduledDate(dateStr: string): { date: string; time: string } {
  const d = new Date(dateStr);
  const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
  return { date, time };
}
