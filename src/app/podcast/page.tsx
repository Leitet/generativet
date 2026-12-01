import type { Metadata } from "next";
import Link from "next/link";
import { People } from "@/components/people";
import { SpotifyEmbed } from "@/components/spotify-embed";
import { getFeed } from "@/lib/rss";
import { LINKS, PODCAST_LINES, REVALIDATE_SECONDS } from "@/lib/site";
import { metaDescription, stripHtml } from "@/lib/text";

export const revalidate = REVALIDATE_SECONDS;

export async function generateMetadata(): Promise<Metadata> {
  const feed = await getFeed();
  return {
    title: "Podcast",
    description: metaDescription(stripHtml(feed.description)),
    alternates: { canonical: "/podcast" },
  };
}

export default async function PodcastPage() {
  const feed = await getFeed();
  const latest = feed.episodes[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid items-center gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* The gif is the existing podcast mark. unoptimized keeps the animation. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/generativet-podcast.gif"
          alt="Generativet podcast"
          width={600}
          height={600}
          className="w-full max-w-xs rounded-2xl border border-line"
        />
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Podcast</h1>
          <div className="mt-4 max-w-prose space-y-3 text-lg leading-relaxed text-muted">
            <p>{PODCAST_LINES[0]}</p>
            {feed.descriptionParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            <p>{PODCAST_LINES[1]}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-4 text-sm">
        <Link href={`/avsnitt/${latest.slug}`} className="text-teal-5 hover:underline">
          Senaste: {latest.label} {latest.title}
        </Link>
        <Link href="/avsnitt" className="text-teal-5 hover:underline">
          Hela arkivet
        </Link>
        <a href={LINKS.rss} className="text-teal-5 hover:underline" target="_blank" rel="noopener noreferrer">
          RSS
        </a>
      </div>

      <div className="mt-8 max-w-3xl">
        <SpotifyEmbed />
      </div>

      <section className="mt-14" aria-labelledby="podden-vilka">
        <h2 id="podden-vilka" className="text-2xl font-semibold tracking-tight">
          Vilka som hörs
        </h2>
        <div className="mt-6">
          <People />
        </div>
      </section>
    </div>
  );
}
