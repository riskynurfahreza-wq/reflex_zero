"use client";

import { useState } from "react";
import { TRIGGERS, EMOTIONS, RESPONSES, resolveLabel } from "@/lib/reflexStore";
import OtherInput from "@/components/app/OtherInput";

const OTHER_PROMPTS = {
  trigger: { prompt: "Tell us what triggered it.", placeholder: "What did you see or notice?" },
  emotion: { prompt: "Describe the feeling.", placeholder: "What did it feel like?" },
  response: { prompt: "What did you do?", placeholder: "Describe what happened next." },
};

export default function Recognize({ onSubmit, onCancel }) {
  const [step, setStep] = useState(0); // 0 trigger, 1 thought, 2 emotion, 3 response, 4 distress
  const [showPerspective, setShowPerspective] = useState(false);
  const [otherField, setOtherField] = useState(null); // 'trigger' | 'emotion' | 'response' | null

  const [trigger, setTrigger] = useState(null);
  const [thought, setThought] = useState("");
  const [emotion, setEmotion] = useState(null);
  const [response, setResponse] = useState(null);
  const [distress, setDistress] = useState(null);

  function commitTrigger(value) {
    setTrigger(value);
    setOtherField(null);
    setShowPerspective(true);
  }
  function commitEmotion(value) {
    setEmotion(value);
    setOtherField(null);
    setStep(3);
  }
  function commitResponse(value) {
    setResponse(value);
    setOtherField(null);
    setStep(4);
  }

  const chainLabel = (list, value) => (value ? resolveLabel(list, value) : null);

  if (showPerspective) {
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
          Comparison radar
        </p>
        <div className="mb-4 rounded-xl bg-brand-100 p-4">
          <p className="mb-2 font-display text-base text-brand-900">Take a wider view</p>
          <p className="mb-3 text-sm text-brand-900/70">
            What you&apos;re seeing is one selected part of someone&apos;s life, not the
            complete context behind it.
          </p>
          <ul className="space-y-1 text-xs text-brand-900/50">
            <li>· Different circumstances may not be visible.</li>
            <li>· Different timelines may not be visible.</li>
            <li>· Unseen difficulties may not be visible.</li>
            <li>· Digital content is selectively presented.</li>
          </ul>
        </div>
        <button
          onClick={() => {
            setShowPerspective(false);
            setStep(1);
          }}
          className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 transition hover:bg-brand-700"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
        Comparison radar
      </p>
      <div className="mb-3 flex flex-wrap items-center gap-1 text-[11px] text-brand-900/40">
        <span className={trigger ? "text-accent-600" : ""}>
          {trigger ? chainLabel(TRIGGERS, trigger) : "Trigger"}
        </span>
        <span>→</span>
        <span className={thought ? "text-brand-600" : ""}>{thought ? "Thought logged" : "Thought"}</span>
        <span>→</span>
        <span className={emotion ? "text-brand-700" : ""}>
          {emotion ? chainLabel(EMOTIONS, emotion) : "Emotion"}
        </span>
        <span>→</span>
        <span className={response ? "text-accent-600" : ""}>
          {response ? chainLabel(RESPONSES, response) : "Response"}
        </span>
      </div>

      {step === 0 && (
        <div>
          <p className="mb-3 text-sm text-brand-900/60">What happened?</p>
          {otherField === "trigger" ? (
            <OtherInput
              {...OTHER_PROMPTS.trigger}
              onSubmit={commitTrigger}
              onCancel={() => setOtherField(null)}
            />
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {TRIGGERS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => (t.id === "other" ? setOtherField("trigger") : commitTrigger(t.id))}
                  className="rounded-xl border border-brand-900/15 px-3 py-2.5 text-left text-xs text-brand-900/70 transition hover:border-brand-600"
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 1 && (
        <div>
          <p className="mb-3 text-sm text-brand-900/60">What did your mind say?</p>
          <textarea
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder='e.g. "I&apos;m falling behind."'
            rows={3}
            className="mb-3 w-full rounded-xl border border-brand-900/15 bg-white/70 p-3 text-sm text-brand-900 outline-none focus:border-brand-600"
          />
          <button
            disabled={!thought.trim()}
            onClick={() => setStep(2)}
            className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 transition hover:bg-brand-700 disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="mb-3 text-sm text-brand-900/60">What did you feel?</p>
          {otherField === "emotion" ? (
            <OtherInput
              {...OTHER_PROMPTS.emotion}
              onSubmit={commitEmotion}
              onCancel={() => setOtherField(null)}
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {EMOTIONS.map((em) => (
                <button
                  key={em.id}
                  onClick={() => (em.id === "other" ? setOtherField("emotion") : commitEmotion(em.id))}
                  className="rounded-full border border-brand-900/15 px-3 py-1.5 text-xs text-brand-900/70 transition hover:border-brand-600"
                >
                  {em.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div>
          <p className="mb-3 text-sm text-brand-900/60">What did you do next?</p>
          {otherField === "response" ? (
            <OtherInput
              {...OTHER_PROMPTS.response}
              onSubmit={commitResponse}
              onCancel={() => setOtherField(null)}
            />
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {RESPONSES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => (r.id === "other" ? setOtherField("response") : commitResponse(r.id))}
                  className="rounded-xl border border-brand-900/15 px-3 py-2.5 text-left text-xs text-brand-900/70 transition hover:border-brand-600"
                >
                  {r.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 4 && (
        <div>
          <p className="mb-1 text-sm text-brand-900/60">
            How intense did this feeling get? <span className="text-brand-900/40">(optional)</span>
          </p>
          <div className="mb-3 flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setDistress(n)}
                className={`flex-1 rounded-lg border py-2 text-sm transition ${
                  distress === n
                    ? "border-brand-600 bg-brand-600/10 text-brand-700"
                    : "border-brand-900/15 text-brand-900/60"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            onClick={() => onSubmit({ trigger, thought, emotion, response, distress })}
            className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 transition hover:bg-brand-700"
          >
            Save this episode
          </button>
        </div>
      )}

      <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
        Cancel
      </button>
    </div>
  );
}
