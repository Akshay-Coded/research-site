import type { MetadataRoute } from "next";
import { getSite, nav, siteUrl } from "@/lib/site";

// Every public page, built from the content, so new projects and notes are
// listed as soon as they are published.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { allProjects, notes } = await getSite();
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...nav.map((item) => ({ url: `${siteUrl}${item.href}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...allProjects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...notes.map((n) => ({
      url: `${siteUrl}/notes/${n.slug}`,
      ...(n.date ? { lastModified: new Date(n.date) } : {}),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
