"use client";

import { Suspense, useEffect, useState } from "react";
import { LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { JobCard } from "@/components/jobs/JobCard";
import {
  FOCUS_RING_CLASS,
  PRIMARY_BUTTON_CLASS,
} from "@/components/ui/buttonStyles";
import { apiRequest } from "@/lib/apiClient";
import { addCompanyNames } from "@/lib/jobData";
import { getErrorMessage } from "@/lib/formErrors";
import JobBoardSkeleton, {
  JobGridSkeleton,
} from "@/components/ui/skeletons/JobBoardSkeleton";
import type { Job, JobWithCompany } from "@/types/job";

interface PaginationMeta {
  page: number;
  totalCount: number;
  totalPages: number;
}

function JobsFallback() {
  return <JobBoardSkeleton />;
}

function JobBoard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();
  const [jobs, setJobs] = useState<JobWithCompany[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    totalCount: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  useEffect(() => {
    const controller = new AbortController();

    async function loadJobs() {
      setIsLoading(true);
      setError(null);

      const params = new URLSearchParams(queryString);
      params.set("limit", "9");
      try {
        const result = await apiRequest<Job[]>(`/jobs?${params}`, {
          skipAuth: true,
          signal: controller.signal,
        });
        const enriched = await addCompanyNames(result.data, controller.signal);
        if (controller.signal.aborted) return;
        setJobs(enriched);
        setMeta({
          page: Number(result.meta?.page ?? 1),
          totalCount: Number(result.meta?.totalCount ?? enriched.length),
          totalPages: Number(result.meta?.totalPages ?? 1),
        });
      } catch (err) {
        if (controller.signal.aborted) return;
        setJobs([]);
        setError(getErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadJobs();
    return () => controller.abort();
  }, [queryString]);

  function submitFilters(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    const values = {
      q: String(formData.get("q") ?? "").trim(),
      location: String(formData.get("location") ?? "").trim(),
      employmentType: String(formData.get("employmentType") ?? ""),
      experienceLevel: String(formData.get("experienceLevel") ?? ""),
    };
    for (const [key, value] of Object.entries(values)) {
      if (value) params.set(key, value);
    }
    router.push(`/jobs${params.size ? `?${params}` : ""}`);
  }

  function changePage(page: number) {
    const params = new URLSearchParams(queryString);
    params.set("page", String(page));
    router.push(`/jobs?${params}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="bg-background flex-1">
      <section className="border-border bg-surface border-b px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-primary text-xs font-semibold tracking-wider uppercase">
            Job board
          </p>
          <h1 className="text-foreground mt-1 text-3xl font-semibold tracking-tight">
            Find your next opportunity
          </h1>
          <p className="text-muted mt-2 max-w-2xl text-sm leading-6">
            Search published roles and narrow the list by location, work type,
            or experience level.
          </p>

          <form
            key={queryString}
            onSubmit={submitFilters}
            className="border-border bg-background mt-7 grid gap-3 rounded-xl border p-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_0.8fr_auto]"
          >
            <label className="relative">
              <span className="sr-only">Keywords</span>
              <Search
                className="text-muted pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                name="q"
                defaultValue={searchParams.get("q") ?? ""}
                placeholder="Title, skill, or keyword"
                className="border-border-strong bg-surface text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full rounded-lg border pr-3 pl-9 text-sm transition outline-none focus:ring-2"
              />
            </label>
            <label>
              <span className="sr-only">Location</span>
              <input
                type="search"
                name="location"
                defaultValue={searchParams.get("location") ?? ""}
                placeholder="Location"
                className="border-border-strong bg-surface text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full rounded-lg border px-3 text-sm transition outline-none focus:ring-2"
              />
            </label>
            <label>
              <span className="sr-only">Employment type</span>
              <select
                name="employmentType"
                defaultValue={searchParams.get("employmentType") ?? ""}
                className="border-border-strong bg-surface text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full rounded-lg border px-3 text-sm transition outline-none focus:ring-2"
              >
                <option value="">All types</option>
                <option value="full_time">Full time</option>
                <option value="part_time">Part time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Experience level</span>
              <select
                name="experienceLevel"
                defaultValue={searchParams.get("experienceLevel") ?? ""}
                className="border-border-strong bg-surface text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full rounded-lg border px-3 text-sm transition outline-none focus:ring-2"
              >
                <option value="">All levels</option>
                <option value="entry">Entry</option>
                <option value="mid">Mid</option>
                <option value="senior">Senior</option>
                <option value="lead">Lead</option>
              </select>
            </label>
            <button type="submit" className={PRIMARY_BUTTON_CLASS}>
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Apply
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
              Available roles
            </h2>
            {!isLoading && !error && (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {meta.totalCount} role{meta.totalCount === 1 ? "" : "s"} found
              </p>
            )}
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              title="List view"
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${FOCUS_RING_CLASS} ${
                viewMode === "list"
                  ? "bg-primary text-on-primary"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="Grid view"
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${FOCUS_RING_CLASS} ${
                viewMode === "grid"
                  ? "bg-primary text-on-primary"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        {isLoading ? (
          <JobGridSkeleton variant={viewMode} />
        ) : jobs.length > 0 ? (
          viewMode === "list" ? (
            <div className="mt-6 space-y-3.5">
              {jobs.map((job) => (
                <JobCard key={job._id} job={job} variant="list" />
              ))}
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <JobCard key={job._id} job={job} variant="card" />
              ))}
            </div>
          )
        ) : !error ? (
          <div className="mt-6 rounded-xl border border-slate-200/80 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              No matching jobs
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try a broader keyword or remove one of the filters.
            </p>
          </div>
        ) : null}

        {meta.totalPages > 1 && !isLoading && (
          <nav
            aria-label="Job results pagination"
            className="mt-8 flex items-center justify-center gap-3"
          >
            <button
              type="button"
              disabled={meta.page <= 1}
              onClick={() => changePage(meta.page - 1)}
              className={`border-border-strong bg-surface text-foreground hover:border-primary hover:bg-primary-container hover:text-on-primary-container h-10 rounded-lg border px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_RING_CLASS}`}
            >
              Previous
            </button>
            <span className="text-muted text-sm">
              Page {meta.page} of {meta.totalPages}
            </span>
            <button
              type="button"
              disabled={meta.page >= meta.totalPages}
              onClick={() => changePage(meta.page + 1)}
              className={`border-border-strong bg-surface text-foreground hover:border-primary hover:bg-primary-container hover:text-on-primary-container h-10 rounded-lg border px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_RING_CLASS}`}
            >
              Next
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<JobsFallback />}>
      <JobBoard />
    </Suspense>
  );
}
