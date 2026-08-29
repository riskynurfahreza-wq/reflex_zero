import Link from "next/link";

export default function Demo() {
  return (
    <section id="try-the-demo" className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-card border border-brand-900/10 bg-white/60 p-8 text-center md:p-12">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
          Ready to try REFLEX?
        </p>
        <h2 className="mx-auto mb-3 max-w-xl font-display text-3xl text-brand-900">
          Start with one comparison. Notice what happens next.
        </h2>
        <p className="mx-auto mb-6 max-w-lg text-sm leading-relaxed text-brand-900/70">
          The interactive prototype opens in its own space, separate from
          this page. It saves your session on your device and personalizes
          the next recommendation based on your own comparison pattern.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/demo"
            className="inline-block rounded-full bg-brand-600 px-6 py-3 text-sm text-sand-50 transition hover:bg-brand-700"
          >
            Try the demo
          </Link>
          <Link
            href="/how-it-works"
            className="inline-block rounded-full border border-brand-900/20 px-6 py-3 text-sm text-brand-900 transition hover:bg-brand-900/5"
          >
            How it works
          </Link>
        </div>
      </div>
    </section>
  );
}
