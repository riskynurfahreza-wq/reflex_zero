const notAim = [
  "Eliminate social media",
  "Eliminate comparison",
  "Force positive thinking",
  "Diagnose mental health conditions",
  "Replace professional mental health care",
];

const aim = [
  "Recognize comparison as it happens",
  "Build metacognitive awareness",
  "Create perspective",
  "Tolerate comparison-related discomfort",
  "Evaluate whether comparison is useful",
  "Reconnect with personal values",
  "Take meaningful action",
  "Learn from recurring patterns",
];

export default function Positioning() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 text-center">
        <p className="font-display text-2xl text-brand-900 md:text-3xl">
          Comparison may keep happening. But your response can change.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-card border border-brand-900/10 bg-white/60 p-6">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-brand-900/40">
            REFLEX does not aim to
          </p>
          <ul className="space-y-2 text-sm text-brand-900/60">
            {notAim.map((n) => (
              <li key={n} className="flex items-start gap-2">
                <span className="mt-0.5 text-brand-900/25">–</span>
                {n}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-card border border-brand-600/20 bg-brand-100 p-6">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-brand-700">
            REFLEX aims to
          </p>
          <ul className="space-y-2 text-sm text-brand-900">
            {aim.map((a) => (
              <li key={a} className="flex items-start gap-2">
                <span className="mt-0.5 text-accent-600">+</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
