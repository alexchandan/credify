import Link from "next/link";
import { SearchX, Home, Briefcase } from "lucide-react";
import { SiteChrome } from "@/components/SiteChrome";
import {
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
} from "@/components/ui/buttonStyles";

export default function NotFound() {
  return (
    <SiteChrome>
      <div className="bg-background flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-16 text-center">
          <div className="border-border bg-primary-container text-primary flex h-16 w-16 items-center justify-center rounded-xl border">
            <SearchX
              className="h-8 w-8"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>

          <h1 className="text-foreground mt-6 text-5xl font-semibold tracking-tight">
            404
          </h1>
          <h2 className="text-foreground mt-2 text-xl font-semibold">
            Page not found
          </h2>
          <p className="text-muted mt-2 text-sm">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className={PRIMARY_BUTTON_CLASS}>
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link href="/jobs" className={SECONDARY_BUTTON_CLASS}>
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Browse Jobs
            </Link>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
