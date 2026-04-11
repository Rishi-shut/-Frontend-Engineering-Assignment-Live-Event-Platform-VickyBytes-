export interface ChatMessage {
  user: string;
  message: string;
  avatar: string;
  color: string;
  isSystem?: boolean;
}

const colors = [
  "#f43f5e", "#8b5cf6", "#3b82f6", "#10b981", "#f59e0b",
  "#06b6d4", "#ec4899", "#84cc16", "#a855f7", "#fb923c",
];

const randomColor = () => colors[Math.floor(Math.random() * colors.length)];

export const initialMessages: ChatMessage[] = [
  { user: "NeonRider", avatar: "NR", color: "#f43f5e", message: "LETS GOOOO!! 🚀" },
  { user: "StormChaser", avatar: "SC", color: "#8b5cf6", message: "The visuals are insane tonight" },
  { user: "CyberQueen", avatar: "CQ", color: "#ec4899", message: "Anyone else seeing that drone shot??" },
  { user: "PixelPioneer", avatar: "PP", color: "#10b981", message: "Azure Music Festival always kills it" },
  { user: "System", avatar: "SY", color: "#3b82f6", message: "Welcome to the chat! Keep it friendly.", isSystem: true },
  { user: "BassDrop", avatar: "BD", color: "#f59e0b", message: "This drop is about to be legendary" },
  { user: "GlitchMaster", avatar: "GM", color: "#fb923c", message: "WAAAAAAIT FOR IT" },
  { user: "DreamWalker", avatar: "DW", color: "#06b6d4", message: "best stream of 2026 hands down" },
];

export const simulatedMessages: ChatMessage[] = [
  { user: "SynthWave", avatar: "SW", color: randomColor(), message: "I'm literally crying right now 😭" },
  { user: "NovaBlast", avatar: "NB", color: randomColor(), message: "POG POG POG" },
  { user: "ShadowKey", avatar: "SK", color: randomColor(), message: "That lighting setup is professional grade" },
  { user: "ElectroFox", avatar: "EF", color: randomColor(), message: "vibes are immaculate" },
  { user: "DigitalNomad", avatar: "DN", color: randomColor(), message: "Watching from the beach! 🏖️" },
  { user: "SkyHigh", avatar: "SH", color: randomColor(), message: "This is what I live for" },
  { user: "AeroSwift", avatar: "AS", color: randomColor(), message: "can we get an encore??" },
  { user: "PulseVibe", avatar: "PV", color: randomColor(), message: "Azure energy is real ⚡" },
  { user: "ZeroGravity", avatar: "ZG", color: randomColor(), message: "I never want this to end" },
  { user: "InfiniteLoop", avatar: "IL", color: randomColor(), message: "Is it just me or was that transition smooth??" },
  { user: "SparkleDash", avatar: "SD", color: randomColor(), message: "✨✨✨✨✨✨✨✨" },
  { user: "QuantumBit", avatar: "QB", color: randomColor(), message: "The sync is perfect" },
  { user: "ZephyrX", avatar: "ZX", color: randomColor(), message: "The quality though ?? Insane" },
  { user: "MidnightCoder", avatar: "MC", color: randomColor(), message: "Worth staying up for 💯" },
  { user: "TechWatcher22", avatar: "TW", color: randomColor(), message: "10/10 experience from Tokyo 🇯🇵" },
  { user: "LunarEclipse", avatar: "LE", color: randomColor(), message: "absolute cinema" },
  { user: "StreamBot", avatar: "SB", color: "#3b82f6", message: "🔴 You are watching LIVE — share this stream!", isSystem: true },
  { user: "NightCrawler", avatar: "NC", color: randomColor(), message: "I can't breathe this is too much" },
  { user: "VortexPrime", avatar: "VP", color: randomColor(), message: "POGGERS POGGERS POGGERS" },
  { user: "EclipseHunter", avatar: "EH", color: randomColor(), message: "chat is literally on fire rn 🔥" },
  { user: "CelestialDrift", avatar: "CD", color: randomColor(), message: "never seen production like this" },
];
