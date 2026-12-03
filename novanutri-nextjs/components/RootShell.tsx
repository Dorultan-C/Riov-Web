import { Geist, Geist_Mono, Noto_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { themeInitScript } from "@/lib/theme";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

// Nothing reads --font-geist-mono for text, so this face does not paint body copy.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Greek fallback only. The variable axis covers the weights the site sets
// (400, 500, 600, 650, 700, 800) in one file per subset. Not preloaded:
// the browser fetches a file only when a Greek glyph is painted.
const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["greek", "greek-ext"],
  weight: "variable",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/** First family in a next/font list (`'Geist', 'Geist Fallback'`). */
function primaryFamily(fontFamily: string): string {
  const comma = fontFamily.indexOf(",");
  return (comma === -1 ? fontFamily : fontFamily.slice(0, comma)).trim();
}

/** Metric-adjusted fallback family, when next/font generated one. */
function metricFallback(fontFamily: string): string | undefined {
  const comma = fontFamily.indexOf(",");
  if (comma === -1) return undefined;
  const rest = fontFamily.slice(comma + 1).trim();
  return rest || undefined;
}

/** Shared <html>/<body> shell used by every root layout (one per route group). */
export default function RootShell({
  lang,
  children,
}: {
  lang: string;
  children: React.ReactNode;
}) {
  // next/font's variable is "Family, Family Fallback". That Arial fallback has
  // no unicode-range, so it would paint Greek before Noto Sans. Keep each
  // primary face, and park Geist's metric fallback after Noto.
  const fontFace = {
    "--font-geist-sans": primaryFamily(geistSans.style.fontFamily),
    "--font-noto-sans": primaryFamily(notoSans.style.fontFamily),
    "--font-geist-fallback": metricFallback(geistSans.style.fontFamily) ?? "ui-sans-serif",
  } as React.CSSProperties;

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoSans.variable} h-full antialiased`}
      style={fontFace}
    >
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
