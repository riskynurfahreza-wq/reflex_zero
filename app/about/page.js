import Link from "next/link";

export const metadata = {
  title: "About REFLEX",
};

// This is the MEANING page (Main = Action, How It Works = Process).
// Answers only: what is REFLEX, why it exists, its theoretical
// foundation, and its aim. No stage/feature mechanics here — those
// belong on /how-it-works.

const sequence = [
  { n: "1", label: "Notice" },
  { n: "2", label: "Examine" },
  { n: "3", label: "Create distance" },
  { n: "4", label: "Make room" },
  { n: "5", label: "Redirect" },
];

const goalIsNot = [
  "Eliminate social comparison",
  "Eliminate digital exposure",
  "Tell you what your values should be",
  "Simply reduce social media use",
];

const domains = [
  { label: "Achievement", tone: "brand" },
  { label: "Appearance", tone: "sky" },
  { label: "Lifestyle", tone: "clay" },
  { label: "Relationships", tone: "accent" },
  { label: "Belonging", tone: "brand" },
  { label: "Social approval / status", tone: "sky" },
];

const domainTone = {
  brand: "bg-brand-100 text-brand-700",
  sky: "bg-sky-100 text-sky-600",
  clay: "bg-clay-100 text-clay-600",
  accent: "bg-accent-100 text-accent-600",
};

const is = [
  "A psychological skills trainer",
  "A self-guided reflective experience",
  "A digital well-being intervention",
  "A structured approach for navigating recurring digital comparison",
  "A system designed for repeated practice and reflection",
];

const isNot = [
  "A diagnostic tool",
  "A system for diagnosing mental health conditions",
  "A replacement for professional mental health care",
  "A tool that tells you what your values should be",
  "A system designed to eliminate social comparison",
];

function SectionLabel({ n, children, tone = "text-accent-600" }) {
  return (
    <div className="mb-5 flex items-baseline gap-3">
      <span className={`font-display text-2xl ${tone} transition-transform duration-300 group-hover:-translate-y-0.5`}>
        {n}
      </span>
      <span className="text-sm font-medium uppercase tracking-[0.2em] text-brand-900/50">{children}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-sand-50 font-body text-ink">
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

      {/* HERO — large open composition */}
      <section className="relative mx-auto max-w-5xl px-6 pb-20 pt-20">
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-brand-900/40">About REFLEX</p>
          <h1 className="mb-6 font-display text-6xl tracking-tight text-brand-900 md:text-7xl">REFLEX</h1>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-brand-900/70">
            REFLEX is a psychological skills trainer designed to help people
            navigate recurring digital social comparison with greater
            awareness, perspective, flexibility, and values-directed action.
          </p>
        </div>

        {/* four-color motif: movement from comparison toward adaptive response */}
        <div className="relative z-10 mx-auto mt-14 flex h-24 max-w-md items-end gap-2 md:h-28">
          <div className="h-[55%] flex-1 rounded-t-2xl bg-gradient-to-t from-brand-600/70 to-brand-200 transition-all duration-500 hover:h-[70%]" />
          <div className="h-[70%] flex-1 rounded-t-2xl bg-gradient-to-t from-sky-600/70 to-sky-100 transition-all duration-500 hover:h-[85%]" />
          <div className="h-[85%] flex-1 rounded-t-2xl bg-gradient-to-t from-clay-600/70 to-clay-100 transition-all duration-500 hover:h-[100%]" />
          <div className="h-full flex-1 rounded-t-2xl bg-gradient-to-t from-accent-600/70 to-accent-100 transition-all duration-500" />
        </div>
        <p className="relative z-10 mx-auto mt-3 max-w-md text-center text-[11px] uppercase tracking-widest text-brand-900/30">
          Comparison → Awareness → Flexibility → Direction
        </p>
      </section>

      {/* 01 — WHAT IS REFLEX (purple, large card + conceptual sequence) */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="group rounded-[28px] border border-brand-600/15 bg-gradient-to-br from-brand-100 via-brand-100/60 to-sand-50 p-8 transition-shadow duration-300 hover:shadow-lg hover:shadow-brand-600/5 md:p-12">
          <SectionLabel n="01" tone="text-brand-600">What is REFLEX?</SectionLabel>
          <h2 className="mb-5 max-w-2xl font-display text-3xl leading-tight text-brand-900 md:text-4xl">
            Comparison isn&apos;t something you need to eliminate.
          </h2>
          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-brand-900/70 md:text-base">
            REFLEX is built on the idea that social comparison isn&apos;t
            simply something to avoid. Instead, it helps you develop the
            ability to notice comparison, examine how it shapes your
            thoughts and emotions, create psychological distance, make room
            for discomfort, and redirect your attention toward personally
            meaningful action.
          </p>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-4 md:flex-nowrap">
            {sequence.map((s, i) => (
              <div key={s.label} className="flex flex-1 items-center gap-2">
                <div className="flex flex-1 flex-col items-center gap-2 rounded-2xl bg-white/70 px-3 py-4 text-center transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-medium text-sand-50">
                    {s.n}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-brand-900">{s.label}</span>
                </div>
                {i < sequence.length - 1 && (
                  <span className="hidden text-brand-900/20 md:inline">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — WHY REFLEX (blue, split layout) */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-8 md:grid-cols-5 md:items-center">
          <div className="md:col-span-3">
            <SectionLabel n="02" tone="text-sky-600">Why REFLEX?</SectionLabel>
            <h2 className="mb-4 font-display text-3xl leading-tight text-brand-900">
              Digital environments make comparison recurring.
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-brand-900/70">
              Digital spaces repeatedly expose people to curated
              achievements, appearance, lifestyles, relationships, social
              status, and visible social feedback.
            </p>
            <p className="text-sm leading-relaxed text-brand-900/70">
              Through repeated exposure, passive browsing, algorithmic
              amplification, and visible social metrics, comparison can
              keep resurfacing.
            </p>
          </div>

          {/* abstract digital-context motif */}
          <div className="relative h-48 md:col-span-2 md:h-56">
            <div className="absolute left-1/2 top-1/2 h-40 w-32 -translate-x-1/2 -translate-y-1/2 rotate-3 rounded-3xl border border-sky-400/20 bg-white/70 shadow-sm transition-transform duration-500 hover:rotate-0 md:h-48 md:w-36" />
            <div className="absolute left-[38%] top-[45%] h-32 w-28 -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-3xl bg-sky-100 shadow-sm transition-transform duration-500 hover:-rotate-2 md:h-40 md:w-32" />
            <span className="absolute right-[18%] top-[20%] flex h-7 w-7 items-center justify-center rounded-full bg-clay-400 text-[10px] font-medium text-white shadow-sm">
              3
            </span>
            <span className="absolute bottom-[22%] left-[20%] h-3 w-3 rounded-full bg-accent-400" />
            <span className="absolute bottom-[30%] right-[24%] h-2 w-2 rounded-full bg-brand-600/60" />
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-sky-600 px-6 py-8 text-center transition-transform duration-300 hover:-translate-y-0.5 md:px-10">
          <p className="mx-auto max-w-lg font-display text-xl leading-snug text-white md:text-2xl">
            The challenge isn&apos;t comparison itself.
            <br />
            It&apos;s what happens when it keeps happening.
          </p>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-brand-900/60">
          REFLEX therefore focuses on building resilience that can work
          during recurring exposure — not only recovering after it.
        </p>
      </section>

      {/* 03 — THEORETICAL FOUNDATION (purple + terracotta) */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <SectionLabel n="03" tone="text-clay-600">Theoretical foundation</SectionLabel>
        <h2 className="mb-8 max-w-2xl font-display text-3xl leading-tight text-brand-900">
          Two complementary psychological mechanisms.
        </h2>

        <div className="relative grid gap-6 sm:grid-cols-2">
          <div className="rounded-[24px] border border-brand-600/15 bg-brand-100 p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7">
            <p className="mb-3 font-display text-xl text-brand-900">Metacognition</p>
            <p className="mb-5 text-sm leading-relaxed text-brand-900/70">
              Noticing and examining your thoughts rather than automatically
              treating them as facts.
            </p>
            <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
              Notice → Observe → Examine
            </p>
          </div>

          <span className="absolute left-1/2 top-1/2 z-10 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-900/10 bg-sand-50 font-display text-base text-brand-900/50 sm:flex">
            +
          </span>

          <div className="rounded-[24px] border border-clay-400/25 bg-clay-100 p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7">
            <p className="mb-3 font-display text-xl text-brand-900">Psychological flexibility</p>
            <p className="mb-5 text-sm leading-relaxed text-brand-900/70">
              Making room for internal discomfort while choosing responses
              aligned with what personally matters to you.
            </p>
            <p className="text-xs font-medium uppercase tracking-wide text-clay-600">
              Allow → Choose → Act
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-md text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-900/40">
            Metacognition + Psychological flexibility
          </p>
          <p className="my-2 text-brand-900/20">↓</p>
          <p className="mb-2 font-display text-lg text-brand-900">Adaptive response</p>
          <p className="text-brand-900/20">↓</p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-brand-900/50">
            Recognition → Regulation → Values-directed response
          </p>
        </div>
      </section>

      {/* 04 — AIM (gold) */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="rounded-[28px] bg-gradient-to-br from-accent-100 via-accent-100/70 to-sand-50 p-8 md:p-12">
          <SectionLabel n="04" tone="text-accent-600">Aim</SectionLabel>
          <h2 className="mb-5 max-w-2xl font-display text-3xl leading-tight text-brand-900 md:text-4xl">
            Not to escape the mirror.
            <br />
            To change how you respond to it.
          </h2>
          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-brand-900/70 md:text-base">
            REFLEX aims to strengthen psychological resilience by helping
            users recognize comparison, regulate the discomfort it evokes,
            and redirect attention toward personally meaningful action.
          </p>

          <div className="mb-8 rounded-2xl border border-brand-900/10 bg-white/60 p-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-brand-900/40">
              The goal is not to
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {goalIsNot.map((g) => (
                <li key={g} className="flex items-start gap-2 text-sm text-brand-900/60">
                  <span className="mt-0.5 text-brand-900/30">×</span>
                  {g}
                </li>
              ))}
            </ul>
          </div>

          <p className="max-w-xl font-display text-xl leading-snug text-brand-900">
            The goal is to help you remain psychologically adaptive when
            comparison occurs.
          </p>
        </div>
      </section>

      {/* Social / relational context — compact domain tags */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <p className="mx-auto mb-5 max-w-2xl text-center text-sm leading-relaxed text-brand-900/60">
          Comparison in REFLEX can involve socially meaningful domains — not
          just individual accomplishment.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {domains.map((d) => (
            <span
              key={d.label}
              className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wide transition-transform duration-200 hover:-translate-y-0.5 ${domainTone[d.tone]}`}
            >
              {d.label}
            </span>
          ))}
        </div>
      </section>

      {/* REFLEX is / is not — compact boundary section */}
      <section className="mx-auto max-w-4xl px-6 pb-16">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-600/20 bg-brand-100 p-6 transition-transform duration-300 hover:-translate-y-0.5">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-brand-700">REFLEX is</p>
            <ul className="space-y-2 text-sm text-brand-900">
              {is.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-0.5 text-brand-600">✓</span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-brand-900/10 bg-white/60 p-6 transition-transform duration-300 hover:-translate-y-0.5">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-brand-900/40">REFLEX is not</p>
            <ul className="space-y-2 text-sm text-brand-900/60">
              {isNot.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-0.5 text-brand-900/25">✗</span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA — single action, strong centered closing */}
      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <p className="mb-5 text-sm leading-relaxed text-brand-900/60">
          That&apos;s the foundation. Here&apos;s how it actually works.
        </p>
        <Link
          href="/how-it-works"
          className="inline-block rounded-full bg-brand-600 px-8 py-3 text-sm text-sand-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          See how REFLEX works
        </Link>
      </section>
    </main>
  );
}
