---
phase: 01-metro-ui-v5-foundation-csp-shared-navigation-shell
plan: 02
subsystem: ui
tags: [metroui-v5, appbar, h-menu, theme-switcher, lite-mode]

requires:
  - phase: 01-metro-ui-v5-foundation-csp-shared-navigation-shell
    provides: Metro UI v5 CDN CSS/icons/JS and CSP headers from Plan 01-01
provides:
  - Metro UI v5 sticky app-bar partial (public/components/header.html)
  - Metro UI v5 horizontal subheader menu (public/components/subheader.html)
  - Dynamic Metro.init(), team-colored app-bar, OS-aware theme toggle, and d-none Lite Mode in public/scripts/loadHeader.ts
affects: [phase-02, phase-03, phase-04, phase-05]

tech-stack:
  added: []
  patterns: [Metro.init() after innerHTML partial injection, .dark-side on <html>, d-none + MutationObserver for Lite Mode]

key-files:
  created: []
  modified:
    - public/components/header.html
    - public/components/subheader.html
    - public/scripts/loadHeader.ts

key-decisions:
  - "Applied team colors (bg-blue/bg-red/bg-amber) solely to #main-appbar while keeping body in standard Metro light/dark"
  - "Used Metro UI d-none class + MutationObserver for Lite Mode image hiding instead of custom .lite-mode CSS"

patterns-established:
  - "Dynamic HTML partials call window.Metro?.init() immediately after innerHTML injection"

requirements-completed: [FND-02, FND-03]

duration: 2min
completed: 2026-12-16
---

# Phase 1 Plan 02: Metro UI v5 Shared Navigation Shell, OS-Aware Theme Switcher & Lite Mode Summary

**Migrated `header.html` to Metro UI `appbar`, `subheader.html` to `h-menu`, and `loadHeader.ts` to dynamic `Metro.init()`, app-bar team colors, OS-aware `#theme-toggle`, and `d-none` Lite Mode.**

## Performance

- **Duration:** ~2 min
- **Tasks:** 3
- **Files modified:** 3

## Accomplishments
- Rewrote `public/components/header.html` as a sticky Metro UI v5 `data-role="appbar"` with `data-expand-point="md"` mobile collapse, `#lite-mode-toggle`, and compact `#theme-toggle` icon button.
- Rewrote `public/components/subheader.html` with `<ul class="h-menu">` preserving all 5 private dashboard section anchors.
- Refactored `public/scripts/loadHeader.ts` to call `window.Metro.init()` after partial injection, apply team classes (`bg-blue`, `bg-red`, `bg-amber`) only to `#main-appbar`, auto-detect OS dark mode (`matchMedia`) + persist `.dark-side` in `localStorage`, and implement Lite Mode via Metro `d-none` + `MutationObserver`.

## Verification
- `pnpm build` (`tsc && vite build`) — passed
- `pnpm test` (`vitest run`) — passed (4/4 tests in `tests/services.test.ts`)
- Grep checks confirmed `data-role="appbar"` in `header.html`, `class="h-menu"` in `subheader.html`, and `Metro.init`, `dark-side`, `matchMedia`, `d-none` in `loadHeader.ts`.

## Next Phase Readiness
- Phase 1 complete; ready for Phase 2 (`Auth & Health Check Pages`), Phase 3 (`Public Dashboard Migration`), and Phase 4 (`Private Dashboard Core & Inventory`).
