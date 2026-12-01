import type { Metadata } from "next";
import Image from "next/image";
import { getPerson } from "@/lib/content";
import { lectureBooking, lectureIntro, lectureQuotes, lectureReferences } from "@/content/lectures";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Föreläsningar och workshops",
  description:
    "Föreläsningar och workshops med Generativet. Bokningar hanteras av Stormblad.",
  alternates: { canonical: "/forelasningar" },
};

const lecturerIds = ["anders", "fredrik", "johan-leitet"] as const;

export default function LecturesPage() {
  const lecturers = lecturerIds.map((id) => getPerson(id)).filter((person) => person !== undefined);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Föreläsningar och workshops</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
        {lectureIntro.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>

      <Image
        src="/team.png"
        alt="Tecknad representation av Fredrik, Johan och Anders"
        width={1780}
        height={1256}
        className="mt-8 h-auto w-full rounded-2xl border border-line"
        sizes="(min-width: 768px) 768px, 100vw"
      />

      <div className="mt-10 space-y-10">
        {lecturers.map((person) => (
          <section key={person.id} aria-labelledby={`${person.id}-rubrik`}>
            <h2 id={`${person.id}-rubrik`} className="text-2xl font-semibold">
              <span id={person.id}>{person.name}</span>
            </h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted">
              {person.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12" aria-labelledby="referenser-rubrik">
        <h2 id="referenser-rubrik" className="text-2xl font-semibold">
          Referenser
        </h2>
        <p className="mt-3 leading-relaxed text-muted">{lectureReferences}</p>
        <div className="mt-6 space-y-6">
          {lectureQuotes.map((quote) => (
            <figure key={quote.text.slice(0, 48)} className="border-l-2 border-teal-1 pl-4">
              <blockquote className="italic leading-relaxed text-paper">“{quote.text}”</blockquote>
              {quote.attribution ? (
                <figcaption className="mt-2 text-right text-sm text-muted">/{quote.attribution}</figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="bokningar-rubrik">
        <h2 id="bokningar-rubrik" className="text-2xl font-semibold">
          Bokningar
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-muted">
          <p>{lectureBooking[0]}</p>
          <p>
            Alla bokningar hanteras av{" "}
            <a href={LINKS.stormblad} className="text-teal-5 hover:underline" target="_blank" rel="noopener noreferrer">
              Stormblad
            </a>
            . {lectureBooking[1]}
          </p>
        </div>
      </section>
    </article>
  );
}
