import Link from "next/link";
import { getEditorial } from "@/lib/content";
import type { EditorialItem } from "@/lib/types";

function Entry({ item }: { item: EditorialItem }) {
  const body = (
    <>
      <span className="mb-1 flex flex-wrap items-center gap-2">
        {item.placeholder ? (
          <span className="rounded-full border border-tomato px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-tomato">
            Platshållare
          </span>
        ) : null}
        {item.date ? <span className="font-mono text-xs text-muted">{item.date}</span> : null}
        {item.title ? <span className="font-medium text-paper">{item.title}</span> : null}
      </span>
      <span className="block text-sm text-muted">{item.text}</span>
    </>
  );

  const className = `block rounded-xl border px-4 py-3 ${
    item.placeholder ? "border-dashed border-tomato/70" : "border-line"
  }`;

  if (!item.href) return <div className={className}>{body}</div>;
  if (item.href.startsWith("/")) {
    return (
      <Link href={item.href} className={`${className} hover:border-teal-3`}>
        {body}
      </Link>
    );
  }
  return (
    <a href={item.href} className={`${className} hover:border-teal-3`} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  );
}

function Group({ label, items }: { label: string; items: EditorialItem[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wide text-teal-4">{label}</h3>
      <div className="mt-3 space-y-3">
        {items.map((item, index) => (
          <Entry key={`${item.title ?? ""}-${item.text.slice(0, 24)}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function Editorial() {
  const editorial = getEditorial();
  const hasContent =
    editorial.highlights.length + editorial.upcoming.length + editorial.sinceLast.length > 0;
  if (!hasContent) return null;

  const groups = [
    editorial.sinceLast.length > 0,
    editorial.upcoming.length > 0,
    editorial.highlights.length > 0,
  ].filter(Boolean).length;

  return (
    <section aria-labelledby="redaktionellt-rubrik" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <h2 id="redaktionellt-rubrik" className="font-mono text-xs uppercase tracking-wide text-muted">
        Redaktionellt
      </h2>
      <div className={`mt-4 grid gap-8 ${groups > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
        <Group label="Sedan sist" items={editorial.sinceLast} />
        <Group label="På gång" items={editorial.upcoming} />
        <Group label="Höjdpunkter" items={editorial.highlights} />
      </div>
    </section>
  );
}
