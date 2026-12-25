import type { MetadataRoute } from "next";
import { PROJECTS, SITE_URL } from "@/lib/content";

export const dynamic = "force-static";


export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "", priority: 1.0, changeFrequency: "monthly" },
    { path: "experience", priority: 0.9, changeFrequency: "monthly" },
    { path: "projects", priority: 0.9, changeFrequency: "monthly" },
    { path: "ai-lab", priority: 0.7, changeFrequency: "monthly" },
    { path: "homelab", priority: 0.7, changeFrequency: "monthly" },
    { path: "contact", priority: 0.6, changeFrequency: "yearly" },
    ...PROJECTS.map((p) => ({ path: `projects/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
