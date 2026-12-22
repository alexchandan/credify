"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import type { PublicLandingSummary } from "@/types/landing";

interface HeroProps {
  topSkills: PublicLandingSummary["topSkills"];
  remoteJobsCount: number | null;
  isLoading: boolean;
}

function formatSkillLabel(value: string): string {
  return value
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function Hero({ topSkills, remoteJobsCount, isLoading }: HeroProps) {
  const router = useRouter();
  const keywordInputId = useId();
  const locationInputId = useId();
  const [keywords, setKeywords] = useState("");
  const [location, setLocation] = useState("");

  function handleSearch(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    const trimmedKeywords = keywords.trim();
    const trimmedLocation = location.trim();

    if (trimmedKeywords) params.set("q", trimmedKeywords);
    if (trimmedLocation) params.set("location", trimmedLocation);

    const query = params.toString();
    router.push(query ? `/jobs?${query}` : "/jobs");
  }

  const hasShortcuts =
    !isLoading &&
    (topSkills.length > 0 || (remoteJobsCount !== null && remoteJobsCount > 0));

  return (
    <section className="px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-[38px] leading-[1.12] font-semibold tracking-tight text-(--landing-ink) sm:text-5xl lg:text-[54px]">
            Find work that moves you forward.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-(--landing-ink-secondary) sm:text-base">
            Discover opportunities that match your skills, experience, and
            career goals. Explore published roles and take the next step in your
            career.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="Search published jobs"
          className="focus-within:border-primary mx-auto mt-8 max-w-4xl rounded-xl border border-(--landing-border) bg-(--landing-surface) p-2 transition-colors sm:flex sm:items-center sm:gap-2"
        >
          <div className="relative flex min-h-12 flex-[1.35] items-center border-b border-(--landing-border) px-3 sm:border-r sm:border-b-0">
            <label htmlFor={keywordInputId} className="sr-only">
              Job title, skill, or keyword
            </label>
            <Search
              className="mr-2.5 h-4 w-4 shrink-0 text-(--landing-ink-muted)"
              aria-hidden="true"
            />
            <input
              id={keywordInputId}
              type="search"
              value={keywords}
              onChange={(event) => setKeywords(event.target.value)}
              placeholder="Job title, skill, or keyword"
              className="w-full bg-transparent py-2.5 text-[15px] text-(--landing-ink) outline-none placeholder:text-(--landing-ink-muted)"
            />
          </div>

          <div className="relative flex min-h-12 flex-1 items-center px-3">
            <label htmlFor={locationInputId} className="sr-only">
              City, state, or remote
            </label>
            <MapPin
              className="mr-2.5 h-4 w-4 shrink-0 text-(--landing-ink-muted)"
              aria-hidden="true"
            />
            <input
              id={locationInputId}
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="City, state, or remote"
              className="w-full bg-transparent py-2.5 text-[15px] text-(--landing-ink) outline-none placeholder:text-(--landing-ink-muted)"
            />
          </div>

          <button
            type="submit"
            className="focus-visible:outline-primary mt-2 inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-lg bg-(--landing-action-bg) px-6 py-2.5 text-sm font-medium text-(--landing-action-ink) transition-colors hover:bg-(--landing-action-hover) focus-visible:outline-2 focus-visible:outline-offset-2 sm:mt-0 sm:w-auto"
          >
            Find jobs
          </button>
        </form>

        {hasShortcuts && (
          <div className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-[13px] font-medium text-(--landing-ink-secondary)">
              Popular skills:
            </span>
            {topSkills.slice(0, 5).map((item) => {
              const params = new URLSearchParams({ skill: item.skill });
              return (
                <Link
                  key={item.skill}
                  href={`/jobs?${params.toString()}`}
                  className="hover:border-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-primary inline-flex min-h-9 items-center rounded-lg border border-(--landing-border) bg-(--landing-surface) px-3 py-1.5 text-[13px] font-medium text-(--landing-ink-secondary) transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {formatSkillLabel(item.skill)}
                </Link>
              );
            })}
            {remoteJobsCount !== null && remoteJobsCount > 0 && (
              <Link
                href={`/jobs?${new URLSearchParams({ isRemote: "true" }).toString()}`}
                className="inline-flex min-h-9 items-center rounded-lg border border-(--landing-border) bg-(--landing-surface) px-3 py-1.5 text-[13px] font-medium text-(--landing-ink-secondary) transition-colors hover:border-(--landing-ink) hover:text-(--landing-ink) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--landing-ink)"
              >
                Remote
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
