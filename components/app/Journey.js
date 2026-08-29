"use client";

import { useState } from "react";
import {
  TRIGGERS,
  EMOTIONS,
  RESPONSES,
  VALUES,
  resolveLabel,
  computeSessionCompletion,
  getActionStatus,
  getActionProgress,
} from "@/lib/reflexStore";

function formatDate(ts) {
  return new Date(ts).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

const ACTION_STATUS_LABEL = {
  not_started: "○ Not started",
  in_progress: "◐ In progress",
  completed: "✓ Completed",
};

const SOCIAL_STANDARD_LABEL = {
  own: "My own standard",
  people_around: "People around me",
  online: "What I see online",
  mixed: "A mix, I'm not sure",
};

const REFLECTS_VALUE_LABEL = {
  yes: "Yes",
  partly: "Partly",
  not_really: "Not really",
  unsure: "I'm not sure",
};

const ATTAINABILITY_LABEL = {
  attainable: "Potentially attainable",
  different_context: "Different context",
  curated_ideal: "Curated ideal",
};

// A tiny inline "Edit" affordance shared by every editable field in the
// expanded reflection. Saving overwrites the session in place — no new
// session, no version history (Part 7).
function EditableField({ label, value, placeholder, onSave, multiline }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value || "");

  if (!editing) {
    return (
      <div className="border-b border-brand-900/5 py-2 last:border-b-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[11px] uppercase tracking-wide text-brand-900/40">{label}</p>
          {onSave && (
            <button
              onClick={() => {
                setDraft(value || "");
                setEditing(true);
              }}
              className="text-[11px] text-brand-600 hover:underline"
            >
              Edit
            </button>
          )}
        </div>
        <p className="text-sm text-brand-900">
          {value ? `"${value}"` : <span className="text-brand-900/30">Not yet answered</span>}
        </p>
      </div>
    );
  }

  return (
    <div className="border-b border-brand-900/5 py-2 last:border-b-0">
      <p className="mb-1 text-[11px] uppercase tracking-wide text-brand-900/40">{label}</p>
      {multiline ? (
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={2}
          placeholder={placeholder}
          autoFocus
          className="mb-2 w-full rounded-lg border border-brand-900/15 bg-white p-2 text-sm outline-none focus:border-brand-600"
        />
      ) : (
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          autoFocus
          className="mb-2 w-full rounded-lg border border-brand-900/15 bg-white p-2 text-sm outline-none focus:border-brand-600"
        />
      )}
      <div className="flex gap-2">
        <button
          onClick={() => {
            onSave(draft.trim());
            setEditing(false);
          }}
          className="rounded-full bg-brand-600 px-3 py-1 text-xs text-sand-50"
        >
          Save
        </button>
        <button
          onClick={() => setEditing(false)}
          className="rounded-full border border-brand-900/15 px-3 py-1 text-xs text-brand-900/60"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// Read-only line for fields that come from fixed option sets (chips) —
// editing those would need to reopen the whole stage, which is out of
// scope here; only genuinely free-text fields get the Edit affordance.
function ReadOnlyField({ label, value }) {
  if (!value) return null;
  return (
    <div className="border-b border-brand-900/5 py-2 last:border-b-0">
      <p className="text-[11px] uppercase tracking-wide text-brand-900/40">{label}</p>
      <p className="text-sm text-brand-900">{value}</p>
    </div>
  );
}

// Part 6/18: lets the user change action status (and progress, while
// in_progress) directly from Journey, after the session is already
// completed. Always resolves through the same updateSession path — there
// is no separate Journey-only data path.
function ActionStatusEditor({ status, progress, onChange }) {
  const [editingProgress, setEditingProgress] = useState(false);
  const [draftProgress, setDraftProgress] = useState(typeof progress === "number" ? progress : 50);

  return (
    <div className="border-b border-brand-900/5 py-2 last:border-b-0">
      <p className="mb-1 text-[11px] uppercase tracking-wide text-brand-900/40">Status</p>
      <div className="mb-1 grid grid-cols-3 gap-1.5">
        {[
          { id: "not_started", label: "○ Not started" },
          { id: "in_progress", label: "◐ In progress" },
          { id: "completed", label: "✓ Completed" },
        ].map((s) => (
          <button
            key={s.id}
            onClick={() => {
              if (s.id === "in_progress") {
                setDraftProgress(typeof progress === "number" ? progress : 50);
                setEditingProgress(true);
                return;
              }
              setEditingProgress(false);
              onChange({ actionStatus: s.id });
            }}
            className={`rounded-lg border py-1.5 text-[11px] transition ${
              status === s.id
                ? "border-brand-600 bg-brand-600/10 text-brand-700"
                : "border-brand-900/15 text-brand-900/60"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      {status && !editingProgress && (
        <p className="text-sm text-brand-900">{progress}%</p>
      )}
      {editingProgress && (
        <div className="mt-2 rounded-lg border border-brand-900/15 p-2">
          <div className="mb-1 flex items-center justify-between text-xs text-brand-900/60">
            <span>Progress</span>
            <span className="font-medium text-brand-900">{draftProgress}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={draftProgress}
            onChange={(e) => setDraftProgress(Number(e.target.value))}
            className="mb-2 w-full accent-brand-600"
          />
          <button
            onClick={() => {
              onChange({ actionStatus: "in_progress", actionProgress: draftProgress });
              setEditingProgress(false);
            }}
            className="rounded-full bg-brand-600 px-3 py-1 text-xs text-sand-50"
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
}

// Part 6: lets the user change the selected value from Journey too, not
// just the action text.
function ValueEditor({ value, onChange }) {
  const [editing, setEditing] = useState(false);

  if (!editing) {
    return (
      <div className="border-b border-brand-900/5 py-2 last:border-b-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] uppercase tracking-wide text-brand-900/40">Value</p>
          <button onClick={() => setEditing(true)} className="text-[11px] text-brand-600 hover:underline">
            Edit
          </button>
        </div>
        <p className="text-sm text-brand-900">{resolveLabel(VALUES, value)}</p>
      </div>
    );
  }

  return (
    <div className="border-b border-brand-900/5 py-2 last:border-b-0">
      <p className="mb-1 text-[11px] uppercase tracking-wide text-brand-900/40">Value</p>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {VALUES.map((v) => (
          <button
            key={v.id}
            onClick={() => {
              onChange(v.id);
              setEditing(false);
            }}
            className={`rounded-full px-2.5 py-1 text-xs transition ${
              value === v.id ? "bg-brand-600 text-sand-50" : "bg-white text-brand-900/60"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      <button onClick={() => setEditing(false)} className="text-[11px] text-brand-900/50">
        Cancel
      </button>
    </div>
  );
}

function SessionCard({ session, expanded, onToggle, onEditField, onContinue }) {
  const completion = computeSessionCompletion(session);
  const triggerLabel = resolveLabel(TRIGGERS, session.trigger);
  const actionStatus = getActionStatus(session);
  const actionProgress = getActionProgress(session);

  return (
    <div className="rounded-xl border border-brand-900/10 bg-white/60 p-4">
      <div className="mb-2 flex items-center justify-between text-[11px] text-brand-900/40">
        <span>{formatDate(session.createdAt || session.timestamp)}</span>
        <span>{triggerLabel}</span>
      </div>

      {completion.status === "in-progress" ? (
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-accent-600">
            Session in progress
          </p>
          <p className="mb-3 text-sm text-brand-900/70">{completion.count}/4 stages completed</p>
          <button
            onClick={onContinue}
            className="rounded-full bg-brand-600 px-4 py-2 text-xs text-sand-50 transition hover:bg-brand-700"
          >
            Continue
          </button>
        </div>
      ) : (
        <div>
          <p className="mb-1 text-sm text-brand-900">4/4 stages completed</p>
          {actionStatus && (
            <p className="mb-2 text-xs text-brand-900/50">
              Action {ACTION_STATUS_LABEL[actionStatus] || actionStatus}
              {typeof actionProgress === "number" ? ` · ${actionProgress}%` : ""}
            </p>
          )}
        </div>
      )}

      <button onClick={onToggle} className="mt-2 text-xs text-brand-600 hover:underline">
        {expanded ? "Collapse" : "View full reflection"}
      </button>

      {expanded && (
        <div className="mt-3 space-y-4">
          <div>
            <p className="mb-1 text-xs font-medium text-accent-600">01 Recognize</p>
            <div className="rounded-lg bg-sand-100 px-3">
              <ReadOnlyField label="Trigger" value={triggerLabel} />
              <EditableField
                label="Thought"
                value={session.thought}
                placeholder="What did your mind say?"
                onSave={(v) => onEditField(session.id, { thought: v })}
                multiline
              />
              <ReadOnlyField
                label="Emotion"
                value={
                  session.emotion
                    ? `${resolveLabel(EMOTIONS, session.emotion)}${
                        typeof session.distress === "number" ? ` · ${session.distress}/5` : ""
                      }`
                    : null
                }
              />
              <EditableField
                label="Response"
                value={resolveLabel(RESPONSES, session.response)}
                placeholder="What did you do next?"
                onSave={(v) => onEditField(session.id, { response: v })}
              />
            </div>
          </div>

          {session.expand && (
            <div>
              <p className="mb-1 text-xs font-medium text-accent-600">02 Expand perspective</p>
              <div className="rounded-lg bg-sand-100 px-3">
                <EditableField
                  label="Reframed thought"
                  value={session.expand.defusedText}
                  placeholder="Reframed thought"
                  onSave={(v) => onEditField(session.id, { expand: { ...session.expand, defusedText: v } })}
                  multiline
                />
                <ReadOnlyField
                  label="Considered missing"
                  value={
                    Array.isArray(session.expand.missingInfo) && session.expand.missingInfo.length
                      ? session.expand.missingInfo.join(", ")
                      : null
                  }
                />
                <EditableField
                  label="What I noticed"
                  value={session.expand.reflection}
                  placeholder="What do you notice now?"
                  onSave={(v) => onEditField(session.id, { expand: { ...session.expand, reflection: v } })}
                  multiline
                />
              </div>
            </div>
          )}

          {session.attainability && (
            <div>
              <p className="mb-1 text-xs font-medium text-accent-600">03 Flex</p>
              <div className="rounded-lg bg-sand-100 px-3">
                <ReadOnlyField
                  label="Acceptance"
                  value={session.acceptanceConfirmed ? "✓ Made room for the feeling" : null}
                />
                <ReadOnlyField
                  label="Whose standard"
                  value={session.socialContext ? SOCIAL_STANDARD_LABEL[session.socialContext.whoseStandard] : null}
                />
                <ReadOnlyField
                  label="Reflects personal value"
                  value={session.socialContext ? REFLECTS_VALUE_LABEL[session.socialContext.reflectsValue] : null}
                />
                <ReadOnlyField label="Attainability" value={ATTAINABILITY_LABEL[session.attainability]} />
                <EditableField
                  label="What you were comparing"
                  value={session.attainabilityTarget}
                  placeholder="What exactly are you comparing?"
                  onSave={(v) => onEditField(session.id, { attainabilityTarget: v })}
                  multiline
                />
              </div>
            </div>
          )}

          {session.value && (
            <div>
              <p className="mb-1 text-xs font-medium text-accent-600">04 Live by values</p>
              <div className="rounded-lg bg-sand-100 px-3">
                <ValueEditor value={session.value} onChange={(v) => onEditField(session.id, { value: v })} />
                <EditableField
                  label="Action"
                  value={session.action}
                  placeholder="What's one small action?"
                  onSave={(v) => onEditField(session.id, { action: v })}
                  multiline
                />
                <ActionStatusEditor
                  status={actionStatus}
                  progress={actionProgress}
                  onChange={(patch) => onEditField(session.id, patch)}
                />
                <EditableField
                  label="Follow-up reflection"
                  value={session.actionReflection}
                  placeholder="What did you notice?"
                  onSave={(v) => onEditField(session.id, { actionReflection: v })}
                  multiline
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Journey({ sessions, filterThought, onClearFilter, onEditField, onContinueSession, onBack, onStartFirst }) {
  const [expandedId, setExpandedId] = useState(null);

  const filtered = filterThought
    ? sessions.filter((s) => s.thought && s.thought.trim().toLowerCase() === filterThought.trim().toLowerCase())
    : sessions;
  const ordered = [...filtered].sort((a, b) => (b.createdAt || b.timestamp) - (a.createdAt || a.timestamp));

  if (sessions.length === 0) {
    return (
      <div>
        <p className="mb-1 font-display text-base text-brand-900">Your REFLEX journey</p>
        <div className="rounded-xl bg-sand-100 p-4">
          <p className="mb-1 text-sm text-brand-900/70">
            Your reflections will appear here as you complete sessions.
          </p>
          <p className="mb-3 text-xs text-brand-900/50">
            REFLEX keeps your reflection history so you can notice patterns over time.
          </p>
          <button
            onClick={onStartFirst}
            className="rounded-full bg-brand-600 px-4 py-2 text-xs text-sand-50 transition hover:bg-brand-700"
          >
            Start your first reflection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-1 font-display text-base text-brand-900">Reflex journey</p>
      <p className="mb-4 text-xs text-brand-900/50">
        REFLEX helps you notice how your response to comparison changes over time.
      </p>

      {filterThought && (
        <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-100 px-3 py-2">
          <p className="text-xs text-brand-700">
            Showing reflections about: &ldquo;{filterThought}&rdquo;
          </p>
          <button onClick={onClearFilter} className="text-xs text-brand-600 underline">
            Clear
          </button>
        </div>
      )}

      {ordered.length === 0 ? (
        <p className="rounded-xl bg-sand-100 p-4 text-sm text-brand-900/60">No matching reflections.</p>
      ) : (
        <div className="space-y-3">
          {ordered.map((s) => (
            <SessionCard
              key={s.id}
              session={s}
              expanded={expandedId === s.id}
              onToggle={() => setExpandedId(expandedId === s.id ? null : s.id)}
              onEditField={onEditField}
              onContinue={() => onContinueSession(s.id)}
            />
          ))}
        </div>
      )}

      <button onClick={onBack} className="mt-4 w-full text-center text-xs text-brand-900/40">
        Back to dashboard
      </button>
    </div>
  );
}
