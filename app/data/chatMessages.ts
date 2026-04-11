export interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  color: string;
  message: string;
  timestamp: Date;
  isSystem?: boolean;
}

const colors = [
  "#7c3aed", "#a855f7", "#ec4899", "#ef4444",
  "#f97316", "#eab308", "#22c55e", "#06b6d4",
  "#3b82f6", "#8b5cf6",
];

function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

export const initialMessages: ChatMessage[] = [
  { id: "m0", user: "StreamBot", avatar: "SB", color: "#7c3aed", message: "Welcome to the live stream! 🎉 Chat is LIVE!", timestamp: new Date(Date.now() - 120000), isSystem: true },
  { id: "m1", user: "xXDragonSlayer", avatar: "XD", color: randomColor(), message: "LETS GOOOOO THIS IS INSANE 🔥🔥🔥", timestamp: new Date(Date.now() - 110000) },
  { id: "m2", user: "cosmicVibes", avatar: "CV", color: randomColor(), message: "First time watching, is this usually this good?", timestamp: new Date(Date.now() - 105000) },
  { id: "m3", user: "ProGamer404", avatar: "PG", color: randomColor(), message: "NO WAY THAT JUST HAPPENED", timestamp: new Date(Date.now() - 100000) },
  { id: "m4", user: "nightOwl_", avatar: "NO", color: randomColor(), message: "the production quality is 🔥", timestamp: new Date(Date.now() - 95000) },
  { id: "m5", user: "TechWatcher22", avatar: "TW", color: randomColor(), message: "Watching from Tokyo 🇯🇵", timestamp: new Date(Date.now() - 90000) },
  { id: "m6", user: "galaxyStreamer", avatar: "GS", color: randomColor(), message: "POGGERS in the chat!", timestamp: new Date(Date.now() - 85000) },
  { id: "m7", user: "SilverFox", avatar: "SF", color: randomColor(), message: "This is the best event of 2026 no cap", timestamp: new Date(Date.now() - 80000) },
  { id: "m8", user: "NeonPulse", avatar: "NP", color: randomColor(), message: "stream quality is insane today", timestamp: new Date(Date.now() - 75000) },
  { id: "m9", user: "quantumLeap", avatar: "QL", color: randomColor(), message: "anyone else here from reddit?", timestamp: new Date(Date.now() - 70000) },
  { id: "m10", user: "MidnightCoder", avatar: "MC", color: randomColor(), message: "Stayed up just for this 😴➡️😳", timestamp: new Date(Date.now() - 65000) },
  { id: "m11", user: "xXDragonSlayer", avatar: "XD", color: "#ef4444", message: "OMGOMGOMGOMG", timestamp: new Date(Date.now() - 60000) },
  { id: "m12", user: "StreamBot", avatar: "SB", color: "#7c3aed", message: "🎁 Giveaway happening at 100K viewers!", timestamp: new Date(Date.now() - 55000), isSystem: true },
  { id: "m13", user: "AuroraWave", avatar: "AW", color: randomColor(), message: "this is making history fr fr", timestamp: new Date(Date.now() - 50000) },
  { id: "m14", user: "CryptoKnight", avatar: "CK", color: randomColor(), message: "Chat is moving so fast 🚀", timestamp: new Date(Date.now() - 45000) },
  { id: "m15", user: "PixelWizard", avatar: "PW", color: randomColor(), message: "LFG!!!! 💜💜💜", timestamp: new Date(Date.now() - 40000) },
];

export const simulatedMessages: Omit<ChatMessage, "id" | "timestamp">[] = [
  { user: "hyperSpeed99", avatar: "HS", color: randomColor(), message: "POGGERS" },
  { user: "starDrifter", avatar: "SD", color: randomColor(), message: "This is literally why I subscribe every year 🙌" },
  { user: "CosmicRay_", avatar: "CR", color: randomColor(), message: "the crowd is going WILD" },
  { user: "neon_ghost", avatar: "NG", color: randomColor(), message: "W W W W W" },
  { user: "ThunderBolt", avatar: "TB", color: randomColor(), message: "Watching with my whole squad rn, we're losing it 😂" },
  { user: "voltrixGamer", avatar: "VG", color: randomColor(), message: "5 star production as always 🌟" },
  { user: "InfiniteLoop", avatar: "IL", color: randomColor(), message: "did anyone see that?? insane" },
  { user: "ShadowPulse", avatar: "SP", color: randomColor(), message: "imagine missing this live... not me tho lol" },
  { user: "RiotFan2026", avatar: "RF", color: randomColor(), message: "This is peak content 🎮" },
  { user: "quantumLeap", avatar: "QL", color: randomColor(), message: "LETS GOOO" },
  { user: "AuroraBorealis", avatar: "AB", color: randomColor(), message: "Best stream of the year hands down" },
  { user: "ZephyrX", avatar: "ZX", color: randomColor(), message: "The quality though ?? Insane" },
  { user: "MidnightCoder", avatar: "MC", color: randomColor(), message: "Worth staying up for 💯" },
  { user: "TechWatcher22", avatar: "TW", color: randomColor(), message: "10/10 experience from Tokyo 🇯🇵" },
  { user: "LunarEclipse", avatar: "LE", color: randomColor(), message: "absolute cinema" },
  { user: "StreamBot", avatar: "SB", color: "#7c3aed", message: "🔴 You are watching LIVE — share this stream!", isSystem: true },
  { user: "NightCrawler", avatar: "NC", color: randomColor(), message: "I can't breathe this is too much" },
  { user: "VortexPrime", avatar: "VP", color: randomColor(), message: "POGGERS POGGERS POGGERS" },
  { user: "EclipseHunter", avatar: "EH", color: randomColor(), message: "chat is literally on fire rn 🔥" },
  { user: "CelestialDrift", avatar: "CD", color: randomColor(), message: "never seen production like this" },
];
