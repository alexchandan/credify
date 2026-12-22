import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, MapPin, Wallet } from "lucide-react";
import { FOCUS_RING_CLASS } from "@/components/ui/buttonStyles";
import { formatJobLabel, formatSalary } from "@/lib/jobData";
import type { JobWithCompany } from "@/types/job";

interface JobCardProps {
  job: JobWithCompany;
  variant?: "card" | "list";
}

export function JobCard({ job, variant = "list" }: JobCardProps) {
  const location = job.isRemote
    ? "Remote"
    : job.location.join(", ") || "Location not specified";

  const skills = job.skillsRequired ?? [];

  if (variant === "card") {
    return (
      <article className="group border-border bg-surface hover:border-primary/60 flex h-full flex-col rounded-xl border p-5 transition-colors">
        <div className="flex items-start justify-between gap-3">
          <span className="border-border bg-primary-container text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border">
            <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="border-border bg-primary-container/70 text-on-primary-container rounded-md border px-2.5 py-0.5 text-xs font-medium">
            {formatJobLabel(job.employmentType)}
          </span>
        </div>

        <h3 className="text-foreground mt-4 text-base font-semibold">
          <Link
            href={`/jobs/${job._id}`}
            className={`hover:text-primary rounded underline-offset-4 transition hover:underline ${FOCUS_RING_CLASS}`}
          >
            {job.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
          {job.companyName}
        </p>

        <dl className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <div className="flex items-start gap-2">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
              aria-hidden="true"
            />
            <dt className="sr-only">Location</dt>
            <dd className="line-clamp-2">{location}</dd>
          </div>
          <div className="flex items-start gap-2">
            <Wallet
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
              aria-hidden="true"
            />
            <dt className="sr-only">Salary</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-200">
              {formatSalary(job)}
            </dd>
          </div>
        </dl>

        {(job.experienceLevel || skills.length > 0) && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {job.experienceLevel && (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 capitalize dark:bg-slate-800 dark:text-slate-300">
                {job.experienceLevel} level
              </span>
            )}
            {skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
            {skills.length > 3 && (
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                +{skills.length - 3}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto border-t border-slate-100 pt-4 dark:border-slate-800/80">
          <Link
            href={`/jobs/${job._id}`}
            className={`border-border-strong bg-surface text-foreground hover:border-primary hover:bg-primary-container hover:text-on-primary-container inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${FOCUS_RING_CLASS}`}
          >
            View job
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group border-border bg-surface hover:border-primary/60 relative flex flex-col justify-between gap-4 rounded-xl border p-5 transition-colors sm:flex-row sm:items-center">
      <div className="flex flex-1 items-start gap-3.5 sm:items-center">
        <span className="border-border bg-primary-container text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border">
          <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-foreground text-base font-semibold">
              <Link
                href={`/jobs/${job._id}`}
                className={`hover:text-primary rounded underline-offset-4 transition hover:underline ${FOCUS_RING_CLASS}`}
              >
                {job.title}
              </Link>
            </h3>
            <span className="text-muted hidden sm:inline">•</span>
            <p className="text-muted text-sm font-medium">{job.companyName}</p>
          </div>

          <div className="text-muted mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <span className="border-border bg-primary-container/70 text-on-primary-container rounded-md border px-2 py-0.5 font-medium">
              {formatJobLabel(job.employmentType)}
            </span>

            <span className="inline-flex items-center gap-1">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />
              <span>{location}</span>
            </span>

            <span className="inline-flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
              <Wallet
                className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />
              <span>{formatSalary(job)}</span>
            </span>

            {job.experienceLevel && (
              <span className="text-slate-600 capitalize dark:text-slate-400">
                {job.experienceLevel} level
              </span>
            )}

            {skills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-muted hidden sm:inline">•</span>
                {skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-200/80 bg-slate-50 px-1.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
                {skills.length > 3 && (
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    +{skills.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-end gap-2 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0 dark:border-slate-800/80">
        <Link
          href={`/jobs/${job._id}`}
          className={`border-border-strong bg-surface text-foreground hover:border-primary hover:bg-primary-container hover:text-on-primary-container inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${FOCUS_RING_CLASS}`}
        >
          View job
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
