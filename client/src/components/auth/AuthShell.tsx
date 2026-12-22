import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

interface AuthShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <section className="mx-auto flex w-full max-w-md flex-1 items-center px-5 py-10 sm:px-6 sm:py-14">
      <div className="border-border bg-surface relative w-full rounded-xl border p-6 sm:p-8">
        <Link
          href="/"
          aria-label="Go to Credify home"
          className="border-border bg-primary-container text-primary hover:border-primary focus-visible:outline-primary mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Logo size={26} variant="monochrome" />
        </Link>
        <h1 className="text-foreground text-center text-2xl font-semibold tracking-tight">
          {title}
        </h1>
        <p className="text-muted mt-2 text-center text-sm leading-6">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
