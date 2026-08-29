import Link from "next/link";

const revisit = ["Triggers", "Thoughts", "Emotions", "Perspective reflections", "Values", "Actions", "Follow-up reflections"];

export default function JourneyTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-card border border-brand-900/10 bg-white/60 p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
              REFLEX journey
            </p>
            <h2 className="mb-4 font-display text-3xl text-brand-900">
              Individual reflections become a personal learning record.
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-brand-900/70">
              Your reflections. Your patterns. What you noticed, what you
              chose, and your next step — never a clinical history or a
              patient record.
            </p>
            <Link
              href="/demo"
              className="inline-block rounded-full border border-brand-900/20 px-5 py-2.5 text-sm text-brand-900 transition hover:bg-brand-900/5"
            >
              Explore the journey
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {revisit.map((r) => (
              <span
                key={r}
                className="rounded-full bg-sand-100 px-3 py-1.5 text-xs text-brand-900/70"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
