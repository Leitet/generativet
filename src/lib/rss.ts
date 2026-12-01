import { XMLParser } from "fast-xml-parser";
import { cache } from "react";
import { REVALIDATE_SECONDS, RSS_URL } from "@/lib/site";
import type { Episode, EpisodeSummary, Feed } from "@/lib/types";
import {
  excerpt,
  firstParagraph,
  formatDuration,
  formatSwedishDate,
  nodeAttr,
  nodeText,
  stockholmYear,
  stripHtml,
  toIsoDuration,
} from "@/lib/text";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text",
  removeNSPrefix: false,
  processEntities: true,
  trimValues: true,
  isArray: (name) => name === "item",
});

function presentation(rawTitle: string): {
  label: string;
  title: string;
  number: number | null;
  slugBase: string;
} {
  const match = rawTitle.match(/^#\s*(\d+|special)\b\s*[-—–:]?\s*/i);
  if (!match) {
    const slugBase = rawTitle
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);
    return { label: "", title: rawTitle.trim(), number: null, slugBase: slugBase || "avsnitt" };
  }
  const token = match[1].toLowerCase();
  const number = /^\d+$/.test(token) ? Number(token) : null;
  return {
    label: `#${token}`,
    title: rawTitle.slice(match[0].length).trim() || rawTitle.trim(),
    number,
    slugBase: token,
  };
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function parseEpisode(item: unknown, fallbackImage: string, usedSlugs: Set<string>): Episode | null {
  const record = asRecord(item);
  const fullTitle = nodeText(record.title).trim();
  const guid = nodeText(record.guid).trim();
  const rawDescription = nodeText(record.description).trim();
  const enclosureUrl = nodeAttr(record.enclosure, "url");
  if (!fullTitle || !guid || !enclosureUrl) return null;

  const presented = presentation(fullTitle);
  let slug = presented.slugBase;
  if (usedSlugs.has(slug)) slug = `${presented.slugBase}-${guid.slice(0, 8)}`;
  usedSlugs.add(slug);

  const publishedRaw = nodeText(record.pubDate);
  const published = new Date(publishedRaw);
  const publishedAt = Number.isNaN(published.getTime()) ? publishedRaw : published.toISOString();
  const duration = nodeText(record["itunes:duration"]);
  const image = nodeAttr(record["itunes:image"], "href") || fallbackImage;
  const plain = stripHtml(rawDescription);
  const bytes = Number(nodeAttr(record.enclosure, "length"));

  return {
    slug,
    number: presented.number,
    label: presented.label,
    title: presented.title,
    fullTitle,
    publishedAt,
    dateLabel: formatSwedishDate(publishedAt),
    year: stockholmYear(publishedAt),
    duration,
    durationLabel: formatDuration(duration),
    isoDuration: toIsoDuration(duration),
    excerpt: excerpt(plain, 180),
    searchText: `${presented.label} ${presented.title} ${plain}`.replace(/\s+/g, " ").trim(),
    image,
    lead: firstParagraph(rawDescription),
    html: rawDescription,
    enclosureUrl,
    enclosureBytes: Number.isFinite(bytes) && bytes > 0 ? bytes : null,
    spotifyUrl: nodeText(record.link).trim(),
    guid,
  };
}

export function toSummary(episode: Episode): EpisodeSummary {
  return {
    slug: episode.slug,
    number: episode.number,
    label: episode.label,
    title: episode.title,
    fullTitle: episode.fullTitle,
    publishedAt: episode.publishedAt,
    dateLabel: episode.dateLabel,
    year: episode.year,
    duration: episode.duration,
    durationLabel: episode.durationLabel,
    isoDuration: episode.isoDuration,
    excerpt: episode.excerpt,
    searchText: episode.searchText,
    image: episode.image,
  };
}

export const getFeed = cache(async (): Promise<Feed> => {
  const response = await fetch(RSS_URL, {
    headers: {
      Accept: "application/rss+xml, application/xml, text/xml",
      "User-Agent": "generativet.se (https://www.generativet.se)",
    },
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`RSS-flödet svarade ${response.status}`);
  }

  const xml = await response.text();
  const parsed = parser.parse(xml) as { rss?: { channel?: Record<string, unknown> } };
  const channel = parsed.rss?.channel;
  if (!channel) throw new Error("RSS-flödet saknar kanal");

  const image = nodeAttr(channel["itunes:image"], "href");
  const description = nodeText(channel.description).trim();
  const descriptionParagraphs = stripHtml(description)
    .split("\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const usedSlugs = new Set<string>();
  const items = Array.isArray(channel.item) ? channel.item : [];
  const episodes = items
    .map((item) => parseEpisode(item, image, usedSlugs))
    .filter((episode): episode is Episode => episode !== null)
    .sort((a, b) => {
      const aTime = Date.parse(a.publishedAt);
      const bTime = Date.parse(b.publishedAt);
      if (Number.isNaN(aTime) || Number.isNaN(bTime)) return 0;
      return bTime - aTime;
    });

  if (episodes.length === 0) throw new Error("RSS-flödet innehöll inga avsnitt");

  return {
    title: nodeText(channel.title).trim() || "Generativet",
    description,
    descriptionParagraphs,
    image,
    link: nodeText(channel.link).trim() || "https://generativet.se",
    episodes,
  };
});

export async function getEpisode(slug: string): Promise<Episode | undefined> {
  const feed = await getFeed();
  return feed.episodes.find((episode) => episode.slug === slug);
}
