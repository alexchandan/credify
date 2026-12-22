"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";

const PLATFORM_LINKS = [
  { href: "/jobs", label: "Browse jobs" },
  { href: "/candidate/dashboard", label: "Candidate dashboard" },
  { href: "/candidate/applications", label: "My applications" },
  { href: "/candidate/profile", label: "Candidate profile" },
];

const EMPLOYER_LINKS = [
  { href: "/recruiter/dashboard", label: "Recruiter dashboard" },
  { href: "/recruiter/candidates", label: "Find talent" },
  { href: "/recruiter/jobs", label: "Manage jobs" },
  { href: "/recruiter/jobs/new", label: "Post a job" },
];

const ACCOUNT_LINKS = [
  { href: "/login", label: "Sign in" },
  { href: "/register?role=candidate", label: "Join as a candidate" },
  { href: "/register?role=recruiter", label: "Join as an employer" },
];

const PUBLIC_FOOTER_LINKS = [
  { href: "/jobs", label: "Find jobs" },
  { href: "/register?role=recruiter", label: "For employers" },
  { href: "/login", label: "Sign in" },
  { href: "/register?role=candidate", label: "Create account" },
];

function FooterLinks({
  links,
}: {
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <ul className="mt-4 space-y-2.5 text-xs">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="hover:text-foreground transition-colors"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const pathname = usePathname();
  const { user } = useAuth();
  const isGuestLanding = pathname === "/" && !user;

  if (isGuestLanding) {
    return (
      <footer className="border-border bg-surface text-muted border-t">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-sm space-y-3">
              <Link
                href="/"
                className="text-foreground focus-visible:outline-primary inline-flex items-center gap-2.5 rounded-md text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <Logo size={24} variant="brand" />
                <span>Credify</span>
              </Link>
              <p className="text-muted text-sm leading-relaxed">
                Discover published opportunities, review role details, and
                manage applications in one clear recruitment platform.
              </p>
            </div>

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              {PUBLIC_FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted hover:text-primary focus-visible:outline-primary inline-flex min-h-11 items-center rounded-md text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-border text-muted mt-8 border-t pt-6 text-xs">
            <p>© 2026 Credify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-border bg-surface text-muted border-t">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link
              href="/"
              className="text-foreground focus-visible:outline-primary inline-flex items-center gap-2.5 rounded-md text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Logo size={24} variant="brand" />
              <span>Credify</span>
            </Link>
            <p className="text-muted max-w-sm text-xs leading-relaxed">
              Discover active opportunities with transparent salary ranges,
              manage applications, and connect candidates with hiring teams.
            </p>
          </div>

          <div>
            <h2 className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Platform
            </h2>
            <FooterLinks links={PLATFORM_LINKS} />
          </div>
          <div>
            <h2 className="text-foreground text-xs font-semibold tracking-wider uppercase">
              For employers
            </h2>
            <FooterLinks links={EMPLOYER_LINKS} />
          </div>
          <div>
            <h2 className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Account
            </h2>
            <FooterLinks links={ACCOUNT_LINKS} />
          </div>
        </div>

        <div className="border-border text-muted mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs sm:flex-row">
          <p>© 2026 Credify. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              href="/jobs"
              className="hover:text-foreground transition-colors"
            >
              Jobs
            </Link>
            <Link
              href="/login"
              className="hover:text-foreground transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="hover:text-foreground transition-colors"
            >
              Create account
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
