import editorialJson from "@/content/editorial.json";
import hostsJson from "@/content/hosts.json";
import type { EditorialItem, Person } from "@/lib/types";

function readItems(value: unknown): EditorialItem[] {
  if (!Array.isArray(value)) return [];
  const items: EditorialItem[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    if (typeof record.text !== "string" || !record.text.trim()) continue;
    const href = typeof record.href === "string" ? record.href.trim() : undefined;
    const safeHref =
      href && (href.startsWith("/") || href.startsWith("https://") || href.startsWith("http://"))
        ? href
        : undefined;
    items.push({
      text: record.text.trim(),
      title: typeof record.title === "string" && record.title.trim() ? record.title.trim() : undefined,
      href: safeHref,
      date: typeof record.date === "string" && record.date.trim() ? record.date.trim() : undefined,
      placeholder: record.placeholder === true,
    });
  }
  return items;
}

export function getEditorial() {
  const source = editorialJson as {
    highlights?: unknown;
    upcoming?: unknown;
    sinceLast?: unknown;
  };
  return {
    highlights: readItems(source.highlights),
    upcoming: readItems(source.upcoming),
    sinceLast: readItems(source.sinceLast),
  };
}

export function getPeople(): Person[] {
  const people = (hostsJson as { people?: unknown }).people;
  if (!Array.isArray(people)) return [];
  return people.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const record = entry as Record<string, unknown>;
    if (typeof record.id !== "string" || typeof record.name !== "string") return [];
    const paragraphs = Array.isArray(record.paragraphs)
      ? record.paragraphs.filter((paragraph): paragraph is string => typeof paragraph === "string" && paragraph.trim().length > 0)
      : [];
    if (paragraphs.length === 0) return [];
    return [
      {
        id: record.id,
        name: record.name,
        lecture: record.lecture === true,
        placeholder: record.placeholder === true,
        source: typeof record.source === "string" ? record.source : "",
        paragraphs,
      },
    ];
  });
}

export function getPerson(id: string): Person | undefined {
  return getPeople().find((person) => person.id === id);
}
