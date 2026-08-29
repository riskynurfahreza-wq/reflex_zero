const flow = [
  "Comparison",
  "Notice",
  "Examine",
  "Make room",
  "Re-evaluate",
  "Choose what matters",
  "Take action",
  "Reflect",
  "Learn",
];

export default function HowItWorks() {
  return (
    <section id="mechanism" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 max-w-xl">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
          How REFLEX works
        </p>
        <h2 className="font-display text-3xl text-brand-900">
          A process, not a collection of unrelated tools.
        </h2>
      </div>

      <div className="rounded-card border border-brand-900/10 bg-white/60 p-6">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 md:gap-x-3">
          {flow.map((step, i) => (
            <div key={step} className="flex items-center gap-2 md:gap-3">
              <span className="rounded-full border border-brand-900/10 bg-sand-50 px-3 py-1.5 text-xs font-medium text-brand-900 md:text-sm">
                {step}
              </span>
              {i < flow.length - 1 && <span className="text-brand-900/20">→</span>}
            </div>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-brand-900/60">
        REFLEX shifts resilience from avoiding every digital stressor toward
        repeatedly navigating comparison while staying psychologically
        grounded.
      </p>
    </section>
  );
}
