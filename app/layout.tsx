import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StreamVerse — Live Event Streaming Platform",
  description:
    "Watch live events, concerts, esports championships, sports, tech conferences and more on StreamVerse — your one-stop platform for premium live content.",
  keywords: ["live streaming", "events", "esports", "concerts", "sports", "tech conferences"],
  openGraph: {
    title: "StreamVerse — Live Event Streaming Platform",
    description: "Watch the world's best live events on StreamVerse",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
