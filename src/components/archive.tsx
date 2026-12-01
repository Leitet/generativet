"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { EpisodeSummary } from "@/lib/types";

export function Archive({ episodes }: { episodes: EpisodeSummary[] }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");

  const years = useMemo(() => {
    const values = new Set(episodes.map((episode) => episode.year).filter(Boolean));
    return Array.from(values).sort((a, b) => Number(b) - Number(a));
  }, [episodes]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("sv");
    return episodes.filter((episode) => {
      if (year && episode.year !== year) return false;
      if (!needle) return true;
      return episode.searchText.toLocaleLowerCase("sv").includes(needle);
    });
  }, [episodes, query, year]);

  return (
    <div>
      <form
        className="grid gap-3 sm:grid-cols-[1fr_auto]"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <div>
          <label htmlFor="episode-search" className="font-mono text-xs uppercase tracking-wide text-muted">
            Sök i avsnitt
          </label>
          <input
            id="episode-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Titel, nummer eller ord i beskrivningen"
            autoComplete="off"
            className="mt-2 min-h-11 w-full rounded-xl border border-line bg-panel px-3 text-paper placeholder:text-muted/70"
          />
        </div>
        <div>
          <label htmlFor="episode-year" className="font-mono text-xs uppercase tracking-wide text-muted">
            År
          </label>
          <select
            id="episode-year"
            value={year}
            onChange={(event) => setYear(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-xl border border-line bg-panel px-3 text-paper sm:min-w-36"
          >
            <option value="">Alla år</option>
            {years.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </form>

      <p className="mt-4 font-mono text-xs text-muted" aria-live="polite">
        {filtered.length} avsnitt
        {query || year ? " matchar" : ""}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-6 text-muted">Inga avsnitt matchar sökningen.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {filtered.map((episode) => (
            <li key={episode.slug}>
              <Link
                href={`/avsnitt/${episode.slug}`}
                className="flex gap-4 py-4 transition hover:bg-panel/80"
              >
                <Image
                  src={episode.image}
                  alt=""
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] shrink-0 rounded-lg object-cover"
                />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {episode.label ? (
                      <span className="font-mono text-sm text-teal-4">{episode.label}</span>
                    ) : null}
                    <span className="font-medium text-paper">{episode.title}</span>
                  </span>
                  <span className="mt-1 block font-mono text-xs text-muted">
                    <time dateTime={episode.publishedAt}>{episode.dateLabel}</time>
                    {episode.durationLabel ? ` · ${episode.durationLabel}` : ""}
                  </span>
                  {episode.excerpt ? (
                    <span className="mt-2 line-clamp-2 block text-sm text-muted">{episode.excerpt}</span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
