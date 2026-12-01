import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AudioPlayer } from "@/components/audio-player";
import { JsonLd } from "@/components/json-ld";
import { Shownotes } from "@/components/shownotes";
import { getEpisode, getFeed } from "@/lib/rss";
import { REVALIDATE_SECONDS, SITE_NAME, SITE_URL } from "@/lib/site";
import { excerpt, metaDescription } from "@/lib/text";

export const revalidate = REVALIDATE_SECONDS;
export const dynamicParams = true;

export async function generateStaticParams() {
  const feed = await getFeed();
  return feed.episodes.map((episode) => ({ slug: episode.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const episode = await getEpisode(params.slug);
  if (!episode) return { title: "Avsnitt saknas" };
  const description = metaDescription(episode.lead || episode.excerpt);
  const title = episode.label ? `${episode.label} ${episode.title}` : episode.title;
  return {
    title,
    description,
    alternates: { canonical: `/avsnitt/${episode.slug}` },
    openGraph: {
      title: episode.fullTitle,
      description,
      type: "article",
      url: `/avsnitt/${episode.slug}`,
      images: [{ url: episode.image, alt: `Omslag för ${episode.fullTitle}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: episode.fullTitle,
      description,
      images: [episode.image],
    },
  };
}

export default async function EpisodePage({ params }: { params: { slug: string } }) {
  const feed = await getFeed();
  const index = feed.episodes.findIndex((episode) => episode.slug === params.slug);
  if (index === -1) notFound();
  const episode = feed.episodes[index];
  const newer = index > 0 ? feed.episodes[index - 1] : undefined;
  const older = index < feed.episodes.length - 1 ? feed.episodes[index + 1] : undefined;

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-wide text-muted">
        <Link href="/avsnitt" className="text-teal-4 hover:text-teal-5">
          Alla avsnitt
        </Link>
      </p>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Image
          src={episode.image}
          alt={`Omslag för ${episode.fullTitle}`}
          width={800}
          height={800}
          priority
          className="aspect-square w-full rounded-2xl border border-line object-cover"
        />
        <div>
          {episode.label ? <p className="font-mono text-sm text-teal-4">{episode.label}</p> : null}
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">{episode.title}</h1>
          <p className="mt-3 font-mono text-xs text-muted">
            <time dateTime={episode.publishedAt}>{episode.dateLabel}</time>
            {episode.durationLabel ? ` · ${episode.durationLabel}` : ""}
          </p>
          <div className="mt-6">
            <AudioPlayer src={episode.enclosureUrl} title={episode.fullTitle} bytes={episode.enclosureBytes} />
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            {episode.spotifyUrl ? (
              <a href={episode.spotifyUrl} className="text-teal-5 hover:underline" target="_blank" rel="noopener noreferrer">
                Öppna på Spotify
              </a>
            ) : null}
            <a href={episode.enclosureUrl} className="text-teal-5 hover:underline">
              Ljudfil
            </a>
          </div>
        </div>
      </div>

      <section className="mt-12 max-w-prose" aria-labelledby="shownotes-rubrik">
        <h2 id="shownotes-rubrik" className="font-mono text-xs uppercase tracking-wide text-muted">
          Shownotes
        </h2>
        <div className="mt-4">
          <Shownotes html={episode.html} />
        </div>
      </section>

      <nav aria-label="Fler avsnitt" className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {newer ? (
          <Link href={`/avsnitt/${newer.slug}`} className="rounded-2xl border border-line p-4 hover:border-teal-3">
            <span className="font-mono text-xs uppercase tracking-wide text-muted">Nyare</span>
            <span className="mt-1 block">
              {newer.label} {newer.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {older ? (
          <Link href={`/avsnitt/${older.slug}`} className="rounded-2xl border border-line p-4 hover:border-teal-3 sm:text-right">
            <span className="font-mono text-xs uppercase tracking-wide text-muted">Äldre</span>
            <span className="mt-1 block">
              {older.label} {older.title}
            </span>
          </Link>
        ) : null}
      </nav>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "PodcastEpisode",
          name: episode.fullTitle,
          description: excerpt(episode.lead || episode.excerpt, 320),
          datePublished: episode.publishedAt,
          duration: episode.isoDuration,
          episodeNumber: episode.number ?? undefined,
          url: `${SITE_URL}/avsnitt/${episode.slug}`,
          image: episode.image,
          inLanguage: "sv",
          associatedMedia: {
            "@type": "MediaObject",
            contentUrl: episode.enclosureUrl,
            encodingFormat: "audio/mpeg",
          },
          partOfSeries: {
            "@type": "PodcastSeries",
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />
    </article>
  );
}
