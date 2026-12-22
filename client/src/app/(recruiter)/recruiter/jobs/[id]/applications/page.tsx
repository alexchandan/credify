"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  LoaderCircle,
  MapPin,
  Users,
  X,
  AlertCircle,
} from "lucide-react";
import { STATUS_DETAILS } from "@/components/applications/statusMeta";
import { FOCUS_RING_CLASS } from "@/components/ui/buttonStyles";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { apiRequest } from "@/lib/apiClient";
import { getErrorMessage } from "@/lib/formErrors";
import { JobApplicationsPipelineSkeleton } from "@/components/ui/skeletons";
import type { Job } from "@/types/job";
import type { Application, ApplicationStatus } from "@/types/application";

const PIPELINE_STAGES: { key: ApplicationStatus | "all"; label: string }[] = [
  { key: "all", label: "All Applicants" },
  { key: "applied", label: STATUS_DETAILS.applied.label },
  { key: "under_review", label: STATUS_DETAILS.under_review.label },
  { key: "shortlisted", label: STATUS_DETAILS.shortlisted.label },
  { key: "hired", label: STATUS_DETAILS.hired.label },
  { key: "rejected", label: STATUS_DETAILS.rejected.label },
  { key: "withdrawn", label: STATUS_DETAILS.withdrawn.label },
];

export default function JobApplicationsPipelinePage() {
  const { id: jobId } = useParams<{ id: string }>();

  const [job, setJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<ApplicationStatus | "all">(
    "all",
  );
  const [viewingCoverLetter, setViewingCoverLetter] =
    useState<Application | null>(null);
  const [updatingAppId, setUpdatingAppId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  function showToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  }

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      setError(null);
      try {
        const [jobRes, appsRes] = await Promise.all([
          apiRequest<Job>(`/jobs/${jobId}`),
          apiRequest<Application[]>(`/applications/job/${jobId}?limit=50`),
        ]);
        setJob(jobRes.data);
        setApplications(appsRes.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    }

    if (jobId) {
      loadData();
    }
  }, [jobId]);

  // Real-time listener for incoming applications
  useEffect(() => {
    function handleIncomingApp(e: Event) {
      const custom = e as CustomEvent<{ jobId: string; applicationId: string }>;
      if (custom.detail?.jobId === jobId) {
        // Refresh applicant list
        apiRequest<Application[]>(`/applications/job/${jobId}?limit=50`)
          .then((res) => {
            setApplications(res.data);
            showToast("A new candidate just applied for this position!");
          })
          .catch(() => undefined);
      }
    }

    window.addEventListener("credify:application-received", handleIncomingApp);
    return () => {
      window.removeEventListener(
        "credify:application-received",
        handleIncomingApp,
      );
    };
  }, [jobId]);

  async function updateStatus(
    applicationId: string,
    newStatus: ApplicationStatus,
  ) {
    setUpdatingAppId(applicationId);
    try {
      await apiRequest(`/applications/${applicationId}/status`, {
        method: "PATCH",
        body: { status: newStatus },
      });

      setApplications((prev) =>
        prev.map((app) =>
          app._id === applicationId ? { ...app, status: newStatus } : app,
        ),
      );

      const formatted = STATUS_DETAILS[newStatus].label;
      showToast(`Candidate status updated to "${formatted}".`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUpdatingAppId(null);
    }
  }

  const filteredApps = applications.filter((app) => {
    if (activeStage === "all") return true;
    return app.status === activeStage;
  });

  const counts: Record<string, number> = {
    all: applications.length,
    applied: applications.filter((a) => a.status === "applied").length,
    under_review: applications.filter((a) => a.status === "under_review")
      .length,
    shortlisted: applications.filter((a) => a.status === "shortlisted").length,
    hired: applications.filter((a) => a.status === "hired").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
    withdrawn: applications.filter((a) => a.status === "withdrawn").length,
  };

  if (isLoading && !job) {
    return <JobApplicationsPipelineSkeleton />;
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Real-time Toast */}
      {toastMsg && (
        <aside
          aria-label="Notification alert"
          className="border-border bg-primary text-on-primary fixed inset-x-4 bottom-4 z-50 flex items-center justify-between gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-start sm:text-sm"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span className="leading-snug">{toastMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            aria-label="Dismiss alert"
            className="text-on-primary/70 hover:text-on-primary ml-2 rounded-md p-1 sm:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </aside>
      )}

      {/* Breadcrumb navigation */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/recruiter/jobs"
          className="text-muted hover:text-primary inline-flex items-center gap-1.5 text-xs font-semibold transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all jobs
        </Link>
        {job && (
          <Link
            href={`/jobs/${job._id}`}
            target="_blank"
            className="text-primary decoration-primary/40 hover:decoration-primary inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4"
          >
            View live job post
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="border-border bg-primary-container text-on-primary-container inline-flex items-center gap-2 rounded-md border px-3 py-1 text-xs font-semibold">
              <Users className="h-3.5 w-3.5" />
              Candidate Review Pipeline
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {job ? job.title : "Candidate Applications"}
            </h1>
            {job && (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {job.employmentType.replace("_", " ")} &bull;{" "}
                {job.experienceLevel} &bull;{" "}
                {job.isRemote ? "Remote" : job.location.join(", ") || "On-site"}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-center">
              <span className="block text-2xl font-black text-slate-900 dark:text-white">
                {applications.length}
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Total Applicants
              </span>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
            <div className="text-center">
              <span className="text-primary block text-2xl font-bold">
                {counts.shortlisted || 0}
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Shortlisted
              </span>
            </div>
          </div>
        </div>

        {/* Pipeline Stage Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
          {PIPELINE_STAGES.map((stage) => {
            const isSelected = activeStage === stage.key;
            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => setActiveStage(stage.key)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
                }`}
              >
                {stage.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                    isSelected
                      ? "bg-slate-700 text-slate-200 dark:bg-slate-200 dark:text-slate-800"
                      : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                  }`}
                >
                  {counts[stage.key] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        {isLoading ? (
          <div className="mt-8 flex flex-col items-center justify-center py-16">
            <LoaderCircle className="text-primary h-8 w-8 animate-spin" />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Loading candidate applications...
            </p>
          </div>
        ) : filteredApps.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              {activeStage === "all"
                ? "No applications received yet"
                : `No applicants in "${STATUS_DETAILS[activeStage].label}" status`}
            </h2>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              {activeStage === "all"
                ? "When candidates apply for this job, their resumes and credentials will appear here in real time."
                : "Candidates moved to this status stage will show up here."}
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredApps.map((app) => {
              const candidate = app.candidate;
              const isUpdating = updatingAppId === app._id;
              const candidateName = candidate?.fullName || "Candidate";
              const initial = candidateName[0]?.toUpperCase() || "C";
              const statusMeta = STATUS_DETAILS[app.status];
              const StatusIcon = statusMeta.icon;

              return (
                <div
                  key={app._id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-700"
                >
                  {/* Candidate Identity */}
                  <div className="flex items-start gap-4">
                    {candidate?.avatarUrl ? (
                      <Image
                        src={candidate.avatarUrl}
                        alt={candidateName}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                      />
                    ) : (
                      <div className="bg-primary text-on-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-base font-semibold">
                        {initial}
                      </div>
                    )}

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white">
                          {candidateName}
                        </h2>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusMeta.className}`}
                        >
                          <StatusIcon
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {statusMeta.label}
                        </span>
                      </div>

                      {candidate?.headline && (
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          {candidate.headline}
                        </p>
                      )}

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        {candidate?.email && <span>{candidate.email}</span>}
                        {candidate?.location &&
                          candidate.location.length > 0 && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {candidate.location[0]}
                            </span>
                          )}
                        <span className="flex items-center gap-1">
                          <Clock3 className="h-3 w-3" />
                          Applied{" "}
                          {new Date(app.createdAt).toLocaleDateString(
                            undefined,
                            {
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </span>
                      </div>

                      {/* Candidate Skills */}
                      {candidate?.skills && candidate.skills.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {candidate.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions & Status Changers */}
                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 sm:mt-0 sm:border-t-0 sm:pt-0">
                    {/* Cover Letter Viewer */}
                    {app.coverLetter && (
                      <button
                        type="button"
                        onClick={() => setViewingCoverLetter(app)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <FileText className="text-primary h-3.5 w-3.5" />
                        Cover Letter
                      </button>
                    )}

                    {/* Resume Snapshot Link */}
                    <a
                      href={app.resumeSnapshotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      View Resume
                    </a>

                    {/* Status Dropdown / Action Buttons */}
                    {app.status !== "withdrawn" && (
                      <div className="relative inline-flex items-center">
                        <select
                          aria-label={`Application status for ${candidateName}`}
                          disabled={isUpdating}
                          value={app.status}
                          onChange={(e) =>
                            updateStatus(
                              app._id,
                              e.target.value as ApplicationStatus,
                            )
                          }
                          className="border-border-strong bg-surface text-foreground focus:border-primary focus:ring-primary/20 rounded-lg border px-3 py-2 text-xs font-semibold transition outline-none focus:ring-2 disabled:opacity-50"
                        >
                          <option value="applied">
                            {STATUS_DETAILS.applied.label}
                          </option>
                          <option value="under_review">
                            {STATUS_DETAILS.under_review.label}
                          </option>
                          <option value="shortlisted">
                            {STATUS_DETAILS.shortlisted.label}
                          </option>
                          <option value="hired">
                            {STATUS_DETAILS.hired.label}
                          </option>
                          <option value="rejected">
                            {STATUS_DETAILS.rejected.label}
                          </option>
                        </select>
                        {isUpdating && (
                          <LoaderCircle className="text-primary absolute right-2 h-3.5 w-3.5 animate-spin" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Cover Letter Modal */}
      <ModalDialog
        isOpen={Boolean(viewingCoverLetter)}
        onClose={() => setViewingCoverLetter(null)}
        labelledBy="recruiter-cover-letter-title"
      >
        {viewingCoverLetter && (
          <div className="p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <FileText className="text-primary h-5 w-5" aria-hidden="true" />
                <h2
                  id="recruiter-cover-letter-title"
                  className="text-base font-bold text-slate-900 dark:text-white"
                >
                  Cover Letter &bull;{" "}
                  {viewingCoverLetter.candidate?.fullName || "Candidate"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setViewingCoverLetter(null)}
                aria-label="Close cover letter"
                className={`flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 ${FOCUS_RING_CLASS}`}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 max-h-96 overflow-y-auto rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
              <p className="whitespace-pre-wrap">
                {viewingCoverLetter.coverLetter}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                autoFocus
                onClick={() => setViewingCoverLetter(null)}
                className={`min-h-10 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 ${FOCUS_RING_CLASS}`}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
