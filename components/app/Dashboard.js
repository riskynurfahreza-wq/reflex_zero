import { getRecommendation, computePatterns, getPatternNarrative, getRecurringThought, computeSessionCompletion } from "@/lib/reflexStore";

export default function Dashboard({ sessions, incompleteSession, onNavigate, onContinueSession, onStartNew, onViewRelated }) {
  const recommendation = getRecommendation(sessions);
  const patterns = computePatterns(sessions);
  const narrative = getPatternNarrative(sessions);
  const recurringThought = getRecurringThought(sessions);
  const incompleteCompletion = incompleteSession ? computeSessionCompletion(incompleteSession) : null;

  return (
    <div>
      <p className="mb-1 font-display text-lg text-brand-900">
        Notice. Create distance. Choose what matters.
      </p>
      <p className="mb-4 text-xs text-brand-900/50">
        {sessions.length} episode{sessions.length === 1 ? "" : "s"} logged so far
      </p>

      {incompleteSession && (
        <div className="mb-4 rounded-xl border border-accent-400/30 bg-accent-100 p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
            Session in progress
          </p>
          <p className="mb-3 text-sm text-brand-900/80">
            {incompleteCompletion.count}/4 stages completed
          </p>
          <div className="flex gap-2">
            <button
              onClick={onContinueSession}
              className="flex-1 rounded-full bg-brand-600 py-2 text-xs text-sand-50 transition hover:bg-brand-700"
            >
              Continue session
            </button>
            <button
              onClick={onStartNew}
              className="rounded-full border border-brand-900/15 px-3 py-2 text-xs text-brand-900/60"
            >
              Start new reflection
            </button>
          </div>
        </div>
      )}

      <div className="mb-4 rounded-xl bg-brand-600/10 p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-brand-700">
          Today&apos;s reflection
        </p>
        <p className="mb-3 text-sm text-brand-900">{recommendation.reason}</p>
        <button
          onClick={() => onNavigate(recommendation.stage, recommendation.sessionId)}
          className="rounded-full bg-brand-600 px-4 py-2 text-xs text-sand-50 transition hover:bg-brand-700"
        >
          {recommendation.stage === "followup" ? "Open action reflection" : "Start comparison radar"}
        </button>
      </div>

      {narrative && (
        <div className="mb-4 rounded-xl border border-accent-400/30 bg-accent-100 p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
            Your recent pattern
          </p>
          <div className="mb-2 space-y-1 text-sm text-brand-900/80">
            {narrative.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <p className="text-xs text-brand-900/50">Recommended: {narrative.recommended}</p>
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

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onNavigate("recognize")}
          className="rounded-xl border border-brand-900/10 bg-white/60 p-3 text-left text-xs transition hover:border-brand-900/20"
        >
          <p className="mb-1 font-medium text-brand-900">Comparison radar</p>
          <p className="text-brand-900/50">Log a new episode</p>
        </button>
        <button
          onClick={() => onNavigate("journey")}
          className="rounded-xl border border-brand-900/10 bg-white/60 p-3 text-left text-xs transition hover:border-brand-900/20"
        >
          <p className="mb-1 font-medium text-brand-900">Reflex journey</p>
          <p className="text-brand-900/50">See your reflection timeline</p>
        </button>
        <button
          onClick={() => onNavigate("patterns")}
          className="rounded-xl border border-brand-900/10 bg-white/60 p-3 text-left text-xs transition hover:border-brand-900/20"
        >
          <p className="mb-1 font-medium text-brand-900">Comparison patterns</p>
          <p className="text-brand-900/50">
            {patterns ? `Most common: ${patterns.topTrigger.label}` : "No pattern data yet"}
          </p>
        </button>
        <button
          onClick={() => onNavigate("profile")}
          className="rounded-xl border border-brand-900/10 bg-white/60 p-3 text-left text-xs transition hover:border-brand-900/20"
        >
          <p className="mb-1 font-medium text-brand-900">Resilience profile</p>
          <p className="text-brand-900/50">Developmental indicators</p>
        </button>
      </div>
    </div>
  );
}
