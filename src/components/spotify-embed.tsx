import { SPOTIFY_EMBED } from "@/lib/site";

export function SpotifyEmbed({ title = "Generativet på Spotify" }: { title?: string }) {
  return (
    <iframe
      src={SPOTIFY_EMBED}
      title={title}
      width="100%"
      height="352"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="w-full overflow-hidden rounded-2xl border border-line bg-panel"
      style={{ border: 0 }}
    />
  );
}
