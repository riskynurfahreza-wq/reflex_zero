const from = ["Automatic comparison", "Emotional discomfort", "Automatic response"];
const toward = ["Awareness", "Perspective", "Flexibility", "Values-directed action"];

export default function WhatReflexHelps() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
          What REFLEX helps you do
        </p>
        <h2 className="font-display text-3xl text-brand-900">
          Shift the pattern, not just the moment.
        </h2>
      </div>

      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-card border border-brand-900/10 bg-white/50 p-5">
          <p className="mb-3 text-xs uppercase tracking-widest text-brand-900/40">From</p>
          <div className="space-y-2">
            {from.map((f) => (
              <p key={f} className="text-sm text-brand-900/60">{f}</p>
            ))}
          </div>
        </div>

        <div className="text-center font-display text-2xl text-accent-600">→</div>

        <div className="rounded-card border border-brand-600/20 bg-brand-100 p-5">
          <p className="mb-3 text-xs uppercase tracking-widest text-brand-700">Toward</p>
          <div className="space-y-2">
            {toward.map((t) => (
              <p key={t} className="text-sm font-medium text-brand-900">{t}</p>
            ))}
          </div>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-brand-900/60">
        REFLEX preserves your reflections and learns from them over time, so
        each session can become a little more relevant than the last.
      </p>
    </section>
  );
}
