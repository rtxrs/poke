---
phase: 03-public-dashboard-migration
plan: 02
subsystem: ui
tags: [metroui-v5, events, table, dialog, cards]

requires:
  - phase: 01-metro-ui-v5-foundation-csp-shared-navigation-shell
    provides: Metro UI v5 CDN CSS/icons/JS
provides:
  - Pure Metro UI v5 compact events list, chronological expanded events table, and event detail modal (public/scripts/events.ts)
affects: [phase-06]

tech-stack:
  added: []
  patterns: [Metro UI table striped row-border for chronological events modal, Metro UI card + row/cell grid for event details]

key-files:
  created: []
  modified:
    - public/scripts/events.ts

key-decisions:
  - "Replaced horizontal timeline grid in #timeline-modal-backdrop with a chronological Metro UI striped table grouped Ongoing -> Upcoming"

patterns-established:
  - "Event detail layouts (Spotlight, Raid, Community Day, Generic) render using Metro UI card, row/cell, remark, and button primary"

requirements-completed: [PUB-03]

duration: 2min
completed: 2026-12-16
---

# Phase 3 Plan 02: Events List & Modals Metro UI v5 Migration Summary

**Migrated `public/scripts/events.ts` compact events list, chronological expanded events table modal, and event detail modals to pure Metro UI v5.**

## Performance

- **Duration:** ~2 min
- **Tasks:** 2
- **Files modified:** 1

## Accomplishments
- Updated `loadEvents()` to render Metro UI flex rows with status/countdown badges and `button small outline` toggle button.
- Replaced the horizontal timeline grid in `showTimelineModal()` with a chronological Metro UI `table striped row-border` (`Ongoing` first, then `Upcoming`) that opens `showEventDetailModal` on row click.
- Refactored `showEventDetailModal()` across Spotlight Hour, Raid Day/Battles, Community Day, and Generic layouts to use Metro UI `card`, `row`/`cell-*`, `remark`, `table striped`, and `button primary` with zero DaisyUI classes.
