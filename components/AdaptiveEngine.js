export default function AdaptiveEngine() {
  return (
    <section id="adaptive" className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
            Adaptive REFLEX
          </p>
          <h2 className="mb-4 font-display text-3xl text-brand-900">
            Your previous reflections can shape what comes next.
          </h2>
          <p className="text-sm leading-relaxed text-brand-900/70">
            As reflections accumulate, REFLEX can identify recurring trigger
            and response patterns and offer more relevant prompts or
            exercises next time — based on accumulated reflection patterns,
            not machine learning or an external model.
          </p>
        </div>
        <div className="rounded-card border border-brand-900/10 bg-white/60 p-6">
          <p className="mb-3 text-xs uppercase tracking-widest text-brand-900/50">
            If repeated sessions involve
          </p>
          <ul className="mb-4 space-y-1.5 text-sm text-brand-900">
            <li>· Achievement comparison</li>
            <li>· Peer context</li>
            <li>· A recurring &ldquo;I&apos;m falling behind&rdquo; thought</li>
          </ul>
          <p className="mb-2 text-xs uppercase tracking-widest text-brand-900/50">
            REFLEX may recommend returning to
          </p>
          <p className="font-display text-lg text-brand-900">Expand perspective or Flex</p>
        </div>
      </div>
    </section>
  );
}
