import Link from "next/link";
import { getPeople } from "@/lib/content";
import type { Person } from "@/lib/types";

function Card({ person, clamp }: { person: Person; clamp: boolean }) {
  return (
    <article
      id={person.id}
      className={`rounded-2xl border p-5 ${person.placeholder ? "border-dashed border-tomato/70" : "border-line bg-panel/50"}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold">{person.name}</h3>
        {person.placeholder ? (
          <span className="rounded-full border border-tomato px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-tomato">
            Platshållare
          </span>
        ) : null}
      </div>
      <div className="mt-3 space-y-3">
        {(clamp && !person.placeholder ? person.paragraphs.slice(0, 1) : person.paragraphs).map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="text-sm leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>
      {person.source ? <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">{person.source}</p> : null}
      {person.lecture ? (
        <Link href={`/forelasningar#${person.id}`} className="mt-3 inline-block text-sm text-teal-5 hover:underline">
          Föreläsningen
        </Link>
      ) : null}
    </article>
  );
}

export function People({ clamp = false, includeMira = true }: { clamp?: boolean; includeMira?: boolean }) {
  const people = getPeople().filter((person) => includeMira || person.id !== "mira");
  const humans = people.filter((person) => person.id !== "mira");
  const mira = people.find((person) => person.id === "mira");

  return (
    <div>
      <ul className="grid gap-4 md:grid-cols-2">
        {humans.map((person) => (
          <li key={person.id}>
            <Card person={person} clamp={clamp} />
          </li>
        ))}
      </ul>
      {mira ? (
        <div className="mt-4 grid gap-4 md:grid-cols-[180px_1fr] md:items-center">
          <div className="mira-breathe mx-auto h-40 w-40 rounded-full bg-[radial-gradient(circle_at_40%_40%,#72dbf3_0%,#52a9bb_32%,#4790a1_58%,rgba(14,17,21,0)_74%)]" />
          <Card person={mira} clamp={false} />
        </div>
      ) : null}
    </div>
  );
}
