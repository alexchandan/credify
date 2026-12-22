import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatJobLabel, formatSalary } from "@/lib/jobData";
import type { JobWithCompany } from "@/types/job";

interface LandingJobRowProps {
  job: JobWithCompany;
}

export function LandingJobRow({ job }: LandingJobRowProps) {
  const location = job.isRemote
    ? "Remote"
    : job.location.join(", ") || "Location not specified";

  const hasSalary =
    job.salaryRange !== undefined &&
    (job.salaryRange.min !== undefined || job.salaryRange.max !== undefined);

  return (
    <article className="group flex flex-col justify-between gap-4 px-5 py-5 transition-colors hover:bg-(--landing-surface-subtle)/60 sm:flex-row sm:items-center sm:px-6">
      <div className="min-w-0 flex-1">
        <h3 className="text-[17px] leading-snug font-medium text-(--landing-ink) sm:text-[19px]">
          <Link
            href={`/jobs/${job._id}`}
            className="hover:text-primary focus-visible:outline-primary rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {job.title}
          </Link>
        </h3>

        <p className="mt-1 text-sm font-normal text-(--landing-ink-secondary)">
          {job.companyName}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-(--landing-ink-secondary)">
          <span>{location}</span>
          <span aria-hidden="true" className="text-(--landing-ink-muted)">
            ·
          </span>
          <span>{formatJobLabel(job.employmentType)}</span>
          <span aria-hidden="true" className="text-(--landing-ink-muted)">
            ·
          </span>
          <span>{formatJobLabel(job.experienceLevel)} level</span>
          {hasSalary && (
            <>
              <span aria-hidden="true" className="text-(--landing-ink-muted)">
                ·
              </span>
              <span className="font-medium text-(--landing-ink)">
                {formatSalary(job)}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="shrink-0">
        <Link
          href={`/jobs/${job._id}`}
          aria-label={`View job: ${job.title} at ${job.companyName}`}
          className="hover:border-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-primary inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-(--landing-border) bg-(--landing-surface) px-4 py-2 text-sm font-medium text-(--landing-ink) transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span>View job</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
