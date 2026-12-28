---
name: Credify — Editorial Recruitment System
colors:
  # Primary & Brand Palette
  forest-green: "#285B49"
  forest-green-hover: "#1B4F3E"
  warm-ivory: "#F6F5EF"
  soft-sage: "#E5EDE6"
  muted-terracotta: "#C77C5D"
  deep-charcoal: "#252923"
  pure-white: "#FFFFFF"
  border-stone: "#E5E4DC"
  outline-strong: "#C4C8BF"
  secondary-text: "#686B64"

  # Dark Mode Palette
  dark-primary: "#82B6A0"
  dark-on-primary: "#002116"
  dark-primary-hover: "#9DD2BB"
  dark-primary-container: "#1B4F3E"
  dark-on-primary-container: "#E5EDE6"
  dark-secondary: "#E89877"
  dark-surface: "#191D17"
  dark-surface-elevated: "#252923"
  dark-surface-subtle: "#2E322B"
  dark-on-surface: "#F6F5EF"
  dark-on-surface-variant: "#A9ACA4"
  dark-outline: "#404944"
  dark-outline-strong: "#58605C"

  # Semantic Error / Status Colors
  light-error: "#BA1A1A"
  dark-error: "#FFB4AB"

typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 40px-54px
    fontWeight: "600"
    lineHeight: "1.15"
  body:
    fontFamily: Inter
    fontSize: 14px-16px
    fontWeight: "400"
    lineHeight: "1.5"
  mono:
    fontFamily: Red Hat Mono / monospace
    fontSize: 12px
    fontWeight: "500"

spacing:
  unit: 8px
  landing-max: 1200px
  app-max: 1280px
---

# Credify Design System & UI Specification

**Last Updated:** December 2026  
**Source Specification:** Editorial Recruitment System (`credify_design_system.md`)

---

## 1. Brand Identity & Color System

Credify uses an editorial recruitment visual system pairing **Forest Green** (`#285B49`) and **Warm Ivory** (`#F6F5EF`) grounds in light mode with **Warm Charcoal-Olive** (`#191D17` / `#252923`) and **Sage Green** (`#82B6A0`) in dark mode.

All UI colors flow from semantic CSS custom properties and Tailwind `@theme inline` tokens in [globals.css](file:///home/chandan/Desktop/Project/Credify/client/src/app/globals.css):

| Token                    | Light     | Dark      | Tailwind Utility              | Usage                                                 |
| :----------------------- | :-------- | :-------- | :---------------------------- | :---------------------------------------------------- |
| `--background`           | `#F6F5EF` | `#191D17` | `bg-background`               | Main page ground                                      |
| `--surface-elevated`     | `#FFFFFF` | `#252923` | `bg-surface`                  | Navigation bars, cards, inputs, modals                |
| `--surface-subtle`       | `#EFF2E8` | `#2E322B` | `bg-surface-subtle`           | Recessed containers, skeleton fills                   |
| `--primary`              | `#285B49` | `#82B6A0` | `bg-primary` / `text-primary` | Primary CTAs, active nav, focus rings, brand mark     |
| `--primary-hover`        | `#1B4F3E` | `#9DD2BB` | `hover:bg-primary-hover`      | Primary action hover                                  |
| `--primary-container`    | `#E5EDE6` | `#1B4F3E` | `bg-primary-container`        | Selected chips, subtle callouts, icon containers      |
| `--on-primary-container` | `#1B4F3E` | `#E5EDE6` | `text-on-primary-container`   | Text on sage containers                               |
| `--secondary`            | `#C77C5D` | `#E89877` | `text-secondary`              | Rationed small indicators (required markers, accents) |
| `--foreground`           | `#252923` | `#F6F5EF` | `text-foreground`             | Primary copy & headings                               |
| `--muted`                | `#686B64` | `#A9ACA4` | `text-muted`                  | Supporting metadata & timestamps                      |
| `--border`               | `#E5E4DC` | `#404944` | `border-border`               | 1px structural borders & dividers                     |
| `--border-strong`        | `#C4C8BF` | `#58605C` | `border-border-strong`        | Input & secondary button borders                      |

---

## 2. Theme Switching & Architecture

- Initial theme resolution and browser `theme-color` (`#F6F5EF` / `#191D17`) run in [layout.tsx](file:///home/chandan/Desktop/Project/Credify/client/src/app/layout.tsx) before hydration and update dynamically via [ThemeToggle.tsx](file:///home/chandan/Desktop/Project/Credify/client/src/components/ThemeToggle.tsx).
- Shared buttons, secondary controls, focus rings (`outline-primary`), and inputs live in [buttonStyles.ts](file:///home/chandan/Desktop/Project/Credify/client/src/components/ui/buttonStyles.ts).
- Brand marks in [Logo.tsx](file:///home/chandan/Desktop/Project/Credify/client/src/components/Logo.tsx) use Forest Green (`text-primary`) in light mode and Sage Green (`text-primary`) in dark mode, with `"Credify"` in `text-foreground`.
