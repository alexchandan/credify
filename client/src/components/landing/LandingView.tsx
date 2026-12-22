"use client";

import { useEffect, useState } from "react";
import { useAuth, type AuthUser } from "@/context/AuthContext";
import { apiRequest } from "@/lib/apiClient";
import type { PublicLandingSummary } from "@/types/landing";
import { CompanyStrip } from "./CompanyStrip";
import { EmployerCTA } from "./EmployerCTA";
import { FeaturedJobs } from "./FeaturedJobs";
import { Hero } from "./Hero";
import { LoggedInMemberHub } from "./LoggedInMemberHub";
import { MarketplaceStats } from "./MarketplaceStats";
import { SkillsDiscovery } from "./SkillsDiscovery";

interface LandingViewProps {
  initialUser: AuthUser | null;
}

export function LandingView({ initialUser }: LandingViewProps) {
  const { user: clientUser } = useAuth();
  const effectiveUser = clientUser || initialUser;
  const [summary, setSummary] = useState<PublicLandingSummary | null>(null);
  const [summaryLoadComplete, setSummaryLoadComplete] = useState(false);
  const [hasError, setHasError] = useState(false);
  const isSummaryLoading = !effectiveUser && !summaryLoadComplete;

  useEffect(() => {
    if (effectiveUser) return;

    const controller = new AbortController();
    apiRequest<PublicLandingSummary>("/dashboard/public", {
      skipAuth: true,
      signal: controller.signal,
    })
      .then((result) => {
        if (!controller.signal.aborted) {
          setSummary(result.data);
          setHasError(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setSummary(null);
          setHasError(true);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setSummaryLoadComplete(true);
      });

    return () => controller.abort();
  }, [effectiveUser]);

  if (effectiveUser) {
    return <LoggedInMemberHub user={effectiveUser} />;
  }

  return (
    <div className="credify-landing flex-1 bg-(--landing-bg) text-(--landing-ink)">
      <Hero
        topSkills={summary?.topSkills ?? []}
        remoteJobsCount={summary?.metrics.remoteJobsCount ?? null}
        isLoading={isSummaryLoading}
      />
      <MarketplaceStats
        metrics={summary?.metrics ?? null}
        isLoading={isSummaryLoading}
        hasError={hasError}
      />
      <CompanyStrip
        companies={summary?.hiringCompanies ?? []}
        isLoading={isSummaryLoading}
        hasError={hasError}
      />
      <FeaturedJobs
        jobs={summary?.featuredJobs ?? []}
        isLoading={isSummaryLoading}
        hasError={hasError}
      />
      <SkillsDiscovery
        skills={summary?.topSkills ?? []}
        isLoading={isSummaryLoading}
        hasError={hasError}
      />
      <EmployerCTA />
    </div>
  );
}
