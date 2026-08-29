"use client";

import { useEffect, useRef, useState } from "react";
import { PASSIVE_BROWSING_THRESHOLD_MS } from "@/lib/reflexStore";

export default function PassiveBrowsingCheckIn({ onCheckIn }) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  function resetTimer() {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(true), PASSIVE_BROWSING_THRESHOLD_MS);
  }

  useEffect(() => {
    resetTimer();
    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    const handleActivity = () => {
      if (!visible) resetTimer();
    };
    events.forEach((e) => window.addEventListener(e, handleActivity));
    return () => {
      events.forEach((e) => window.removeEventListener(e, handleActivity));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  function dismiss(startRecognize) {
    setVisible(false);
    resetTimer();
    if (startRecognize) onCheckIn();
  }

  if (!visible) return null;

  return (
    <div className="mb-4 rounded-xl border border-accent-400/40 bg-accent-100 p-4">
      <p className="mb-1 text-[10px] uppercase tracking-wide text-brand-900/40">
        Prototype simulation, not real monitoring
      </p>
      <p className="mb-1 text-sm font-medium text-brand-900">Passive browsing detected</p>
      <p className="mb-3 text-sm text-brand-900/70">
        You&apos;ve been browsing without actively engaging for a while. What is this browsing doing to your mood?
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => dismiss(true)}
          className="flex-1 rounded-full bg-brand-600 py-2 text-xs text-sand-50 transition hover:bg-brand-700"
        >
          Check in
        </button>
        <button
          onClick={() => dismiss(false)}
          className="rounded-full border border-brand-900/15 px-3 py-2 text-xs text-brand-900/60"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
