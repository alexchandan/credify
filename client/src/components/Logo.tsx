import type { SVGProps } from "react";

interface LogoProps extends SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
  withGlow?: boolean;
  variant?: "brand" | "monochrome";
}

/**
 * Credify Logo
 * Combines the geometric 'C' with a forward-leaning mark in monochrome graphite.
 */
export function Logo({
  size = 32,
  className = "",
  withGlow: _withGlow = false,
  variant = "brand",
  ...props
}: LogoProps) {
  void _withGlow;
  const toneClass = variant === "brand" ? "text-primary" : "text-current";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${toneClass} ${className}`.trim()}
      aria-label="Credify Logo"
      {...props}
    >
      {/* Main Bold Geometric 'C' Curve */}
      <path
        d="M29.5 10.5C26.8 7.7 23.1 6 19 6C11.3 6 5 12.3 5 20C5 27.7 11.3 34 19 34C23.1 34 26.8 32.3 29.5 29.5"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Integrated Verification Tick / Upward Arrow Inside 'C' */}
      <path
        d="M15.5 20.5L19.5 24.5L30.5 13.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Accent Node */}
      <circle cx="30.5" cy="13.5" r="2.25" fill="currentColor" />
    </svg>
  );
}

export function LogoWithBrand({
  size = 32,
  className = "",
  variant = "brand",
}: {
  size?: number;
  className?: string;
  variant?: "brand" | "monochrome";
}) {
  const toneClass =
    variant === "monochrome" ? "text-current" : "text-foreground";

  return (
    <div
      className={`flex items-center gap-2.5 ${toneClass} ${className}`.trim()}
    >
      <Logo size={size} variant={variant} />
      <span className="text-xl font-semibold tracking-tight text-current">
        Credify
      </span>
    </div>
  );
}
