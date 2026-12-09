import type { Metadata } from "next";
import localFont from "next/font/local";
import { getSettings } from "@/lib/data";
import "./globals.css";

// Self-hosted copies of the Google Fonts Cinzel and Outfit (OFL), so builds never need to download them.
const cinzel = localFont({ src: "./fonts/Cinzel.woff2", variable: "--font-cinzel", weight: "400 700", display: "swap" });
const outfit = localFont({ src: "./fonts/Outfit.woff2", variable: "--font-outfit", weight: "300 700", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const name = [s.siteName, s.siteNameAccent].filter(Boolean).join(" ");
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(base),
    title: { default: s.metaTitle || name, template: `%s | ${name}` },
    description: s.metaDescription,
    icons: s.faviconUrl ? { icon: s.faviconUrl } : undefined,
    openGraph: { siteName: name, type: "website", images: s.ogImage ? [s.ogImage] : undefined },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (Grammarly, password managers, ColorZilla...) add
    // attributes to <html>/<body> before React loads, which otherwise triggers a hydration warning.
    <html lang="en" className={`${cinzel.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
