import Link from "next/link";
import { DISCORD_BLURB, LINKS, SITE_NAME } from "@/lib/site";

const internal = [
  { href: "/avsnitt", label: "Alla avsnitt" },
  { href: "/podcast", label: "Podcast" },
  { href: "/forelasningar", label: "Föreläsningar" },
];

const external = [
  { href: LINKS.spotify, label: "Spotify" },
  { href: LINKS.rss, label: "RSS" },
  { href: LINKS.discord, label: "Discord" },
  { href: LINKS.shop, label: "Shop" },
  { href: LINKS.stormblad, label: "Stormblad" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={160} height={17} className="h-4 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-muted">{DISCORD_BLURB}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {internal.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-muted hover:text-paper">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm">
          {external.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-muted hover:text-paper" target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="border-t border-line px-4 py-4 text-center font-mono text-xs text-muted">© {SITE_NAME}</p>
    </footer>
  );
}
