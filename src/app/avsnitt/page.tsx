import type { Metadata } from "next";
import { Archive } from "@/components/archive";
import { getFeed, toSummary } from "@/lib/rss";
import { REVALIDATE_SECONDS } from "@/lib/site";

export const revalidate = REVALIDATE_SECONDS;

export const metadata: Metadata = {
  title: "Alla avsnitt",
  description: "Arkivet med alla avsnitt av Generativet, hämtat från poddens RSS-flöde.",
  alternates: { canonical: "/avsnitt" },
};

export default async function EpisodesPage() {
  const feed = await getFeed();
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Alla avsnitt</h1>
      <p className="mt-3 max-w-prose text-muted">
        {feed.episodes.length} avsnitt, med titel, datum, längd och beskrivning från flödet.
      </p>
      <div className="mt-8">
        <Archive episodes={feed.episodes.map(toSummary)} />
      </div>
    </section>
  );
}
