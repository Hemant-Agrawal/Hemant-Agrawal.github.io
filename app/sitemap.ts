import type { MetadataRoute } from "next";
import { PROJECTS, SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

/** URLs only. A last-modified date that changes on every build would be wrong, and Google ignores dates it cannot trust. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "projects/", "experience/", "ai-lab/", "homelab/", "contact/", ...PROJECTS.map((p) => `projects/${p.slug}/`)].map((path) => ({ url: `${SITE_URL}/${path}` }));
}
