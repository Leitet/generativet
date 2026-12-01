import site from "@/content/site.json";

export const SITE_NAME = site.name;
export const SITE_URL = site.url;
export const RSS_URL = site.rss;
export const REVALIDATE_SECONDS = site.revalidateSeconds;
export const LINKS = site.links;
export const DISCORD_BLURB = site.discordBlurb;
export const PODCAST_LINES = site.podcastLines;
export const SPOTIFY_SHOW_ID = site.spotifyShowId;

export const SPOTIFY_EMBED = `https://open.spotify.com/embed/show/${site.spotifyShowId}?utm_source=generator&theme=0`;

export const NAV = [
  { href: "/avsnitt", label: "Avsnitt" },
  { href: "/podcast", label: "Podcast" },
  { href: "/forelasningar", label: "Föreläsningar" },
  { href: LINKS.spotify, label: "Spotify", external: true },
  { href: LINKS.discord, label: "Discord", external: true },
  { href: LINKS.shop, label: "Shop", external: true },
] as const;
