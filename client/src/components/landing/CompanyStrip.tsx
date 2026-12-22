import Image from "next/image";
import Link from "next/link";
import { formatIndianNumber } from "@/lib/formatters";
import type { PublicLandingSummary } from "@/types/landing";

interface CompanyStripProps {
  companies: PublicLandingSummary["hiringCompanies"];
  isLoading: boolean;
  hasError: boolean;
}

export function CompanyStrip({
  companies,
  isLoading,
  hasError,
}: CompanyStripProps) {
  if (hasError) return null;
  if (!isLoading && companies.length === 0) return null;

  return (
    <section
      aria-labelledby="companies-heading"
      className="px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="companies-heading"
            className="text-base font-semibold tracking-tight text-(--landing-ink) sm:text-lg"
          >
            Companies with published opportunities
          </h2>
        </div>

        {isLoading ? (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="h-18 animate-pulse rounded-lg border border-(--landing-border) bg-(--landing-surface)"
              />
            ))}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {companies.map((company) => {
              const initial =
                company.name.trim().charAt(0).toUpperCase() || "C";
              const roleLabel =
                company.openJobsCount === 1
                  ? "1 published role"
                  : `${formatIndianNumber(company.openJobsCount)} published roles`;

              return (
                <Link
                  key={company._id}
                  href={`/companies/${company._id}`}
                  className="hover:border-primary focus-visible:outline-primary flex min-h-18 items-center gap-3.5 rounded-lg border border-(--landing-border) bg-(--landing-surface) p-4 transition-colors hover:bg-(--landing-surface-subtle)/50 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {company.logoUrl ? (
                    <Image
                      src={company.logoUrl}
                      alt={`${company.name} logo`}
                      width={36}
                      height={36}
                      className="h-9 w-9 shrink-0 rounded-md border border-(--landing-border) object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-(--landing-border) bg-(--landing-surface-subtle) text-sm font-semibold text-(--landing-ink)"
                    >
                      {initial}
                    </span>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-(--landing-ink)">
                      {company.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-(--landing-ink-secondary)">
                      {roleLabel}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
