import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { ChatAvatar } from "@/components/ChatAvatar";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SectionTransitions } from "@/components/motion/SectionTransitions";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { KNACKLABS, PROFILE, RECOGNITION, SITE_URL } from "@/lib/content";
import "./globals.css";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-jetbrains-mono", display: "swap", preload: false });

const TITLE = "Hemant Agrawal | Forward Deployed & AI Engineer";
const DESCRIPTION =
  "Full-stack and AI engineer at KnackLabs with a forward deployed focus: understanding real problems, then building AI agents, automations and products that solve them.";

export const viewport: Viewport = { themeColor: "#07080c" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Hemant Agrawal" },
  description: DESCRIPTION,
  keywords: ["Hemant Agrawal", "Full-Stack Engineer", "AI Engineer", "Forward Deployed Engineer", "AI Agents", "Model Context Protocol", "n8n", "Claude", "Next.js", "TypeScript"],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    siteName: PROFILE.name,
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.png"] },
  robots: { index: true, follow: true },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
};

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  jobTitle: PROFILE.role,
  award: RECOGNITION.map((r) => r.title),
  worksFor: { "@type": "Organization", name: PROFILE.employer, url: KNACKLABS.site },
  alumniOf: ["Chandigarh University", "GLA University"],
  sameAs: [PROFILE.linkedin, PROFILE.github],
  knowsAbout: ["Forward deployed engineering", "Full-stack development", "LLM integration", "AI agents", "Workflow automation", "Model Context Protocol"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <body>
        <SmoothScroll />
        <SectionTransitions />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <ChatAvatar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
        {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      </body>
    </html>
  );
}
