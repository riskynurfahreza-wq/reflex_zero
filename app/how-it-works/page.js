import Link from "next/link";

export const metadata = {
  title: "How REFLEX works",
};

// PATCH 4: four visual zones only — Hero, The Four Stages, Your REFLEX
// Insights, Adaptive Support + Safety. No "Overview", no "Across Sessions"
// title, no fifth stage. Insights are a 3-card grid (not a sequence).

const stages = [
  {
    number: "01",
    name: "Recognize",
    accent: "accent",
    purpose: "Notice what triggered the comparison and what happened next.",
    body: "Identify comparison triggers and map the sequence from trigger to response.",
    features: [
      { name: "Comparison Radar", blurb: "Classify triggers like achievement, appearance, lifestyle, relationships, or social status." },
      { name: "Mood Check-in", blurb: "Notice your emotional state around the comparison experience." },
    ],
    visual: { kind: "chain", items: ["Trigger", "Thought", "Emotion", "Response"] },
  },
  {
    number: "02",
    name: "Expand Perspective",
    accent: "brand",
    purpose: "Step back from comparison-related thoughts and consider what may be missing.",
    body: "Examine a thought instead of automatically accepting it as reality, or replacing it with forced positivity.",
    features: [
      { name: "Thought Laboratory", blurb: "A structured space to examine thoughts and missing context — not to force positive thinking." },
    ],
    visual: { kind: "reframe", before: "I am falling behind.", after: "I am noticing the thought that I am falling behind." },
  },
  {
    number: "03",
    name: "Flex",
    accent: "accent",
    purpose: "Make room for discomfort and choose how you want to respond.",
    body: "Acknowledge the discomfort, then weigh whose standard it is and whether it's realistically attainable.",
    features: [
      { name: "Attainability Analyzer", blurb: "Decide whether to act on a comparison, reconsider it, or disengage — not how to better meet it." },
    ],
    visual: { kind: "flex", steps: ["Whose standard?", "Does it align with my values?", "Is it realistically attainable?"] },
  },
  {
    number: "04",
    name: "Live by Values",
    accent: "brand",
    purpose: "Turn what matters to you into one small, controllable action.",
    body: "Identify a personally meaningful value and translate it into a concrete next step.",
    features: [
      { name: "Value-to-Action Translator", blurb: "Turns an identified value into one concrete, trackable action." },
    ],
    visual: { kind: "action", value: "Growth", action: "Complete one section of my assignment", reflect: "Reflect" },
  },
];

const insights = [
  {
    name: "REFLEX Journey",
    description: "Revisit your saved reflections and actions across your REFLEX experience, instead of treating each session as isolated.",
  },
  {
    name: "Comparison Patterns",
    description: "Notice recurring areas and contexts where comparison appears over time — achievement, appearance, lifestyle, relationships, social status.",
    note: "Not a diagnosis, and not a determination of what causes your comparisons.",
  },
  {
    name: "Resilience Profile",
    description: "Reflect on your development across four non-clinical domains: trigger awareness, perspective-taking, psychological flexibility, and values-based action.",
    note: "A reflection and progress feature — not a clinical assessment or diagnosis.",
  },
];

const accentMap = {
  accent: "bg-accent-100 text-accent-600",
  brand: "bg-brand-600/10 text-brand-600",
};

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 text-brand-900/20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StageVisual({ visual }) {
  if (visual.kind === "chain") {
    return (
      <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-lg bg-sand-100 px-3 py-2.5 text-[11px] font-medium text-brand-900/70">
        {visual.items.map((it, i) => (
          <span key={it} className="flex items-center gap-1.5">
            <span>{it}</span>
            {i < visual.items.length - 1 && <Chevron />}
          </span>
        ))}
      </div>
    );
  }
  if (visual.kind === "reframe") {
    return (
      <div className="mt-3 space-y-1 rounded-lg bg-sand-100 px-3 py-2.5 text-xs">
        <p className="text-brand-900/45">&ldquo;{visual.before}&rdquo;</p>
        <p className="font-medium text-brand-900">&ldquo;{visual.after}&rdquo;</p>
      </div>
    );
  }
  if (visual.kind === "flex") {
    return (
      <div className="mt-3 space-y-1 rounded-lg bg-sand-100 px-3 py-2.5 text-xs text-brand-900/70">
        {visual.steps.map((s, i) => (
          <div key={s} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-brand-900/25">↳</span>}
            <span>{s}</span>
          </div>
        ))}
      </div>
    );
  }
  if (visual.kind === "action") {
    return (
      <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-lg bg-sand-100 px-3 py-2.5 text-[11px] font-medium text-brand-900/70">
        <span className="rounded-full bg-white/70 px-2 py-1 text-brand-900">{visual.value}</span>
        <Chevron />
        <span>{visual.action}</span>
        <Chevron />
        <span>{visual.reflect}</span>
      </div>
    );
  }
  return null;
}

function StageCard({ s }) {
  return (
    <div className="flex h-full flex-col rounded-card border border-brand-900/10 bg-white/60 p-5">
      <span className={`inline-block w-fit rounded-full px-2.5 py-1 text-[11px] font-medium ${accentMap[s.accent]}`}>
        {s.number} — {s.name}
      </span>
      <p className="mt-3 font-display text-base leading-snug text-brand-900">{s.purpose}</p>
      <p className="mt-2 text-xs leading-relaxed text-brand-900/55">{s.body}</p>
      <StageVisual visual={s.visual} />
      <div className="mt-3 space-y-2">
        {s.features.map((f) => (
          <div key={f.name} className="rounded-lg border border-brand-900/10 bg-sand-50 px-3 py-2">
            <p className="text-xs font-medium text-brand-900">{f.name}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-brand-900/50">{f.blurb}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-sand-50 font-body text-ink">
      <header className="sticky top-0 z-30 border-b border-brand-900/10 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 font-display text-sm text-sand-50">
              R
            </span>
            <span className="font-display text-lg tracking-tight text-brand-900">Reflex</span>
          </Link>
          <Link href="/" className="text-sm text-brand-900/60 hover:text-brand-900">
            ← Back to home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-6 pb-10 pt-16 text-center">
        <h1 className="mb-4 font-display text-4xl text-brand-900 md:text-5xl">How REFLEX Works</h1>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-brand-900/70">
          REFLEX guides you through four connected stages to help you notice
          comparison, gain perspective, respond flexibly to discomfort, and
          act on what matters to you.
        </p>
      </section>

      {/* THE FOUR STAGES */}
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <p className="mb-1 text-center text-sm uppercase tracking-[0.2em] text-accent-600">The Four Stages</p>
        <h2 className="mb-8 text-center font-display text-2xl text-brand-900">The core REFLEX process.</h2>

        {/* Desktop: connected horizontal sequence */}
        <div className="hidden items-stretch gap-3 md:flex">
          {stages.map((s, i) => (
            <div key={s.number} className="flex flex-1 items-stretch gap-3">
              <div className="flex-1">
                <StageCard s={s} />
              </div>
              {i < stages.length - 1 && (
                <div className="flex items-center text-brand-900/20">
                  <Chevron />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile: stacked */}
        <div className="space-y-4 md:hidden">
          {stages.map((s) => (
            <StageCard key={s.number} s={s} />
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-lg text-center text-xs leading-relaxed text-brand-900/40">
          Not every session has to follow the full sequence. REFLEX supports
          meaningful reflection based on what&apos;s relevant in the moment.
        </p>
      </section>

      {/* YOUR REFLEX INSIGHTS */}
      <section className="mx-auto max-w-5xl px-6 pb-14">
        <p className="mb-1 text-center text-sm uppercase tracking-[0.2em] text-accent-600">Your REFLEX Insights</p>
        <h2 className="mb-8 text-center font-display text-2xl text-brand-900">
          What you can learn from your experience over time.
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {insights.map((f) => (
            <div key={f.name} className="rounded-card border border-brand-900/10 bg-white/60 p-5">
              <p className="mb-2 font-display text-base text-brand-900">{f.name}</p>
              <p className="mb-2 text-sm leading-relaxed text-brand-900/65">{f.description}</p>
              {f.note && <p className="text-[11px] leading-relaxed text-brand-900/35">{f.note}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ADAPTIVE SUPPORT + SAFETY — visually compact */}
      <section className="mx-auto max-w-3xl px-6 pb-16">
        <p className="mb-1 text-center text-sm uppercase tracking-[0.2em] text-accent-600">Adaptive Support</p>
        <h2 className="mb-6 text-center font-display text-xl text-brand-900">
          REFLEX adjusts to how you use it.
        </h2>

        <div className="rounded-card border border-brand-900/10 bg-white/50 p-5">
          <p className="text-sm leading-relaxed text-brand-900/60">
            Across use, the Adaptive REFLEX Engine connects sessions by
            identifying recurring patterns and informing subsequent
            exercises.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-lg bg-sand-100 px-3 py-2.5 text-[11px] font-medium text-brand-900/70">
            <span>Recurring patterns</span>
            <Chevron />
            <span>More relevant exercises</span>
            <Chevron />
            <span>Next REFLEX experience</span>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-brand-900/10 bg-white/40 p-4">
            <p className="text-xs font-medium text-brand-900/80">Adaptive reminders</p>
            <p className="mt-1 text-[11px] leading-relaxed text-brand-900/50">
              More support early on, fewer reminders once a consistent
              reflection pattern is established — meaningful engagement, not
              maximizing app use.
            </p>
          </div>
          <div className="rounded-lg border border-brand-900/10 bg-white/40 p-4">
            <p className="text-xs font-medium text-brand-900/80">Reflective check-ins</p>
            <p className="mt-1 text-[11px] leading-relaxed text-brand-900/50">
              Timely prompts — including after prolonged passive browsing —
              create a chance to pause and notice comparison in everyday
              digital use.
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-brand-900/10 bg-sand-100/60 p-4">
          <p className="text-xs font-medium text-brand-900/80">When more support is needed</p>
          <p className="mt-1 text-[11px] leading-relaxed text-brand-900/50">
            If persistent or worsening distress shows up across sessions,
            REFLEX can offer additional supportive prompts and pathways
            toward professional mental health services. REFLEX does not
            diagnose or replace professional care.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 pb-20 text-center">
        <Link
          href="/demo"
          className="inline-block rounded-full bg-brand-600 px-8 py-3 text-sm text-sand-50 transition hover:bg-brand-700"
        >
          Try the Demo
        </Link>
      </section>
    </main>
  );
}
