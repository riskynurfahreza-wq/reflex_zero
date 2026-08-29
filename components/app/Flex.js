"use client";

import { useState } from "react";

const OUTCOMES = {
  attainable: {
    title: "Potentially attainable",
    body: "There may be a meaningful action you can take from here.",
  },
  different_context: {
    title: "Different context",
    body: "The comparison may leave out important differences in circumstances, timelines, or priorities.",
  },
  curated_ideal: {
    title: "Curated ideal",
    body: "This standard may be based on selectively presented information. It doesn't need to be the standard you follow.",
  },
};

const WHOSE_STANDARD = [
  { id: "own", label: "My own standard" },
  { id: "people_around", label: "People around me" },
  { id: "online", label: "What I see online" },
  { id: "mixed", label: "A mix, I'm not sure" },
];

const REFLECTS_VALUE = [
  { id: "yes", label: "Yes" },
  { id: "partly", label: "Partly" },
  { id: "not_really", label: "Not really" },
  { id: "unsure", label: "I'm not sure" },
];

const DESERVES_TO_GUIDE = [
  { id: "yes", label: "Yes, it reflects something I genuinely value" },
  { id: "not_necessarily", label: "Not necessarily" },
  { id: "unsure", label: "I'm not sure" },
];

export default function Flex({ onResolve, onCancel }) {
  const [phase, setPhase] = useState("acceptance"); // acceptance | social | attainability | result
  const [socialStep, setSocialStep] = useState(0);
  const [whoseStandard, setWhoseStandard] = useState(null);
  const [reflectsValue, setReflectsValue] = useState(null);
  const [deservesToGuide, setDeservesToGuide] = useState(null);

  const [target, setTarget] = useState("");
  const [choice, setChoice] = useState(null);

  if (phase === "acceptance") {
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">Flex</p>
        <div className="mb-4 rounded-xl bg-brand-100 p-4">
          <p className="mb-2 font-display text-base text-brand-900">Make room for the feeling</p>
          <p className="mb-2 text-sm text-brand-900/70">
            You don&apos;t need to get rid of this feeling before deciding what to do next.
          </p>
          <p className="text-sm text-brand-900/70">
            Can you allow this feeling to be here for a moment without immediately acting on it?
          </p>
        </div>
        <button
          onClick={() => setPhase("social")}
          className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 transition hover:bg-brand-700"
        >
          Make room
        </button>
        <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
          Cancel
        </button>
      </div>
    );
  }

  if (phase === "social") {
    const socialSteps = [
      {
        question: "Whose standard is this?",
        options: WHOSE_STANDARD,
        onPick: (id) => {
          setWhoseStandard(id);
          setSocialStep(1);
        },
      },
      {
        question: "Does this standard reflect what I personally value?",
        options: REFLECTS_VALUE,
        onPick: (id) => {
          setReflectsValue(id);
          setSocialStep(2);
        },
      },
      {
        question: "Does this comparison deserve to guide my next action?",
        options: DESERVES_TO_GUIDE,
        onPick: (id) => {
          setDeservesToGuide(id);
          setPhase("attainability");
        },
      },
    ];
    const current = socialSteps[socialStep];
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
          Social context reappraisal
        </p>
        <p className="mb-3 text-xs text-brand-900/40">Step {socialStep + 1} of 3 · no right answer</p>
        <p className="mb-3 text-sm text-brand-900/70">{current.question}</p>
        <div className="space-y-2">
          {current.options.map((o) => (
            <button
              key={o.id}
              onClick={() => current.onPick(o.id)}
              className="w-full rounded-xl border border-brand-900/15 px-4 py-2.5 text-left text-sm text-brand-900/80 transition hover:border-brand-600"
            >
              {o.label}
            </button>
          ))}
        </div>
        <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
          Cancel
        </button>
      </div>
    );
  }

  if (phase === "attainability") {
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
          Attainability analyzer
        </p>
        <p className="mb-2 mt-2 text-sm text-brand-900/60">What exactly are you comparing?</p>
        <textarea
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="e.g. career progress compared to a friend's"
          rows={2}
          className="mb-4 w-full rounded-xl border border-brand-900/15 bg-white/70 p-3 text-sm text-brand-900 outline-none focus:border-brand-600"
        />
        <p className="mb-2 text-sm text-brand-900/60">Is this a realistic standard to reach?</p>
        <div className="space-y-2">
          {Object.entries(OUTCOMES).map(([id, o]) => (
            <button
              key={id}
              onClick={() => {
                setChoice(id);
                setPhase("result");
              }}
              className="w-full rounded-xl border border-brand-900/15 px-4 py-3 text-left text-sm text-brand-900/80 transition hover:border-brand-600"
            >
              {o.title}
            </button>
          ))}
        </div>
        <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
          Cancel
        </button>
      </div>
    );
  }

  // phase === "result"
  const outcome = OUTCOMES[choice];
  const cta = choice === "different_context" ? "Return to expand perspective" : "Continue to Live by values";
  return (
    <div>
      <div className="mb-4 rounded-xl bg-sand-100 p-4">
        <p className="mb-1 text-xs font-medium text-brand-700">{outcome.title}</p>
        <p className="text-sm text-brand-900/70">{outcome.body}</p>
      </div>
      <button
        onClick={() =>
          onResolve({
            attainability: choice,
            attainabilityTarget: target,
            socialContext: { whoseStandard, reflectsValue, deservesToGuide },
            acceptanceConfirmed: true,
          })
        }
        className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 transition hover:bg-brand-700"
      >
        {cta}
      </button>
    </div>
  );
}
