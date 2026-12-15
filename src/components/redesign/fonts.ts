import { DM_Sans, Libre_Baskerville, Newsreader, Playfair_Display } from "next/font/google";

/**
 * One weight each. Next's font loader fails in this repo when a Google font
 * is asked for several weights or styles at once.
 * Loaded only by redesigned pages.
 */
export const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: true,
  preload: false,
});

export const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-libre",
  display: "swap",
  adjustFontFallback: true,
  preload: false,
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: true,
  preload: false,
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-sans",
  display: "swap",
  adjustFontFallback: true,
  preload: false,
});

export const redesignFontClassName = [
  newsreader.variable,
  libreBaskerville.variable,
  playfair.variable,
  dmSans.variable,
].join(" ");
