import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatIndianNumber } from "@/lib/formatters";
import type { PublicLandingSummary } from "@/types/landing";

interface SkillsDiscoveryProps {
  skills: PublicLandingSummary["topSkills"];
  isLoading: boolean;
  hasError: boolean;
}

function formatSkillName(value: string): string {
  return value
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function SkillsDiscovery({
  skills,
  isLoading,
  hasError,
}: SkillsDiscoveryProps) {
  return (
    <section
      aria-labelledby="skills-discovery-heading"
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="skills-discovery-heading"
              className="text-3xl font-semibold tracking-tight text-(--landing-ink) sm:text-[34px]"
            >
              Explore jobs by skills
            </h2>
            <p className="mt-2 text-[15px] text-(--landing-ink-secondary)">
              Discover opportunities that match the skills employers are looking
              for.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
            aria-label="Loading skills"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="h-20 animate-pulse rounded-lg border border-(--landing-border) bg-(--landing-surface)"
              />
            ))}
          </div>
        ) : hasError ? (
          <div className="mt-8 rounded-xl border border-(--landing-border) bg-(--landing-surface) px-6 py-8 text-center">
            <p className="text-sm text-(--landing-ink-secondary)">
              Skill filters are temporarily unavailable.
            </p>
          </div>
        ) : skills.length === 0 ? (
          <div className="mt-8 rounded-xl border border-(--landing-border) bg-(--landing-surface) px-6 py-8 text-center">
            <p className="text-sm text-(--landing-ink-secondary)">
              In-demand skills will appear here once jobs are published.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((item) => {
              const params = new URLSearchParams({ skill: item.skill });
              const countLabel =
                item.openJobsCount === 1
                  ? "1 matching job"
                  : `${formatIndianNumber(item.openJobsCount)} matching jobs`;

              return (
                <Link
                  key={item.skill}
                  href={`/jobs?${params.toString()}`}
                  className="group hover:border-primary hover:bg-primary-container/50 focus-visible:outline-primary flex min-h-18 items-center justify-between gap-4 rounded-lg border border-(--landing-border) bg-(--landing-surface) px-5 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-base font-medium text-(--landing-ink)">
                      {formatSkillName(item.skill)}
                    </p>
                    <p className="mt-0.5 text-[13px] text-(--landing-ink-secondary)">
                      {countLabel}
                    </p>
                  </div>
                  <ArrowRight
                    className="group-hover:text-primary h-4 w-4 shrink-0 text-(--landing-ink-secondary) transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
