import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AudioPlayer } from "@/components/audio-player";
import { Editorial } from "@/components/editorial";
import { MiraOrb } from "@/components/mira-orb";
import { People } from "@/components/people";
import { SpotifyEmbed } from "@/components/spotify-embed";
import { Archive } from "@/components/archive";
import { getFeed, toSummary } from "@/lib/rss";
import { DISCORD_BLURB, LINKS, REVALIDATE_SECONDS } from "@/lib/site";
import { excerpt } from "@/lib/text";

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const chip =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-line px-4 text-sm text-paper hover:border-teal-3 hover:text-teal-5";

export default async function HomePage() {
  const feed = await getFeed();
  const latest = feed.episodes[0];
  const summaries = feed.episodes.map(toSummary);

  return (
    <>
      <section className="relative overflow-hidden" aria-labelledby="senaste-rubrik">
        <p className="sr-only">
          En animerad, pulserande form i teal föreställer Mira, poddens AI-producent.
        </p>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-4 py-8 sm:px-6 lg:min-h-[760px] lg:grid-cols-[minmax(0,640px)_minmax(280px,1fr)] lg:py-12">
          <div className="order-2 rounded-3xl border border-line bg-ink/80 p-5 backdrop-blur-md sm:p-8 lg:order-1">
            {feed.descriptionParagraphs[0] ? (
              <p className="text-sm leading-relaxed text-muted">{feed.descriptionParagraphs[0]}</p>
            ) : null}
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wide text-leaf">
              <span className="inline-block h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              Senaste avsnittet
            </p>
            <div className="mt-4 flex gap-4">
              <Image
                src={latest.image}
                alt={`Omslag för ${latest.fullTitle}`}
                width={96}
                height={96}
                priority
                className="h-24 w-24 shrink-0 rounded-xl object-cover"
              />
              <div>
                <p className="font-mono text-sm text-teal-4">{latest.label}</p>
                <h1 id="senaste-rubrik" className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {latest.title}
                </h1>
                <p className="mt-2 font-mono text-xs text-muted">
                  <time dateTime={latest.publishedAt}>{latest.dateLabel}</time>
                  {latest.durationLabel ? ` · ${latest.durationLabel}` : ""}
                </p>
              </div>
            </div>
            {latest.lead ? (
              <p className="mt-5 leading-relaxed text-paper">
                {latest.lead.length > 420 ? excerpt(latest.lead, 420) : latest.lead}
              </p>
            ) : null}
            <div className="mt-6">
              <AudioPlayer src={latest.enclosureUrl} title={latest.fullTitle} bytes={latest.enclosureBytes} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={`/avsnitt/${latest.slug}`} className={chip}>
                Avsnittssida
              </Link>
              {latest.spotifyUrl ? (
                <a href={latest.spotifyUrl} className={chip} target="_blank" rel="noopener noreferrer">
                  Öppna på Spotify
                </a>
              ) : null}
              <a href={LINKS.rss} className={chip} target="_blank" rel="noopener noreferrer">
                RSS
              </a>
              <a href={LINKS.discord} className={chip} target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">{DISCORD_BLURB}</p>
          </div>
          <div className="relative order-1 h-72 sm:h-80 lg:order-2 lg:h-full lg:min-h-[560px]">
            <MiraOrb className="absolute inset-0 h-full w-full" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6" aria-label="Spotify">
        <h2 className="font-mono text-xs uppercase tracking-wide text-muted">På Spotify</h2>
        <div className="mt-4 max-w-3xl">
          <SpotifyEmbed title="Spela senaste avsnittet av Generativet på Spotify" />
        </div>
      </section>

      <Editorial />

      <section id="arkiv" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6" aria-labelledby="arkiv-rubrik">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="arkiv-rubrik" className="text-2xl font-semibold tracking-tight">
            Arkiv
          </h2>
          <p className="font-mono text-xs text-muted">{feed.episodes.length} avsnitt</p>
        </div>
        <div className="mt-6">
          <Archive episodes={summaries} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6" aria-labelledby="vilka-rubrik">
        <h2 id="vilka-rubrik" className="text-2xl font-semibold tracking-tight">
          Vilka som hörs
        </h2>
        <p className="mt-3 max-w-prose text-sm text-muted">
          Presentationerna av Anders, Fredrik och Johan Leitet kommer från föreläsningssidan. Johan Falk och Mira
          saknades där. Det som står om dem är hämtat ur flödet, och det som saknas är märkt som platshållare.
        </p>
        <div className="mt-6">
          <People clamp />
        </div>
      </section>
    </>
  );
}
