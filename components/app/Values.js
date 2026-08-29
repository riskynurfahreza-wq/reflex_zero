"use client";

import { useState } from "react";
import { VALUES } from "@/lib/reflexStore";
import OtherInput from "@/components/app/OtherInput";

// Single state machine instead of separate value/showOther booleans — this
// removes any possibility of both screens (chips and custom input, or
// custom input and the action field) being ambiguous about which one
// should be visible.
//   "pick"      -> choosing a value (preset chips or Other)
//   "other"     -> typing a custom value
//   "action"    -> value is set, typing the small action
//   "committed" -> action saved, choosing its status
export function ValuesFlow({ initialValue, initialAction, onComplete, onCancel }) {
  const [screen, setScreen] = useState(initialValue ? "action" : "pick");
  const [value, setValue] = useState(initialValue || null);
  const [action, setAction] = useState(initialAction || "");
  const [pendingProgress, setPendingProgress] = useState(50);
  const [showProgressInput, setShowProgressInput] = useState(false);

  function pickValue(id) {
    if (id === "other") {
      setScreen("other");
      return;
    }
    setValue(id);
    setScreen("action");
  }

  function submitOtherValue(text) {
    setValue(text);
    setScreen("action");
  }

  function chooseStatus(status) {
    if (status === "in_progress") {
      setShowProgressInput(true);
      return;
    }
    setShowProgressInput(false);
    onComplete({ value, action, actionStatus: status });
  }

  if (screen === "pick") {
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
          Value-to-action translator
        </p>
        <p className="mb-2 mt-2 text-sm text-brand-900/60">What matters to you right now?</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {VALUES.map((v) => (
            <button
              key={v.id}
              onClick={() => pickValue(v.id)}
              className={`rounded-full px-3 py-1.5 text-xs transition ${
                value === v.id ? "bg-brand-600 text-sand-50" : "bg-white/70 text-brand-900/60"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
          Cancel
        </button>
      </div>
    );
  }

  if (screen === "other") {
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
          Value-to-action translator
        </p>
        <p className="mb-2 mt-2 text-sm text-brand-900/60">What matters to you right now?</p>
        <OtherInput
          prompt="What's the value that matters to you?"
          placeholder="Name your own value"
          onSubmit={submitOtherValue}
          onCancel={() => setScreen("pick")}
        />
        <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
          Cancel
        </button>
      </div>
    );
  }

  if (screen === "action") {
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
          Value-to-action translator
        </p>
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-brand-600 px-3 py-1.5 text-xs text-sand-50">
            {VALUES.find((v) => v.id === value)?.label || value}
          </span>
          <button onClick={() => setScreen("pick")} className="text-xs text-brand-600 underline">
            Change
          </button>
        </div>
        <p className="mb-2 text-sm text-brand-900/60">
          What&apos;s one small action within your control that expresses this value?
        </p>
        <textarea
          value={action}
          onChange={(e) => setAction(e.target.value)}
          rows={2}
          placeholder="e.g. study for 30 minutes"
          autoFocus
          className="mb-3 w-full rounded-xl border border-brand-900/15 bg-white/70 p-3 text-sm outline-none focus:border-brand-600"
        />
        <button
          disabled={!action.trim()}
          onClick={() => setScreen("committed")}
          className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50 disabled:opacity-40"
        >
          Commit to this action
        </button>
        <button onClick={onCancel} className="mt-3 w-full text-center text-xs text-brand-900/40">
          Cancel
        </button>
      </div>
    );
  }

  // screen === "committed"
  return (
    <div>
      <div className="mb-4 rounded-xl bg-brand-100 p-4">
        <p className="mb-1 text-xs font-medium text-brand-700">Your commitment</p>
        <p className="text-sm text-brand-900">{action}</p>
      </div>
      <p className="mb-2 text-sm text-brand-900/60">Where is this action right now?</p>
      <div className="mb-4 grid grid-cols-3 gap-2">
        {[
          { id: "not_started", label: "○ Not started" },
          { id: "in_progress", label: "◐ In progress" },
          { id: "completed", label: "✓ Completed" },
        ].map((s) => (
          <button
            key={s.id}
            onClick={() => chooseStatus(s.id)}
            className={`rounded-xl border py-2.5 text-xs transition ${
              showProgressInput && s.id === "in_progress"
                ? "border-brand-600 bg-brand-600/10 text-brand-700"
                : "border-brand-900/15 text-brand-900/70 hover:border-brand-600"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {showProgressInput && (
        <div className="mb-4 rounded-xl border border-brand-900/15 p-3">
          <div className="mb-2 flex items-center justify-between text-xs text-brand-900/60">
            <span>Progress</span>
            <span className="font-medium text-brand-900">{pendingProgress}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={pendingProgress}
            onChange={(e) => setPendingProgress(Number(e.target.value))}
            className="mb-3 w-full accent-brand-600"
          />
          <button
            onClick={() => onComplete({ value, action, actionStatus: "in_progress", actionProgress: pendingProgress })}
            className="w-full rounded-full bg-brand-600 py-2 text-xs text-sand-50 transition hover:bg-brand-700"
          >
            Save progress
          </button>
        </div>
      )}

      {!showProgressInput && (
        <div>
          <p className="mb-3 text-xs text-brand-900/50">
            You can update this anytime. REFLEX will ask how it went next session.
          </p>
          <button
            onClick={() => onComplete({ value, action, actionStatus: "not_started" })}
            className="w-full rounded-full bg-brand-600 py-2.5 text-sm text-sand-50"
          >
            Save and return to dashboard
          </button>
        </div>
      )}
    </div>
  );
}

export function FollowUp({ session, onAnswer, onUpdateAction, onCancel }) {
  const [status, setStatus] = useState(null);
  const [text, setText] = useState("");

  if (!status) {
    return (
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
          Last session
        </p>
        <p className="mb-2 mt-2 text-sm text-brand-900/60">You chose:</p>
        <div className="mb-4 rounded-xl bg-sand-100 p-4 text-sm text-brand-900">
          {session?.action}
        </div>
        <p className="mb-3 text-sm text-brand-900/60">What happened?</p>
        <div className="mb-2 grid grid-cols-1 gap-2">
          <button
            onClick={() => setStatus("completed")}
            className="rounded-full border border-brand-600 py-2.5 text-sm text-brand-700"
          >
            ✓ Completed
          </button>
          <button
            onClick={() => setStatus("in_progress")}
            className="rounded-full border border-brand-900/15 py-2.5 text-sm text-brand-900/70"
          >
            ◐ Partially completed
          </button>
          <button
            onClick={() => setStatus("not_started")}
            className="rounded-full border border-brand-900/15 py-2.5 text-sm text-brand-900/70"
          >
            ○ Not completed
          </button>
        </div>
        {onUpdateAction && (
          <button
            onClick={onUpdateAction}
            className="mb-3 w-full text-center text-xs text-brand-900/50 underline"
          >
            I&apos;d rather update the action
          </button>
        )}
        <button onClick={onCancel} className="w-full text-center text-xs text-brand-900/40">
          Skip for now
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-2 text-sm text-brand-900/60">
        {status === "completed"
          ? "What did you notice after acting on your value?"
          : "This is information too. What got in the way, or what would help next time?"}
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        className="mb-3 w-full rounded-xl border border-brand-900/15 bg-white/70 p-3 text-sm outline-none focus:border-brand-600"
      />
      <div className="flex gap-2">
        <button
          onClick={() => onAnswer({ actionStatus: status, actionReflection: text })}
          className="flex-1 rounded-full bg-brand-600 py-2.5 text-sm text-sand-50"
        >
          Save reflection
        </button>
        <button
          onClick={() => onAnswer({ actionStatus: status, actionReflection: "" })}
          className="rounded-full border border-brand-900/15 px-4 py-2.5 text-sm text-brand-900/60"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
