import Link from "next/link";

const dimensions = [
  {
    label: "Trigger awareness",
    body: "Built from how often you log an episode in the comparison radar.",
  },
  {
    label: "Perspective",
    body: "Built from thought laboratory sessions you complete.",
  },
  {
    label: "Psychological flexibility",
    body: "Built from how often you assess a comparison's attainability.",
  },
  {
    label: "Values-based action",
    body: "Built from small actions you actually follow through on.",
  },
];

export default function Profile() {
  return (
    <section id="resilience-profile" className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
            Personal resilience profile
          </p>
          <h2 className="mb-4 font-display text-3xl text-brand-900">
            Four developmental indicators, not a diagnostic score.
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-brand-900/70">
            Each indicator is calculated directly from your REFLEX activity
            patterns, not a number set in advance. All trigger logs and
            thought records are processed and stored on your device.
          </p>
          <div className="space-y-4">
            {dimensions.map((d) => (
              <div key={d.label} className="border-l-2 border-brand-600/20 pl-3">
                <p className="text-sm font-medium text-brand-900">{d.label}</p>
                <p className="text-xs text-brand-900/50">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-card border border-brand-900/10 bg-white/60 p-6">
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-brand-900/50">
            Adaptive escalation layer
          </p>
          <p className="mb-4 text-sm leading-relaxed text-brand-900/80">
            If a pattern of distress persists across your sessions, this
            profile also surfaces a pathway toward professional support.
            REFLEX never diagnoses any condition.
          </p>
          <Link
            href="/demo"
            className="inline-block rounded-full bg-brand-600 px-5 py-2.5 text-sm text-sand-50 transition hover:bg-brand-700"
          >
            Open the live profile in the demo
          </Link>
          <p className="mt-4 text-xs text-brand-900/50">
            REFLEX is a promotive and preventive layer, not a replacement
            for professional mental health care.
          </p>
        </div>
      </div>
    </section>
  );
}
