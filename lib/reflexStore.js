"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "reflex.sessions.v1";

// Part 9: number of episodes REFLEX needs before it starts surfacing
// pattern-based recommendations instead of the default full sequence.
export const CALIBRATION_THRESHOLD = 3;

// Part 12: simulated passive-browsing idle threshold. Named constant so
// it's easy to adjust. This never touches real device/app usage — it only
// measures inactivity inside this demo tab.
export const PASSIVE_BROWSING_THRESHOLD_MS = 90 * 1000;

// Part 14: distress threshold and lookback window for escalation.
const DISTRESS_ESCALATION_THRESHOLD = 4;
const DISTRESS_ESCALATION_MIN_COUNT = 3;
const DISTRESS_LOOKBACK = 5;

export const TRIGGERS = [
  { id: "achievement", label: "Friend's achievement" },
  { id: "appearance", label: "Appearance" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "relationship", label: "Relationships" },
  { id: "social_status", label: "Social status" },
  { id: "other", label: "Other" },
];

export const EMOTIONS = [
  { id: "envy", label: "Envious" },
  { id: "inadequacy", label: "Inadequate" },
  { id: "anxiety", label: "Anxious" },
  { id: "sadness", label: "Sad" },
  { id: "frustration", label: "Frustrated" },
  { id: "pressure", label: "Down" },
  { id: "neutral", label: "Neutral" },
  { id: "other", label: "Other" },
];

export const RESPONSES = [
  { id: "continued_scrolling", label: "Kept scrolling" },
  { id: "checked_profile", label: "Checked their profile again" },
  { id: "compared_further", label: "Compared further" },
  { id: "closed_app", label: "Closed the app" },
  { id: "moved_on", label: "Moved to another activity" },
  { id: "other", label: "Other" },
];

// Responses treated as still passively engaged with the comparison, used
// only to infer a lightweight "context" label for Comparison Patterns
// (Part 10) — no extra field is collected from the user for this.
export const PASSIVE_RESPONSE_IDS = new Set([
  "continued_scrolling",
  "checked_profile",
  "compared_further",
]);

export const VALUES = [
  { id: "growth", label: "Growth" },
  { id: "learning", label: "Learning" },
  { id: "creativity", label: "Creativity" },
  { id: "health", label: "Health" },
  { id: "connection", label: "Connection" },
  { id: "contribution", label: "Contribution" },
  { id: "family", label: "Family" },
  { id: "belonging", label: "Belonging" },
  { id: "independence", label: "Independence" },
  { id: "other", label: "Other" },
];

const NEGATIVE_EMOTIONS = new Set([
  "envy",
  "inadequacy",
  "anxiety",
  "sadness",
  "frustration",
  "pressure",
]);

// Part 3: "Other" answers are stored directly as the field's value (the
// literal custom text) instead of the preset id, so there is a single data
// path everywhere the field is read. This helper resolves a label for both
// preset ids and free-text custom values.
export function resolveLabel(list, value) {
  if (!value) return null;
  const preset = list.find((item) => item.id === value);
  return preset ? preset.label : value;
}

// Part 4/12: derive whether a session's four stages are actually complete
// from the data itself, never from which screen was merely opened.
export function computeSessionCompletion(session) {
  const recognizeDone = !!(session.trigger && session.thought && session.emotion && session.response);
  const expandDone = !!session.expand;
  const flexDone = !!session.attainability;
  const valuesDone = !!(session.value && session.action);
  const flags = [recognizeDone, expandDone, flexDone, valuesDone];
  const count = flags.filter(Boolean).length;
  return {
    recognizeDone,
    expandDone,
    flexDone,
    valuesDone,
    count,
    total: 4,
    status: count === 4 ? "completed" : "in-progress",
  };
}

// Part 7: which view to resume an in-progress session at.
export function getResumeView(session) {
  const c = computeSessionCompletion(session);
  if (!c.expandDone) return "expand";
  if (!c.flexDone) return "flex";
  if (!c.valuesDone) return "values";
  return "dashboard";
}

// Part 7: most recent session that isn't finished yet.
export function findIncompleteSession(sessions) {
  for (let i = sessions.length - 1; i >= 0; i--) {
    if (computeSessionCompletion(sessions[i]).status === "in-progress") return sessions[i];
  }
  return null;
}

// Part 2/3/4: a single derivation rule for action progress, so status and
// progress can never disagree. not_started and completed are always fixed
// values; in_progress is the only status with an editable percentage.
export function deriveActionProgress(actionStatus, storedProgress) {
  if (actionStatus === "completed") return 100;
  if (actionStatus === "not_started") return 0;
  if (actionStatus === "in_progress") {
    return typeof storedProgress === "number" ? storedProgress : 50;
  }
  return null;
}

// Part 9/16 (earlier patch): three-state action status, with a fallback for
// sessions saved before this patch (which only had the boolean
// actionCompleted field).
export function getActionStatus(session) {
  if (session.actionStatus) return session.actionStatus;
  if (session.actionCompleted === true) return "completed";
  if (session.actionCompleted === false) return "not_started";
  if (session.action) return "not_started";
  return null;
}

// Part 1/2: always read progress through this helper — never read
// session.actionProgress directly — so every screen (Values, Journey,
// Dashboard, Profile) shows the same number derived from the same status.
export function getActionProgress(session) {
  const status = getActionStatus(session);
  if (!status) return null;
  if (typeof session.actionProgress === "number") {
    // Guard against any stale/inconsistent stored value: completed and
    // not_started are never allowed to read anything but their fixed value.
    if (status === "completed") return 100;
    if (status === "not_started") return 0;
    return session.actionProgress;
  }
  return deriveActionProgress(status, session.actionProgress);
}

function makeId() {
  return `s_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function load() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    // Part 16: tolerate session records saved before this revision — they
    // simply won't have the newer optional fields, which is fine since
    // every reader below treats missing fields as "not yet answered".
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(sessions) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export function useReflexStore() {
  const [sessions, setSessions] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSessions(load());
    setReady(true);
  }, []);

  const addSession = useCallback((partial) => {
    const now = Date.now();
    const session = {
      id: makeId(),
      createdAt: now,
      updatedAt: now,
      timestamp: now, // kept for backwards compatibility with earlier reads
      status: "in-progress",
      trigger: null,
      thought: "",
      emotion: null,
      response: null,
      distress: null, // 1-5, optional (Part 14 of the earlier revision)
      acceptanceConfirmed: null,
      socialContext: null,
      attainability: null,
      expand: null,
      value: null,
      action: null,
      actionStatus: null, // 'not_started' | 'in_progress' | 'completed'
      actionProgress: null, // 0-100, always derived from actionStatus (see deriveActionProgress)
      actionCompleted: null, // legacy field, kept in sync for older readers
      actionReflection: "",
      ...partial,
    };
    session.status = computeSessionCompletion(session).status;
    setSessions((prev) => {
      const next = [...prev, session];
      save(next);
      return next;
    });
    return session.id;
  }, []);

  const updateSession = useCallback((id, patch) => {
    setSessions((prev) => {
      const next = prev.map((s) => {
        if (s.id !== id) return s;
        const merged = { ...s, ...patch, updatedAt: Date.now() };
        // Part 2: single source of truth. Any edit that touches action
        // status or progress is resolved here, in one place, so the UI,
        // the saved session, and Journey can never disagree.
        if (patch.actionStatus || patch.actionProgress !== undefined) {
          const status = patch.actionStatus || s.actionStatus;
          merged.actionStatus = status;
          merged.actionProgress = deriveActionProgress(
            status,
            patch.actionProgress !== undefined ? patch.actionProgress : s.actionProgress
          );
          merged.actionCompleted = status === "completed";
        }
        merged.status = computeSessionCompletion(merged).status;
        return merged;
      });
      save(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setSessions([]);
    save([]);
  }, []);

  return { sessions, ready, addSession, updateSession, reset };
}

// Part 10: expanded Comparison Patterns — most frequent trigger, most
// common thought (repeated verbatim, case-insensitive), most common
// inferred context, and most common response.
export function computePatterns(sessions) {
  if (sessions.length === 0) return null;
  const counts = {};
  sessions.forEach((s) => {
    if (!s.trigger) return;
    const label = resolveLabel(TRIGGERS, s.trigger);
    counts[label] = (counts[label] || 0) + 1;
  });
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  if (total === 0) return null;
  const ranked = Object.entries(counts)
    .map(([label, count]) => ({ label, count, pct: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count);

  const responseCounts = {};
  sessions.forEach((s) => {
    if (!s.response) return;
    const label = resolveLabel(RESPONSES, s.response);
    responseCounts[label] = (responseCounts[label] || 0) + 1;
  });
  const topResponseEntry = Object.entries(responseCounts).sort((a, b) => b[1] - a[1])[0];

  const thoughtCounts = {};
  sessions.forEach((s) => {
    if (!s.thought || !s.thought.trim()) return;
    const key = s.thought.trim().toLowerCase();
    thoughtCounts[key] = thoughtCounts[key] || { label: s.thought.trim(), count: 0 };
    thoughtCounts[key].count += 1;
  });
  const topThought = Object.values(thoughtCounts).sort((a, b) => b.count - a.count)[0];

  const contextCounts = { "Passive browsing": 0, "Active response": 0 };
  sessions.forEach((s) => {
    if (!s.response) return;
    if (PASSIVE_RESPONSE_IDS.has(s.response)) contextCounts["Passive browsing"] += 1;
    else contextCounts["Active response"] += 1;
  });
  const topContext = Object.entries(contextCounts).sort((a, b) => b[1] - a[1])[0];

  return {
    ranked,
    topTrigger: ranked[0],
    topResponse: topResponseEntry ? topResponseEntry[0] : null,
    topThought: topThought && topThought.count >= 2 ? topThought.label : null,
    topContext: topContext && topContext[1] > 0 ? topContext[0] : null,
  };
}

// Part 11: surface a recurring thought once the same wording has appeared
// at least three times, without labeling it a cognitive distortion.
export function getRecurringThought(sessions) {
  const counts = {};
  sessions.forEach((s) => {
    if (!s.thought || !s.thought.trim()) return;
    const key = s.thought.trim().toLowerCase();
    counts[key] = counts[key] || { label: s.thought.trim(), count: 0 };
    counts[key].count += 1;
  });
  const top = Object.values(counts).sort((a, b) => b.count - a.count)[0];
  if (top && top.count >= 3) return top;
  return null;
}

// Part 12: deterministic, local-only adaptive insight. Checks the three
// documented example patterns in priority order, and only ever speaks from
// data that is actually present — never fabricated.
export function getPatternNarrative(sessions) {
  if (sessions.length < CALIBRATION_THRESHOLD) return null;
  const recent = sessions.slice(-6);

  // Example 2: appearance comparison + recurring negative thought + a
  // passive/rumination-style response.
  const appearanceSessions = recent.filter((s) => s.trigger === "appearance");
  const appearanceRumination = appearanceSessions.filter(
    (s) => s.response && PASSIVE_RESPONSE_IDS.has(s.response)
  );
  if (appearanceSessions.length >= 2 && appearanceRumination.length >= 2) {
    return {
      lines: ["Your recent sessions show a recurring thought pattern after appearance comparisons."],
      recommended: "Thought laboratory",
    };
  }

  // Example 1: achievement comparison + peer-sourced standard, repeated.
  const achievementSessions = recent.filter((s) => s.trigger === "achievement");
  const achievementPeer = achievementSessions.filter(
    (s) => s.socialContext && s.socialContext.whoseStandard === "people_around"
  );
  if (achievementSessions.length >= 2 && achievementPeer.length >= 2) {
    return {
      lines: [
        "Your recent comparisons often involve achievement and expectations from people around you.",
        "REFLEX recommends exploring whether this standard actually reflects what you personally value.",
      ],
      recommended: "Attainability analyzer / Social context reappraisal",
    };
  }

  // Example 3: attainable comparisons consistently turned into completed,
  // values-aligned actions.
  const attainableCompleted = recent.filter(
    (s) => s.attainability === "attainable" && getActionStatus(s) === "completed"
  );
  if (attainableCompleted.length >= 2) {
    return {
      lines: ["You've been turning comparisons into concrete value-based actions."],
      recommended: "Continue Live by values",
    };
  }

  // Fallback: general most-frequent-trigger observation.
  const triggerCounts = {};
  recent.forEach((s) => {
    if (!s.trigger) return;
    const label = resolveLabel(TRIGGERS, s.trigger);
    triggerCounts[label] = (triggerCounts[label] || 0) + 1;
  });
  const topTrigger = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0];
  if (!topTrigger || topTrigger[1] < 2) return null;

  return {
    lines: [`Most of your recent comparison episodes involve ${topTrigger[0].toLowerCase()}.`],
    recommended: "Attainability analyzer",
  };
}

// Part 10: every session containing the same recurring thought, for the
// "View related reflections" action. Case-insensitive, trimmed match.
export function getSessionsForThought(sessions, thoughtText) {
  if (!thoughtText) return [];
  const key = thoughtText.trim().toLowerCase();
  return sessions.filter((s) => s.thought && s.thought.trim().toLowerCase() === key);
}

// Part 9: deterministic, local-only recommendation. A fresh episode always
// walks the full Recognize -> Expand -> Flex -> Live by values sequence;
// this only personalizes the framing text on the dashboard.
export function getRecommendation(sessions) {
  if (sessions.length === 0) {
    return {
      stage: "recognize",
      reason: "REFLEX is learning your comparison patterns. Let's start with the full sequence.",
    };
  }

  const last = sessions[sessions.length - 1];
  if (last.value && last.action && !last.actionReflection) {
    return {
      stage: "followup",
      reason: `Last time you chose ${resolveLabel(VALUES, last.value)} and committed to one small action.`,
      sessionId: last.id,
    };
  }

  if (sessions.length < CALIBRATION_THRESHOLD) {
    return {
      stage: "recognize",
      reason: "REFLEX is still learning your comparison patterns. Log this episode to help it recognize what repeats.",
    };
  }

  const recent = sessions.slice(-5);
  const comparedFurtherCount = recent.filter((s) => s.response === "compared_further").length;
  if (comparedFurtherCount >= 2) {
    return {
      stage: "recognize",
      reason: "A few recent episodes ended in comparing further. Notice this next one closely — REFLEX will walk you through examining the thought right after.",
    };
  }

  const triggerCounts = {};
  recent.forEach((s) => {
    if (s.trigger) triggerCounts[s.trigger] = (triggerCounts[s.trigger] || 0) + 1;
  });
  const topTriggerEntry = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0];
  if (topTriggerEntry && topTriggerEntry[1] >= 2) {
    const label = resolveLabel(TRIGGERS, topTriggerEntry[0]);
    return {
      stage: "recognize",
      reason: `Your recent comparisons have mostly involved ${label.toLowerCase()}. Let's notice this pattern in the next episode too.`,
    };
  }

  return {
    stage: "recognize",
    reason: "Log the comparison episode that just happened so REFLEX can keep recognizing the pattern.",
  };
}

export function computeResilienceIndicators(sessions) {
  const awarenessCount = sessions.filter((s) => s.trigger).length;
  const perspectiveCount = sessions.filter((s) => s.expand).length;
  const flexibilityCount = sessions.filter((s) => s.attainability).length;
  const valuesCount = sessions.filter((s) => getActionStatus(s) === "completed").length;

  function level(count) {
    const segments = Math.max(0, Math.min(10, count * 2));
    let text = "Not started";
    if (count >= 5) text = "Developing well";
    else if (count >= 3) text = "Practicing";
    else if (count >= 1) text = "Needs more practice";
    return { segments, level: text, count };
  }

  return [
    { key: "awareness", label: "Trigger awareness", ...level(awarenessCount) },
    { key: "perspective", label: "Perspective", ...level(perspectiveCount) },
    { key: "flexibility", label: "Psychological flexibility", ...level(flexibilityCount) },
    { key: "values", label: "Values-based action", ...level(valuesCount) },
  ];
}

// Part 14: distress-based escalation, with a fallback to the previous
// negative-emotion heuristic for older sessions that predate the distress
// field (Part 16 backwards compatibility).
export function getEscalationStatus(sessions) {
  const recent = sessions.slice(-DISTRESS_LOOKBACK);
  if (recent.length < 4) return { active: false };

  const highDistressCount = recent.filter(
    (s) => typeof s.distress === "number" && s.distress >= DISTRESS_ESCALATION_THRESHOLD
  ).length;
  if (highDistressCount >= DISTRESS_ESCALATION_MIN_COUNT) {
    return {
      active: true,
      reason: "Your recent sessions show persistent distress.",
    };
  }

  const negativeCount = recent.filter((s) => s.emotion && NEGATIVE_EMOTIONS.has(s.emotion)).length;
  const notCompletedCount = recent.filter((s) => getActionStatus(s) === "not_started" && s.action).length;
  if (negativeCount >= 4 && notCompletedCount >= 2) {
    return {
      active: true,
      reason: "Your recent sessions show persistent distress.",
    };
  }

  return { active: false };
}
