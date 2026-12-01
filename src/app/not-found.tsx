import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-xl px-4 py-20 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-wide text-teal-4">404</p>
      <h1 className="mt-3 text-3xl font-semibold">Sidan finns inte</h1>
      <p className="mt-3 text-muted">Avsnittet eller sidan saknas. Arkivet har de avsnitt som ligger i flödet.</p>
      <Link href="/avsnitt" className="mt-6 inline-block text-teal-5 hover:underline">
        Till alla avsnitt
      </Link>
    </section>
  );
}
