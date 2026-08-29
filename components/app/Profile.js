import { computeResilienceIndicators, getEscalationStatus } from "@/lib/reflexStore";

export default function Profile({ sessions, onBack }) {
  const indicators = computeResilienceIndicators(sessions);
  const escalation = getEscalationStatus(sessions);

  return (
    <div>
      <p className="mb-1 font-display text-base text-brand-900">
        Personal resilience profile
      </p>
      <p className="mb-4 text-xs text-brand-900/50">
        These are indicators of skill development, not diagnostic scores.
      </p>
      <div className="mb-4 space-y-4">
        {indicators.map((d) => (
          <div key={d.key}>
            <div className="mb-1 flex justify-between text-xs text-brand-900/60">
              <span>{d.label}</span>
              <span>{d.count} session{d.count === 1 ? "" : "s"}</span>
            </div>
            <div className="mb-1 flex gap-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${
                    i < d.segments ? "bg-brand-600" : "bg-brand-900/10"
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] text-brand-900/40">{d.level}</p>
          </div>
        ))}
      </div>

      {escalation.active && (
        <div className="mb-4 rounded-xl border border-accent-400/30 bg-accent-100 p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
            REFLEX may not be enough
          </p>
          <p className="mb-1 text-sm text-brand-900/80">{escalation.reason}</p>
          <p className="mb-3 text-sm text-brand-900/80">
            REFLEX may not be enough for what you&apos;re experiencing right now. Consider professional support.
          </p>
          <p className="mb-3 text-xs text-brand-900/50">
            REFLEX is a promotive and preventive self-guided tool, not a
            replacement for professional care.
          </p>
          <button className="rounded-full bg-brand-600 px-4 py-2 text-xs text-sand-50 transition hover:bg-brand-700">
            See professional support options
          </button>
        </div>
      )}

      <button onClick={onBack} className="w-full text-center text-xs text-brand-900/40">
        Back to dashboard
      </button>
    </div>
  );
}
