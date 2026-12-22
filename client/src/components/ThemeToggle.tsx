"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { FOCUS_RING_CLASS } from "@/components/ui/buttonStyles";

const STORAGE_KEY = "credify-theme";

function applyThemeColor(isDark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", isDark ? "#191D17" : "#F6F5EF");
  }
}

export function ThemeToggle({
  className = "",
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "graphite";
}) {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function handleSystemThemeChange(event: MediaQueryListEvent) {
      if (localStorage.getItem(STORAGE_KEY)) return;
      applyThemeColor(event.matches);
    }

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () =>
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, []);

  function toggleTheme() {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    applyThemeColor(nextIsDark);
    localStorage.setItem(STORAGE_KEY, nextIsDark ? "dark" : "light");
  }

  const toneClasses =
    variant === "graphite"
      ? `text-muted hover:bg-surface-subtle hover:text-foreground ${FOCUS_RING_CLASS}`
      : `text-muted hover:bg-surface-subtle hover:text-foreground ${FOCUS_RING_CLASS}`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className={[
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition",
        toneClasses,
        className,
      ].join(" ")}
    >
      <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
    </button>
  );
}
