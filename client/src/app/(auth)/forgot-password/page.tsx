"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import {
  FOCUS_RING_CLASS,
  PRIMARY_BUTTON_CLASS,
} from "@/components/ui/buttonStyles";
import { API_BASE_URL as API_BASE } from "@/lib/apiBaseUrl";

function ForgotPasswordContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";

  const [email, setEmail] = useState(initialEmail);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(
          json.error?.message ?? "Something went wrong. Please try again.",
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell
      title={submitted ? "Check your email" : "Reset your password"}
      description={
        submitted
          ? "If an account with that email exists (active or within the 7-day recovery period), we sent a password reset link."
          : "Enter your account email and we will send you a secure reset link."
      }
    >
      {submitted ? (
        <div className="mt-7 text-center">
          <div className="border-border bg-primary-container text-primary mx-auto flex h-12 w-12 items-center justify-center rounded-xl border">
            <Mail className="h-6 w-6" aria-hidden="true" />
          </div>
          <Link
            href="/login"
            className={`group text-primary decoration-primary/40 hover:decoration-primary mt-6 inline-flex items-center gap-1.5 rounded text-sm font-semibold underline underline-offset-4 ${FOCUS_RING_CLASS}`}
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back to sign in
          </Link>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
            <div>
              <label
                htmlFor="forgot-password-email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Email address
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="text-muted absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="forgot-password-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  autoComplete="email"
                  autoCapitalize="none"
                  required
                  autoFocus
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "forgot-password-error" : undefined}
                  className="border-border-strong bg-surface text-foreground focus:border-primary focus:ring-primary/20 w-full rounded-lg border py-2.5 pr-3 pl-10 text-sm transition outline-none focus:ring-2"
                />
              </div>
            </div>

            {error && (
              <p
                id="forgot-password-error"
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50/80 px-3 py-2 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={PRIMARY_BUTTON_CLASS}
            >
              {isSubmitting ? "Sending..." : "Send reset link"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
            <Link
              href="/login"
              className={`group text-primary decoration-primary/40 hover:decoration-primary inline-flex items-center justify-center gap-1.5 rounded text-sm font-semibold underline underline-offset-4 ${FOCUS_RING_CLASS}`}
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Back to sign in
            </Link>
          </div>
        </>
      )}
    </AuthShell>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ForgotPasswordContent />
    </Suspense>
  );
}
