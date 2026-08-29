"use client";

import { useState } from "react";

export default function OtherInput({ prompt, placeholder, onSubmit, onCancel }) {
  const [text, setText] = useState("");
  // Guard against rapid double/triple clicks firing onSubmit more than
  // once before the parent re-renders and removes this input — this was
  // the root cause of custom "Other" text getting added multiple times
  // (e.g. duplicated 2-3x in Thought Laboratory's missing-info list).
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit() {
    if (submitting) return;
    setSubmitting(true);
    onSubmit(text.trim());
  }

  return (
    <div className="rounded-xl border border-brand-600/30 bg-brand-100 p-3">
      <p className="mb-2 text-xs text-brand-900/70">{prompt}</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        rows={2}
        autoFocus
        disabled={submitting}
        className="mb-2 w-full rounded-lg border border-brand-900/15 bg-white p-2 text-sm text-brand-900 outline-none focus:border-brand-600 disabled:opacity-60"
      />
      <div className="flex gap-2">
        <button
          disabled={!text.trim() || submitting}
          onClick={handleSubmit}
          className="flex-1 rounded-full bg-brand-600 py-2 text-xs text-sand-50 transition hover:bg-brand-700 disabled:opacity-40"
        >
          Use this
        </button>
        {onCancel && (
          <button
            onClick={onCancel}
            disabled={submitting}
            className="rounded-full border border-brand-900/15 px-3 py-2 text-xs text-brand-900/60 disabled:opacity-40"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
