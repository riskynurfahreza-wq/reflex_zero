import Link from "next/link";

const stages = [
  { number: "01", name: "Recognize", body: "Notice what triggered the comparison and what happened next." },
  { number: "02", name: "Expand perspective", body: "Step back from comparison-driven thoughts and consider what may be missing." },
  { number: "03", name: "Flex", body: "Make room for discomfort and evaluate whether the comparison is relevant, realistic, and aligned with what matters to you." },
  { number: "04", name: "Live by values", body: "Translate what matters into a small, controllable action." },
];

export default function HowItWorksTeaser() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
          The REFLEX process
        </p>
        <h2 className="font-display text-3xl text-brand-900">
          Four short stages, every time comparison shows up.
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {stages.map((s) => (
          <div key={s.number} className="rounded-card border border-brand-900/10 bg-white/50 p-5">
            <p className="mb-1 font-display text-sm text-accent-600">{s.number}</p>
            <p className="mb-1 font-display text-lg text-brand-900">{s.name}</p>
            <p className="text-sm leading-relaxed text-brand-900/60">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link href="/how-it-works" className="text-sm font-medium text-brand-600 hover:underline">
          See how REFLEX works →
        </Link>
      </div>
    </section>
  );
}
