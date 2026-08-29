const progression = ["One session", "Reflection history", "Recurring patterns", "More relevant guidance"];

const patternExamples = [
  "recurring triggers",
  "recurring thoughts",
  "common responses",
  "repeated values",
  "action patterns",
];

export default function ReflectLearn() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
            Reflect &amp; learn over time
          </p>
          <h2 className="mb-4 font-display text-3xl text-brand-900">
            Your reflection doesn&apos;t end when the session does.
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-brand-900/70">
            REFLEX preserves your reflections so you can look back at what
            triggered comparison, what you noticed, what you chose, and what
            happened next.
          </p>
          <p className="text-xs text-brand-900/50">
            Over time, this can surface {patternExamples.join(", ")} — patterns
            you&apos;ve noticed, not a diagnosis.
          </p>
        </div>
        <div className="rounded-card border border-brand-900/10 bg-white/60 p-6">
          <div className="space-y-3">
            {progression.map((p, i) => (
              <div key={p} className="flex items-center gap-3">
                <span className="font-display text-sm text-accent-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-base text-brand-900">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
