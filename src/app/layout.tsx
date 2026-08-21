import type { Metadata, Viewport } from "next";
import { Bevan, Inter } from "next/font/google";

import "./globals.css";

/**
 * The Figma sets every headline in a heavy italic *slab* — the serifs are
 * small but they are there on the E, N and G. Archivo is a grotesque, so it
 * matched the weight and the slant but not the letterform. Bevan is the
 * closest freely available slab and ships a real italic, so the lean is drawn
 * rather than skewed by the browser.
 */
const display = Bevan({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-bevan",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXTCAR — Engineered for Passion",
  description:
    "Frontend assignment: a responsive, themeable recreation of the NEXTCAR Figma prototype.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef0f3" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
};

/**
 * Applied before first paint so the page never flashes the wrong theme.
 * Mirrors the logic in `useTheme`.
 */
const THEME_BOOTSTRAP = `(function(){try{var stored=localStorage.getItem('nextcar:theme');var prefersLight=window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.setAttribute('data-theme',stored||(prefersLight?'light':'dark'));}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
