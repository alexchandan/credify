import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { JobWithCompany } from "@/types/job";
import { LandingJobRow } from "./LandingJobRow";

interface FeaturedJobsProps {
  jobs: JobWithCompany[];
  isLoading: boolean;
  hasError: boolean;
}

export function FeaturedJobs({ jobs, isLoading, hasError }: FeaturedJobsProps) {
  const recentJobs = jobs.slice(0, 6);

  return (
    <section
      aria-labelledby="recent-jobs-heading"
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="recent-jobs-heading"
              className="text-3xl font-semibold tracking-tight text-(--landing-ink) sm:text-[34px]"
            >
              Recently published opportunities
            </h2>
            <p className="mt-2 text-[15px] text-(--landing-ink-secondary)">
              Explore the latest roles from companies hiring on Credify.
            </p>
          </div>

          <Link
            href="/jobs"
            className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-md text-sm font-medium text-(--landing-ink) underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--landing-ink)"
          >
            <span>View all jobs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {isLoading ? (
          <div
            className="mt-8 divide-y divide-(--landing-border) overflow-hidden rounded-xl border border-(--landing-border) bg-(--landing-surface)"
            aria-busy="true"
            aria-label="Loading recently published jobs"
          >
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="space-y-2.5 px-6 py-5">
                <div className="h-5 w-64 max-w-full animate-pulse rounded bg-(--landing-surface-subtle)" />
                <div className="h-4 w-40 animate-pulse rounded bg-(--landing-surface-subtle)" />
                <div className="h-3.5 w-72 max-w-full animate-pulse rounded bg-(--landing-surface-subtle)" />
              </div>
            ))}
          </div>
        ) : hasError ? (
          <div className="mt-8 rounded-xl border border-(--landing-border) bg-(--landing-surface) px-6 py-10 text-center">
            <p className="text-sm text-(--landing-ink-secondary)">
              We couldn&apos;t load recent jobs right now.
            </p>
            <Link
              href="/jobs"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-(--landing-action-bg) px-5 text-sm font-medium text-(--landing-action-ink) transition-colors hover:bg-(--landing-action-hover)"
            >
              Browse the job board
            </Link>
          </div>
        ) : recentJobs.length === 0 ? (
          <div className="mt-8 rounded-xl border border-(--landing-border) bg-(--landing-surface) px-6 py-10 text-center">
            <p className="text-sm text-(--landing-ink-secondary)">
              No published opportunities are available right now.
            </p>
          </div>
        ) : (
          <div className="mt-8 divide-y divide-(--landing-border) overflow-hidden rounded-xl border border-(--landing-border) bg-(--landing-surface)">
            {recentJobs.map((job) => (
              <LandingJobRow key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
