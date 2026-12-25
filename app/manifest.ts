import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";
import { withBase } from "@/lib/withBase";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_TITLE,
    short_name: "Hemant Agrawal",
    description: SITE_DESCRIPTION,
    start_url: withBase("/"),
    display: "browser",
    background_color: "#0b0c10",
    theme_color: "#0b0c10",
    icons: [192, 512].map((n) => ({ src: withBase(`/web-app-manifest-${n}x${n}.png`), sizes: `${n}x${n}`, type: "image/png" })),
  };
}
