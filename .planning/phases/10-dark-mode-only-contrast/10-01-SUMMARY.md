---
phase: 10-dark-mode-only-contrast
plan: 01
subsystem: frontend-theme-contrast
tags: [dark-mode, contrast, metro-ui-v5]
requires:
  - phase: 09-header-tabs-modals-fixes
    provides: Working header, active tabs, and Metro.dialog.create() modals
provides:
  - Dark-mode-only application (<html lang="en" class="dark-side">) across all 5 HTML pages
  - Removed #theme-toggle button and OS prefers-color-scheme auto-detect scripts
  - Fixed dark-mode contrast on SVG badges, card sprite headers, modal banners, progress bars, and action buttons
affects:
  - public/index.html
  - public/private.html
  - public/login.html
  - public/register.html
  - public/health-check.html
  - public/components/header.html
  - public/scripts/loadHeader.ts
  - public/scripts/public.ts
  - public/scripts/events.ts
  - public/scripts/private-vue.ts
requirements-completed: [DRK-01]
completed: 2026-12-21
---

# Phase 10 Plan 01: Dark Mode Only & Contrast Optimization Summary

Removed light mode completely so the entire `poke` frontend renders exclusively in Metro UI v5 dark mode (`.dark-side`) with crisp contrast across all pages, cards, infographics, and modals.

## Accomplishments

- Added `class="dark-side"` directly on `<html>` across all 5 HTML pages and removed OS `prefers-color-scheme` detection scripts.
- Removed `#theme-toggle` from `public/components/header.html` and replaced theme-switching code in `public/scripts/loadHeader.ts` with unconditional dark-mode enforcement.
- Replaced hardcoded `fill="black"` on `mighty`/`zeroIv` SVG icons with `fill="currentColor"` (`bg-steel fg-white` / `bg-gray fg-dark`).
- Upgraded `public/scripts/public.ts` IV progress bar from invalid `bg-lightGray` to Metro UI v5 `.progress-component`.
- Tuned dark-mode pill/surface contrast: `bg-cobalt fg-white` on Pokémon card `CP` badges, modal `Close` button, and public events `Show All` button; `bg-steel fg-white` on Nundo badge/bar; `bg-dark fg-white` fallback on Pokémon/Pokédex sprite headers and modal banner so white text never sits on a white surface.
