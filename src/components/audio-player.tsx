import { formatBytes } from "@/lib/text";

export function AudioPlayer({
  src,
  title,
  bytes,
}: {
  src: string;
  title: string;
  bytes?: number | null;
}) {
  const size = bytes ? formatBytes(bytes) : "";
  return (
    <figure className="space-y-2">
      <figcaption className="font-mono text-xs uppercase tracking-wide text-muted">
        Ljudfil från flödet{size ? ` · ${size}` : ""}
      </figcaption>
      <audio controls preload="none" src={src} aria-label={`Spela ${title}`}>
        <a href={src}>Ladda ner ljudfilen</a>
      </audio>
    </figure>
  );
}
