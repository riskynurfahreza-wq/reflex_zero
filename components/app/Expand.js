"use client";

import { useState } from "react";
import OtherInput from "@/components/app/OtherInput";

const THOUGHT_TYPES = ["Comparison", "Self-judgment", "Prediction", "Fear", "Other"];
const MISSING_INFO = [
  "Different circumstances",
  "A different timeline",
  "Unseen difficulties",
  "Curated content",
  "Other context",
];

export default function Expand({ initialThought, continueLabel, onComplete, onCancel }) {
  const [step, setStep] = useState(0);
  const [thought, setThought] = useState(initialThought || "");
  const [type, setType] = useState(null);
  const [showTypeOther, setShowTypeOther] = useState(false);
  const [defused, setDefused] = useState("");
  const [missing, setMissing] = useState([]);
  const [showContextOther, setShowContextOther] = useState(false);
  const [contextOtherText, setContextOtherText] = useState(null);
  const [reflection, setReflection] = useState("");

  const toggleMissing = (item) => {
    setMissing((prev) =>
      prev.includes(item) ? prev.filter((m) => m !== item) : [...prev, item]
    );
  };

  function suggestedDefusedFor(t) {
    return t ? `I'm noticing the thought that "${t.replace(/["]/g, "")}"` : "";
  }

  function pickType(t) {
    if (t === "Other") {
      setShowTypeOther(true);
      return;
    }
    setType(t);
    setShowTypeOther(false);
    setDefused(suggestedDefusedFor(thought));
    setStep(2);
  }

  function submitTypeOther(customText) {
    setType(customText);
    setShowTypeOther(false);
    setDefused(suggestedDefusedFor(thought));
    setStep(2);
  }

  function toggleContextOther() {
    if (contextOtherText !== null) {
      // was already filled in: unchecking removes it entirely
      setMissing((prev) => prev.filter((m) => m !== contextOtherText));
      setContextOtherText(null);
      setShowContextOther(false);
    } else if (showContextOther) {
      setShowContextOther(false);
    } else {
      setShowContextOther(true);
    }
  }

  function submitContextOther(customText) {
    setMissing((prev) => (prev.includes(customText) ? prev : [...prev, customText]));
    setContextOtherText(customText);
    setShowContextOther(false);
  }

  return (
    <div>
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
        Thought laboratory
      </p>
      <p className="mb-3 text-xs text-brand-900/40">Step {step + 1} of 5</p>

      {step === 0 && (
        <div>
          <p className="mb-2 text-sm text-brand-900/60">
            Here&apos;s the thought you recorded. Take another look at it.
          </p>
          <textarea
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            rows={3}
            className="mb-3 w-full rounded-xl border border-brand-900/15 bg-white/70 p-3 text-sm outline-none focus:border-brand-600"
          />
          <button
            disabled={!thought.trim()}
            onClick={() => setStep(1)}
            className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      )}

      {step === 1 && (
        <div>
          <p className="mb-2 text-sm text-brand-900/60">What kind of thought is this?</p>
          <div className="mb-3 flex flex-wrap gap-2">
            {THOUGHT_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => pickType(t)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  type === t || (t === "Other" && showTypeOther)
                    ? "border-brand-600 bg-brand-100 text-brand-600"
                    : "border-brand-900/15 text-brand-900/70"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          {showTypeOther && (
            <OtherInput
              prompt="What kind of thought is this?"
              placeholder="Describe the kind of thought"
              onSubmit={submitTypeOther}
              onCancel={() => setShowTypeOther(false)}
            />
          )}
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="mb-2 text-sm text-brand-900/60">
            Create some distance from this thought.
          </p>
          <div className="mb-2 rounded-xl bg-brand-100 p-3 text-sm text-brand-600">
            Original: &ldquo;{thought}&rdquo;
          </div>
          <textarea
            value={defused}
            onChange={(e) => setDefused(e.target.value)}
            rows={2}
            className="mb-3 w-full rounded-xl border border-brand-900/15 bg-white/70 p-3 text-sm outline-none focus:border-brand-600"
          />
          <p className="mb-3 text-xs text-brand-900/40">
            REFLEX does not ask you to replace this thought with a positive
            one. It helps you notice the thought without automatically
            treating it as a fact.
          </p>
          <button
            onClick={() => setStep(3)}
            className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50"
          >
            Continue
          </button>
        </div>
      )}

      {step === 3 && (
        <div>
          <p className="mb-2 text-sm text-brand-900/60">
            What might this thought be leaving out?
          </p>
          <div className="mb-3 space-y-2">
            {MISSING_INFO.map((m) => {
              const isOtherRow = m === "Other context";
              const checked = isOtherRow
                ? showContextOther || contextOtherText !== null
                : missing.includes(m);
              return (
                <label key={m} className="flex items-center gap-2 text-sm text-brand-900/80">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => (isOtherRow ? toggleContextOther() : toggleMissing(m))}
                    className="accent-brand-600"
                  />
                  {m}
                </label>
              );
            })}
          </div>
          {showContextOther && (
            <div className="mb-3">
              <OtherInput
                prompt="What context or situation was involved?"
                placeholder="What context or situation was involved?"
                onSubmit={submitContextOther}
                onCancel={() => setShowContextOther(false)}
              />
            </div>
          )}
          <button
            onClick={() => setStep(4)}
            className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50"
          >
            Continue
          </button>
        </div>
      )}

      {step === 4 && (
        <div>
          <p className="mb-2 text-sm text-brand-900/60">What do you notice now?</p>
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            rows={3}
            placeholder="Write a short reflection"
            className="mb-3 w-full rounded-xl border border-brand-900/15 bg-white/70 p-3 text-sm outline-none focus:border-brand-600"
          />
          <button
            disabled={!reflection.trim()}
            onClick={() =>
              onComplete({ thoughtType: type, defusedText: defused, missingInfo: missing, reflection })
            }
            className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 disabled:opacity-40"
          >
            {continueLabel || "Continue to Flex"}
          </button>
        </div>
      )}

      <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
        Cancel
      </button>
    </div>
  );
}
