import { computePatterns, getRecurringThought } from "@/lib/reflexStore";

export default function Patterns({ sessions, onViewRelated, onBack }) {
  const patterns = computePatterns(sessions);
  const recurringThought = getRecurringThought(sessions);

  return (
    <div>
      <p className="mb-1 font-display text-base text-brand-900">Your comparison patterns</p>
      {!patterns && (
        <p className="mb-4 text-sm text-brand-900/60">
          Complete a few reflections to see your comparison patterns.
        </p>
      )}
      {patterns && (
        <div className="mb-4">
          <p className="mb-2 text-xs uppercase tracking-wide text-brand-900/40">Most frequent trigger</p>
          <div className="mb-4 space-y-2">
            {patterns.ranked.map((t) => (
              <div key={t.label}>
                <div className="mb-1 flex justify-between text-xs text-brand-900/60">
                  <span>{t.label}</span>
                  <span>{t.pct}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-brand-900/10">
                  <div className="h-full rounded-full bg-accent-400" style={{ width: `${t.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2 rounded-xl bg-sand-100 p-3 text-xs text-brand-900/60">
            {patterns.topContext && <p>Common context: {patterns.topContext}</p>}
            {patterns.topResponse && <p>Common response: {patterns.topResponse}</p>}
          </div>
        </div>
      )}

      {recurringThought && (
        <div className="mb-4 rounded-xl bg-brand-100 p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-brand-700">
            Recurring thought
          </p>
          <p className="mb-1 text-sm text-brand-900">&ldquo;{recurringThought.label}&rdquo;</p>
          <p className="mb-2 text-xs text-brand-900/50">
            You&apos;ve noticed this thought {recurringThought.count} times.
          </p>
          <button
            onClick={() => onViewRelated(recurringThought.label)}
            className="text-xs text-brand-600 underline"
          >
            View related reflections
          </button>
        </div>
      )}

      <button onClick={onBack} className="w-full text-center text-xs text-brand-900/40">
        Back to dashboard
      </button>
    </div>
  );
}
