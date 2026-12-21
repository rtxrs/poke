---
phase: 11-layout-optimization
plan: 01
subsystem: frontend-layout
tags: [layout, equal-height, horizontal-scroll, header, tabs, dark-mode]
requires:
  - phase: 10-dark-mode-only-contrast
    provides: Dark-mode-only baseline across all 5 pages
provides:
  - Equal-height desktop 3-column grid on public index.html with 70%/30% Column 1 split and natural mobile stacking
  - Horizontal scrollable RaidBossSelector and MaxBossSelector rows in Raid Team Builder
  - Uniform header nav item alignment with compact Lite pill toggle and working mobile collapse (d-flex-md)
  - Pixel-centered subheader tabs on desktop with safe mobile horizontal scroll
  - High-contrast dark-mode buttons across index.html and private.html (zero dim outline buttons remaining)
affects:
  - public/index.html
  - public/scripts/public.ts
  - public/scripts/private-vue.ts
  - public/components/header.html
  - public/components/subheader.html
  - public/private.html
requirements-completed: [OPT-01]
completed: 2026-12-21
---

# Phase 11 Plan 01: Layout Optimization Summary

Completed all 4 layout optimization targets with zero custom CSS files:

1. **Equal-height public 3-column grid (70%/30% Column 1):** Applied desktop viewport-filling equal-height columns (`calc(100vh - 96px)`, `min-height: 680px`) and `flex: 7 1 0` / `flex: 3 1 0` via `syncGridHeight()` in `public/scripts/public.ts` so desktop (`>= 992px`) renders pixel-equal columns (`788px` each, `ratio: 0.70`) while mobile (`< 992px`) stacks all 4 cards at natural full height.
2. **Horizontal scrollable boss lists:** Converted both `RaidBossSelector` and `MaxBossSelector` in `public/scripts/private-vue.ts` to `d-flex flex-nowrap gap-2 pb-2` with `overflow-x: auto; overflow-y: hidden;` and `flex-shrink: 0` on every boss card/pill.
3. **Uniform header & centered tabs:** Aligned all header nav items uniformly using `d-flex-md flex-align-center gap-2` (keeping mobile hamburger collapse intact) with `Lite` styled as a compact pill toggle (`button mini bg-steel fg-white border-radius-6 px-3`). Centered `.sub-header ul.h-menu` (`margin: 0 auto; width: max-content;`, exact center `720px` on `1440px`).
4. **Dark-mode button contrast:** Replaced all dim `outline` buttons in `public/index.html` and `public/private.html` (`0` remaining) with crisp `bg-cobalt fg-white` / `bg-steel fg-white`.
