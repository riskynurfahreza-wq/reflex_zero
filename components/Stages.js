const stages = [
  {
    number: "01",
    name: "Recognize",
    tagline: "Notice the trigger",
    headline: "Notice the comparison before it takes over.",
    body: "REFLEX helps you identify what triggered the comparison and map what happened next: the thought, emotion, and response. Recurring sessions help you notice repeated trigger and response patterns over time.",
    accent: "accent",
    example: {
      kind: "chain",
      items: [
        { label: "Trigger", value: "I saw someone else's achievement." },
        { label: "Thought", value: "I'm falling behind." },
        { label: "Emotion", value: "Insecurity" },
        { label: "Response", value: "Keep scrolling." },
      ],
    },
  },
  {
    number: "02",
    name: "Expand perspective",
    tagline: "Examine the thought",
    headline: "Step back from the thought.",
    body: "Instead of replacing difficult thoughts with artificially positive ones, REFLEX helps you notice the thought as a thought and consider what the comparison may be leaving out.",
    accent: "brand",
    example: {
      kind: "reframe",
      before: "I am falling behind.",
      after: "I am noticing the thought that I am falling behind.",
      missing: ["Different circumstances", "Unseen difficulties", "Curated digital content", "Information you cannot see"],
    },
  },
  {
    number: "03",
    name: "Flex",
    tagline: "Make room for the feeling",
    headline: "Make room for discomfort. Then decide what it means.",
    body: "REFLEX helps you acknowledge comparison-related discomfort without immediately suppressing or avoiding it, then evaluate whether the comparison is realistic, relevant, and worth following.",
    accent: "accent",
    example: {
      kind: "flex",
      questions: ["Whose standard is this?", "Does it reflect what matters to me?", "Is it realistically attainable?"],
      outcomes: [
        { label: "Use it", note: "if relevant and attainable" },
        { label: "Reframe it", note: "if it lacks context or is unrealistic" },
        { label: "Let it go", note: "if it doesn't reflect your values" },
      ],
    },
  },
  {
    number: "04",
    name: "Live by values",
    tagline: "Act on your values",
    headline: "Shift your attention from what others have to what matters to you.",
    body: "Once you gain distance from the comparison, REFLEX helps you identify a personally meaningful value and turn it into one small, controllable action.",
    accent: "brand",
    example: {
      kind: "action",
      comparison: "Everyone is progressing faster than me.",
      value: "Growth",
      action: "Complete one section of my assignment.",
      followUp: "What happened after you tried it?",
    },
  },
];

const accentMap = {
  accent: "bg-accent-100 text-accent-600",
  brand: "bg-brand-600/10 text-brand-600",
};

function StageExample({ example }) {
  if (example.kind === "chain") {
    return (
      <div className="mt-4 space-y-2 rounded-lg bg-sand-100 p-3">
        {example.items.map((it, i) => (
          <div key={it.label} className="flex items-start gap-2 text-xs">
            <span className="w-16 shrink-0 text-brand-900/40">{it.label}</span>
            <span className="text-brand-900/80">
              &ldquo;{it.value}&rdquo;
              {i < example.items.length - 1 && <span className="ml-2 text-brand-900/20">↓</span>}
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (example.kind === "reframe") {
    return (
      <div className="mt-4 rounded-lg bg-sand-100 p-3">
        <p className="text-xs text-brand-900/60">&ldquo;{example.before}&rdquo;</p>
        <p className="my-1 text-center text-brand-900/20">↓</p>
        <p className="mb-3 text-xs font-medium text-brand-900">&ldquo;{example.after}&rdquo;</p>
        <p className="mb-1 text-[10px] uppercase tracking-wide text-brand-900/40">What might be missing?</p>
        <ul className="space-y-0.5 text-xs text-brand-900/60">
          {example.missing.map((m) => (
            <li key={m}>· {m}</li>
          ))}
        </ul>
      </div>
    );
  }
  if (example.kind === "flex") {
    return (
      <div className="mt-4 rounded-lg bg-sand-100 p-3">
        <ul className="mb-3 space-y-1 text-xs text-brand-900/70">
          {example.questions.map((q) => (
            <li key={q}>· {q}</li>
          ))}
        </ul>
        <div className="grid grid-cols-3 gap-1.5">
          {example.outcomes.map((o) => (
            <div key={o.label} className="rounded-md bg-white/70 p-1.5 text-center">
              <p className="text-[11px] font-medium text-brand-900">{o.label}</p>
              <p className="text-[9px] leading-tight text-brand-900/40">{o.note}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (example.kind === "action") {
    return (
      <div className="mt-4 rounded-lg bg-sand-100 p-3 text-xs">
        <p className="mb-2 text-brand-900/50">&ldquo;{example.comparison}&rdquo;</p>
        <div className="space-y-1.5">
          <p><span className="text-brand-900/40">Value → </span><span className="text-brand-900">{example.value}</span></p>
          <p><span className="text-brand-900/40">Action → </span><span className="text-brand-900">{example.action}</span></p>
          <p><span className="text-brand-900/40">Follow-up → </span><span className="text-brand-900">{example.followUp}</span></p>
        </div>
      </div>
    );
  }
  return null;
}

export default function Stages() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 max-w-xl">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent-600">
          Four sequential stages
        </p>
        <h2 className="font-display text-3xl text-brand-900">
          Each mechanism is matched to its trigger, not a generic exercise.
        </h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {stages.map((s) => (
          <div
            key={s.number}
            className="rounded-card border border-brand-900/10 bg-white/60 p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${accentMap[s.accent]}`}
              >
                {s.tagline}
              </span>
              <span className="font-display text-sm text-brand-900/30">
                {s.number}
              </span>
            </div>
            <h3 className="font-display text-xl text-brand-900">{s.name}</h3>
            <p className="mt-2 text-sm font-medium text-brand-900/90">{s.headline}</p>
            <p className="mt-2 text-sm leading-relaxed text-brand-900/70">
              {s.body}
            </p>
            <StageExample example={s.example} />
          </div>
        ))}
      </div>
    </section>
  );
}
