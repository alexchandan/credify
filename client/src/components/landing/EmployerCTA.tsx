import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function EmployerCTA() {
  return (
    <section
      aria-labelledby="employer-cta-heading"
      className="px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-8 rounded-xl border border-(--landing-border) bg-(--landing-cta-bg) p-8 text-(--landing-cta-ink) sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2
              id="employer-cta-heading"
              className="text-2xl font-semibold tracking-tight sm:text-[32px] sm:leading-tight"
            >
              Building a team? Find your next hire with Credify.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-(--landing-cta-muted)">
              Publish job opportunities and manage applications through one
              recruitment platform.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/register?role=recruiter"
              className="dark:bg-primary dark:text-on-primary dark:hover:bg-primary-hover dark:focus-visible:outline-primary inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-[#252923] transition-colors hover:bg-[#E5EDE6] hover:text-[#1B4F3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <span>Create an employer account</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
