"use client";

import { useState } from "react";
import { Bookmark, X, Loader2, Sparkles } from "lucide-react";
import {
  FOCUS_RING_CLASS,
  INPUT_CONTROL_CLASS,
  PRIMARY_BUTTON_COMPACT_CLASS,
} from "@/components/ui/buttonStyles";
import { ModalDialog } from "@/components/ui/ModalDialog";

interface SaveCandidateModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName: string;
  initialNote?: string;
  isSaved?: boolean;
  onSave: (note: string) => Promise<void>;
  onUnsave?: () => Promise<void>;
}

const NOTE_SUGGESTIONS = [
  "Strong match for active opening",
  "Reach out next quarter",
  "Impressive portfolio & tech stack",
  "Follow up regarding compensation",
  "Recommended for senior technical interview",
];

function SaveCandidateModalForm({
  onClose,
  candidateName,
  initialNote,
  isSaved,
  onSave,
  onUnsave,
}: Omit<SaveCandidateModalProps, "isOpen">) {
  const [note, setNote] = useState(initialNote ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await onSave(note.trim());
      onClose();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to save candidate note",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUnsave() {
    if (!onUnsave) return;
    setIsRemoving(true);
    setError(null);
    try {
      await onUnsave();
      onClose();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to remove saved candidate",
      );
    } finally {
      setIsRemoving(false);
    }
  }

  function appendSuggestion(suggestion: string) {
    setNote((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return suggestion;
      if (trimmed.includes(suggestion)) return prev;
      return `${trimmed}. ${suggestion}`;
    });
  }

  return (
    <div className="p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="border-border bg-primary-container text-primary flex h-10 w-10 items-center justify-center rounded-lg border">
            <Bookmark className="h-5 w-5 fill-current" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="save-candidate-title"
              className="text-lg font-bold text-slate-950 dark:text-white"
            >
              {isSaved ? "Edit Talent Note" : "Save to Talent Pool"}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Candidate:{" "}
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {candidateName}
              </span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className={`flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white ${FOCUS_RING_CLASS}`}
          aria-label="Close"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50/80 p-3 text-xs text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="candidate-note"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Private Recruiter Note (Optional)
            </label>
            <span className="text-xs text-slate-600 dark:text-slate-400">
              {note.length} / 1000
            </span>
          </div>
          <textarea
            id="candidate-note"
            rows={4}
            maxLength={1000}
            autoFocus
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Discussed potential Lead React role; very strong system design background."
            className={`mt-1.5 bg-slate-50/50 dark:bg-slate-950/50 ${INPUT_CONTROL_CLASS}`}
          />
        </div>

        <div>
          <div className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            <Sparkles className="text-primary h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick tags &amp; suggestions:</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {NOTE_SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => appendSuggestion(suggestion)}
                className={`border-border bg-background text-foreground hover:border-primary hover:bg-primary-container hover:text-on-primary-container rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${FOCUS_RING_CLASS}`}
              >
                + {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse justify-between gap-2.5 border-t border-slate-100 pt-5 sm:flex-row sm:items-center dark:border-slate-800">
          {isSaved && onUnsave ? (
            <button
              type="button"
              onClick={handleUnsave}
              disabled={isRemoving || isSubmitting}
              className={`inline-flex min-h-10 items-center justify-center rounded-xl border border-red-200/80 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30 ${FOCUS_RING_CLASS}`}
            >
              {isRemoving ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Removing...
                </>
              ) : (
                "Remove from Saved"
              )}
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting || isRemoving}
              className={`min-h-10 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 ${FOCUS_RING_CLASS}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isRemoving}
              className={PRIMARY_BUTTON_COMPACT_CLASS}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Saving...
                </>
              ) : isSaved ? (
                "Update Note"
              ) : (
                "Save Candidate"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export function SaveCandidateModal({
  isOpen,
  onClose,
  candidateName,
  initialNote = "",
  isSaved = false,
  onSave,
  onUnsave,
}: SaveCandidateModalProps) {
  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="save-candidate-title"
    >
      <SaveCandidateModalForm
        key={`${candidateName}-${isSaved}-${initialNote}`}
        onClose={onClose}
        candidateName={candidateName}
        initialNote={initialNote}
        isSaved={isSaved}
        onSave={onSave}
        onUnsave={onUnsave}
      />
    </ModalDialog>
  );
}
