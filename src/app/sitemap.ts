import type { MetadataRoute } from "next";
import { getFeed } from "@/lib/rss";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const feed = await getFeed();
  const episodes = feed.episodes.map((episode) => ({
    url: `${SITE_URL}/avsnitt/${episode.slug}`,
    lastModified: episode.publishedAt,
  }));

  return [
    { url: SITE_URL, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/podcast`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/forelasningar`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/avsnitt`, changeFrequency: "hourly", priority: 0.8 },
    ...episodes,
  ];
}
