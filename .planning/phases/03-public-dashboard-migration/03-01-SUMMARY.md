---
phase: 03-public-dashboard-migration
plan: 01
subsystem: ui
tags: [metroui-v5, public-dashboard, leaderboards, dialog, badges]

requires:
  - phase: 01-metro-ui-v5-foundation-csp-shared-navigation-shell
    provides: Metro UI v5 CDN CSS/icons/JS and shared sticky appbar
provides:
  - Pure Metro UI v5 3-column public dashboard (public/index.html)
  - Metro UI d-none row expansion controller (public/scripts/rankings.ts)
  - Native <dialog> modals, Metro UI badges, and leaderboard renderer (public/scripts/public.ts)
affects: [phase-06]

tech-stack:
  added: []
  patterns: [Metro UI row + cell-12 cell-lg-4 grid, native <dialog> showModal/close with Metro card, d-none row collapse]

key-files:
  created: []
  modified:
    - public/index.html
    - public/scripts/rankings.ts
    - public/scripts/public.ts

key-decisions:
  - "Used native <dialog> showModal()/close() styled with Metro UI card/table/progress classes for reliable Esc and backdrop closing"
  - "Replaced CSS .expanded height toggling with JS d-none toggling on tbody rows beyond index 10"

patterns-established:
  - "Mobile-hidden table columns use Metro UI d-none d-table-cell-md"

requirements-completed: [PUB-01, PUB-02]

duration: 3min
completed: 2026-12-16
---

# Phase 3 Plan 01: Public Dashboard & Leaderboards Metro UI v5 Migration Summary

**Migrated `public/index.html`, `public/scripts/rankings.ts`, and `public/scripts/public.ts` to a pure Metro UI v5 3-column grid, striped tables, semantic badges, and native `<dialog>` modals.**

## Performance

- **Duration:** ~3 min
- **Tasks:** 3
- **Files modified:** 3

## Accomplishments
- Removed `/main.css`, `style-base.css`, `style-public.css`, and DaisyUI modal classes from `public/index.html`, replacing them with Metro UI `row` / `cell-12 cell-lg-4`, `card`, `table striped row-hover compact`, `data-role="activity"`, and native `<dialog>` shells.
- Updated `public/scripts/rankings.ts` to expand/collapse leaderboard rows beyond index 10 using Metro UI `d-none`.
- Refactored `public/scripts/public.ts` to use `showModal()`/`close()`, Metro UI color badges in `generateBadges`, Metro IV progress bars, player highlight cards, and `d-none d-table-cell-md` columns.
