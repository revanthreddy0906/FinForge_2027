import { Inter, JetBrains_Mono, Orbitron } from "next/font/google";

/**
 * Display face for headings and buttons (token `font/display`): the wordmark's own typeface.
 * Variable weight axis, so one file covers 400–900.
 */
export const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
});

/** Body and UI face (token `font/body`). Also draws ₹, which Orbitron lacks. */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/**
 * Small technical details: labels, timers, registration IDs (token `font/mono`). Not preloaded,
 * so it never competes with the hero for bandwidth; the fallback is metric-adjusted.
 */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-jetbrains",
});
