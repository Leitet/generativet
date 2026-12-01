"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto w-full max-w-xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-semibold">Något gick fel</h1>
      <p className="mt-3 text-muted">Avsnitten kunde inte hämtas just nu.</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 min-h-11 rounded-full border border-line px-4 text-sm hover:border-teal-3"
      >
        Försök igen
      </button>
    </section>
  );
}
