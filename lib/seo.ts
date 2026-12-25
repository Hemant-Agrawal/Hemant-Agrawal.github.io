import type { Metadata } from "next";
import { CERTIFICATE, KNACKLABS, PROFILE, RECOGNITION, SITE_URL, type Project } from "@/lib/content";

export const SITE_TITLE = "Hemant Agrawal | Forward Deployed & AI Engineer";
export const SITE_DESCRIPTION =
  "I build AI agents, workflow automation and full-stack products that take work off your team. SDE 3 at KnackLabs, working mostly as a forward deployed engineer.";

/** Complete tags for one page, so search results and shared links describe that page and not the home page. */
export function pageMeta({ title, description, path, type = "website" }: { title?: string; description: string; path: string; type?: "website" | "article" | "profile" }): Metadata {
  const full = title ? `${title} | ${PROFILE.name}` : SITE_TITLE;
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: "Hemant Agrawal: AI agents and automation that take work off your team" }];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: PROFILE.name, locale: "en_US", title: full, description, url: path, images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}

/** Whole sentences up to the length search results show, or whole words if the first is too long. */
export function summarise(text: string, max = 158) {
  let out = "";
  for (const s of text.split(/(?<=\.)\s+/)) {
    if ((out ? `${out} ${s}` : s).length > max) break;
    out = out ? `${out} ${s}` : s;
  }
  if (out.length >= 70) return out;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,;:]$/, "")}…`;
}

const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;

/** Who this site is about, on every page. */
export const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE_ID, url: `${SITE_URL}/`, name: PROFILE.name, description: SITE_DESCRIPTION, inLanguage: "en", publisher: { "@id": PERSON_ID } },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PROFILE.name,
      url: `${SITE_URL}/`,
      email: `mailto:${PROFILE.email}`,
      jobTitle: PROFILE.role,
      description: SITE_DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
      worksFor: { "@type": "Organization", name: PROFILE.employer, alternateName: "CAW Studios", url: KNACKLABS.site },
      alumniOf: ["Chandigarh University", "GLA University"].map((name) => ({ "@type": "CollegeOrUniversity", name })),
      award: RECOGNITION.map((r) => `${r.title}, ${r.detail}`),
      hasCredential: { "@type": "EducationalOccupationalCredential", name: CERTIFICATE.title, url: CERTIFICATE.href },
      sameAs: [PROFILE.linkedin, PROFILE.github],
      knowsAbout: ["AI agents", "Workflow automation", "Forward deployed engineering", "Full-stack development", "LLM integration", "Model Context Protocol", "n8n", "Next.js"],
    },
  ],
};

export const PROFILE_SCHEMA = { "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE_URL}/`, name: SITE_TITLE, isPartOf: { "@id": SITE_ID }, mainEntity: { "@id": PERSON_ID } };

export function projectSchema(p: Project) {
  const url = `${SITE_URL}/projects/${p.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [["Home", `${SITE_URL}/`], ["Projects", `${SITE_URL}/projects/`], [p.title, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
      { "@type": "CreativeWork", name: p.title, headline: p.headline, description: p.solution, url, author: { "@id": PERSON_ID }, keywords: p.stack.join(", "), ...(p.live || p.source ? { sameAs: [p.live?.href, p.source].filter(Boolean) } : {}) },
    ],
  };
}
