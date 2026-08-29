"use client";

import { useState } from "react";
import { useReflexStore, findIncompleteSession, getResumeView } from "@/lib/reflexStore";
import ProgressBar from "@/components/app/ProgressBar";
import Dashboard from "@/components/app/Dashboard";
import Recognize from "@/components/app/Recognize";
import Flex from "@/components/app/Flex";
import Expand from "@/components/app/Expand";
import { ValuesFlow, FollowUp } from "@/components/app/Values";
import Journey from "@/components/app/Journey";
import Profile from "@/components/app/Profile";
import Patterns from "@/components/app/Patterns";
import PassiveBrowsingCheckIn from "@/components/app/PassiveBrowsingCheckIn";

const STAGE_FOR_VIEW = {
  recognize: "recognize",
  flex: "flex",
  expand: "expand",
  values: "values",
  followup: "values",
};

export default function AppShell() {
  const { sessions, ready, addSession, updateSession } = useReflexStore();
  const [view, setView] = useState("dashboard");
  const [activeSessionId, setActiveSessionId] = useState(null);
  // Part 7 (Patch 1): when Flex resolves to "different context", the flow
  // returns to Expand Perspective once, then continues on to Live by
  // values instead of looping back through Flex a second time.
  const [returningFromFlex, setReturningFromFlex] = useState(false);
  // Patch 2, Part 10: Journey can be opened pre-filtered to sessions that
  // share a recurring thought ("View related reflections").
  const [journeyFilter, setJourneyFilter] = useState(null);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || null;
  const incompleteSession = findIncompleteSession(sessions);

  function goDashboard() {
    setView("dashboard");
    setActiveSessionId(null);
    setReturningFromFlex(false);
  }

  function handleNavigate(stage, sessionId) {
    if (stage === "followup" && sessionId) {
      setActiveSessionId(sessionId);
      setView("followup");
      return;
    }
    if (stage !== "journey") setJourneyFilter(null);
    setView(stage);
  }

  // Continue Session — resumes a specific session at exactly the stage it
  // was left on, with everything already entered still intact.
  function handleContinueSpecific(sessionId) {
    const session = sessions.find((s) => s.id === sessionId);
    if (!session) return;
    setActiveSessionId(sessionId);
    setView(getResumeView(session));
  }

  function handleContinueSession() {
    if (!incompleteSession) return;
    handleContinueSpecific(incompleteSession.id);
  }

  // Start New Reflection — always a fresh sessionId, created only once
  // Recognize is actually submitted; never touches prior sessions.
  function handleStartNew() {
    setActiveSessionId(null);
    setReturningFromFlex(false);
    setJourneyFilter(null);
    setView("recognize");
  }

  function handleRecognizeSubmit(data) {
    const id = addSession(data);
    setActiveSessionId(id);
    setView("expand");
  }

  function handleExpandComplete(expandData) {
    if (activeSessionId) updateSession(activeSessionId, { expand: expandData });
    if (returningFromFlex) {
      setReturningFromFlex(false);
      setView("values");
    } else {
      setView("flex");
    }
  }

  function handleFlexResolve({ attainability, attainabilityTarget, socialContext, acceptanceConfirmed }) {
    if (activeSessionId)
      updateSession(activeSessionId, { attainability, attainabilityTarget, socialContext, acceptanceConfirmed });
    if (attainability === "different_context") {
      setReturningFromFlex(true);
      setView("expand");
    } else {
      setView("values");
    }
  }

  function handleValuesComplete({ value, action, actionStatus, actionProgress }) {
    if (activeSessionId) updateSession(activeSessionId, { value, action, actionStatus, actionProgress });
    goDashboard();
  }

  function handleFollowUpAnswer(patch) {
    if (activeSessionId) updateSession(activeSessionId, patch);
    goDashboard();
  }

  function handleFollowUpUpdateAction() {
    // "I'd rather update the action" — same session's Live by values
    // screen, not a fresh episode.
    setView("values");
  }

  // Patch 2, Part 7: Journey field edits overwrite the existing session in
  // place, through the same updateSession used everywhere else — one
  // source of truth, no parallel data path.
  function handleEditField(sessionId, patch) {
    updateSession(sessionId, patch);
  }

  function handleViewRelated(thoughtText) {
    setJourneyFilter(thoughtText);
    setView("journey");
  }

  const stageForProgress = STAGE_FOR_VIEW[view];

  return (
    <div className="min-h-[320px]">
      {view === "dashboard" && <PassiveBrowsingCheckIn onCheckIn={() => setView("recognize")} />}

      {stageForProgress && <ProgressBar active={stageForProgress} />}

      {!ready && <p className="text-sm text-brand-900/40">Loading local session…</p>}

      {ready && view === "dashboard" && (
        <Dashboard
          sessions={sessions}
          incompleteSession={incompleteSession}
          onNavigate={handleNavigate}
          onContinueSession={handleContinueSession}
          onStartNew={handleStartNew}
          onViewRelated={handleViewRelated}
        />
      )}

      {ready && view === "recognize" && (
        <Recognize onSubmit={handleRecognizeSubmit} onCancel={goDashboard} />
      )}

      {ready && view === "flex" && (
        <Flex onResolve={handleFlexResolve} onCancel={goDashboard} />
      )}

      {ready && view === "expand" && (
        <Expand
          initialThought={activeSession?.thought || ""}
          continueLabel={returningFromFlex ? "Continue to Live by values" : "Continue to Flex"}
          onComplete={handleExpandComplete}
          onCancel={goDashboard}
        />
      )}

      {ready && view === "values" && (
        <ValuesFlow
          initialValue={activeSession?.value}
          initialAction={activeSession?.action}
          onComplete={handleValuesComplete}
          onCancel={goDashboard}
        />
      )}

      {ready && view === "followup" && (
        <FollowUp
          session={activeSession}
          onAnswer={handleFollowUpAnswer}
          onUpdateAction={handleFollowUpUpdateAction}
          onCancel={goDashboard}
        />
      )}

      {ready && view === "journey" && (
        <Journey
          sessions={sessions}
          filterThought={journeyFilter}
          onClearFilter={() => setJourneyFilter(null)}
          onEditField={handleEditField}
          onContinueSession={handleContinueSpecific}
          onBack={goDashboard}
          onStartFirst={handleStartNew}
        />
      )}

      {ready && view === "profile" && <Profile sessions={sessions} onBack={goDashboard} />}

      {ready && view === "patterns" && (
        <Patterns sessions={sessions} onViewRelated={handleViewRelated} onBack={goDashboard} />
      )}
    </div>
  );
}
