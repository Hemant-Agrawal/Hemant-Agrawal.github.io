import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { ContactDialog } from "@/components/contact/ContactDialog";
import { ChatAvatar } from "@/components/ChatAvatar";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SectionTransitions } from "@/components/motion/SectionTransitions";
import { IconMotion } from "@/components/motion/IconMotion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/JsonLd";
import { PROFILE, SITE_URL } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_SCHEMA, SITE_TITLE } from "@/lib/seo";
import { THEME_SCRIPT } from "@/lib/themeScript";
import { withBase } from "@/lib/withBase";
import "./globals.css";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-jetbrains-mono", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f4f5f8" }, { media: "(prefers-color-scheme: dark)", color: "#0b0c10" }] };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${PROFILE.name}` },
  description: SITE_DESCRIPTION,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  icons: {
    icon: [{ url: withBase("/favicon.svg"), type: "image/svg+xml" }, { url: withBase("/favicon-96x96.png"), sizes: "96x96", type: "image/png" }, { url: withBase("/favicon.ico"), sizes: "any" }],
    apple: withBase("/apple-touch-icon.png"),
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /></head>
      <body>
        <SmoothScroll />
        <IconMotion />
        <SectionTransitions />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <ChatAvatar />
        <ContactDialog />
        <JsonLd data={SITE_SCHEMA} />
        {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      </body>
    </html>
  );
}
