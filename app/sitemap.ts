import type { MetadataRoute } from "next";
import { ALL_PATHS } from "@/lib/sizes";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return ALL_PATHS.map((path) => ({
    url: path === "/" ? `${base}/` : `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "/" || path === "/queen-mattress-dimensions" ? 1 : 0.8,
  }));
}
