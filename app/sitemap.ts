import type { MetadataRoute } from "next"

import { profile } from "@/content/profile"
import { projectsWithPages } from "@/content/projects"

export const dynamic = "force-static"

// No lastModified: a build timestamp on every URL is a signal search engines learn to ignore.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.site}/`, changeFrequency: "monthly", priority: 1 },
    ...projectsWithPages.map((p) => ({
      url: `${profile.site}/projects/${p.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ]
}
