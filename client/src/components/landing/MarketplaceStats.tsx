import { formatIndianNumber } from "@/lib/formatters";
import type { PublicLandingSummary } from "@/types/landing";

interface MarketplaceStatsProps {
  metrics: PublicLandingSummary["metrics"] | null;
  isLoading: boolean;
  hasError: boolean;
}

export function MarketplaceStats({
  metrics,
  isLoading,
  hasError,
}: MarketplaceStatsProps) {
  if (hasError) return null;
  if (!isLoading && !metrics) return null;

  return (
    <section
      aria-label="Marketplace overview"
      className="px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px] border-y border-(--landing-border) py-5">
        {isLoading ? (
          <div
            className="flex flex-wrap items-center justify-center gap-8 sm:gap-14"
            aria-busy="true"
            aria-label="Loading marketplace statistics"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="h-6 w-12 animate-pulse rounded bg-(--landing-surface-subtle)" />
              <span className="h-4 w-24 animate-pulse rounded bg-(--landing-surface-subtle)" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="h-6 w-12 animate-pulse rounded bg-(--landing-surface-subtle)" />
              <span className="h-4 w-32 animate-pulse rounded bg-(--landing-surface-subtle)" />
            </div>
          </div>
        ) : (
          metrics && (
            <dl className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:gap-x-16">
              <div className="flex items-baseline gap-2.5">
                <dt className="order-2 text-[13px] font-medium text-(--landing-ink-secondary) sm:text-sm">
                  Published jobs
                </dt>
                <dd className="order-1 text-xl font-semibold tracking-tight text-(--landing-ink) sm:text-2xl">
                  {formatIndianNumber(metrics.publishedJobsCount)}
                </dd>
              </div>
              <div
                aria-hidden="true"
                className="hidden h-5 w-px bg-(--landing-border) sm:block"
              />
              <div className="flex items-baseline gap-2.5">
                <dt className="order-2 text-[13px] font-medium text-(--landing-ink-secondary) sm:text-sm">
                  Remote opportunities
                </dt>
                <dd className="order-1 text-xl font-semibold tracking-tight text-(--landing-ink) sm:text-2xl">
                  {formatIndianNumber(metrics.remoteJobsCount)}
                </dd>
              </div>
            </dl>
          )
        )}
      </div>
    </section>
  );
}
