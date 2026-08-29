import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:pt-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent-600">
            Metacognitive resilience trainer
          </p>
          <h1 className="font-display text-4xl leading-[1.1] text-brand-900 md:text-5xl">
            Social comparison will always show up. Reflex helps you decide
            what actually deserves to guide you.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-900/70">
            Reflex does not try to make you compare less. It recognizes a
            comparison trigger as it happens, helps you examine the thought
            behind it, makes room for the discomfort, and redirects you
            toward action that actually matters to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/demo"
              className="rounded-full bg-brand-600 px-6 py-3 text-sm text-sand-50 transition hover:bg-brand-700"
            >
              Try the interactive demo
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-full border border-brand-900/20 px-6 py-3 text-sm text-brand-900 transition hover:bg-brand-900/5"
            >
              See how REFLEX works
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-card border border-brand-900/10 bg-white/60 p-6">
            <p className="mb-3 text-xs uppercase tracking-widest text-brand-900/50">
              The adaptive cycle
            </p>
            <ol className="space-y-3 font-display text-lg text-brand-900">
              <li className="flex items-center gap-3">
                <span className="text-accent-600">01</span> Notice the trigger
              </li>
              <li className="flex items-center gap-3">
                <span className="text-accent-600">02</span> Examine the thought
              </li>
              <li className="flex items-center gap-3">
                <span className="text-accent-600">03</span> Make room for the feeling
              </li>
              <li className="flex items-center gap-3">
                <span className="text-accent-600">04</span> Act on your values
              </li>
            </ol>
            <p className="mt-4 border-t border-brand-900/10 pt-4 text-sm text-brand-900/60">
              The Adaptive REFLEX Engine learns your comparison pattern and
              personalizes what it highlights on your next visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
