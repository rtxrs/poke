---
phase: 05-private-dashboard-modals-pvp-preferences
plan: 01
subsystem: ui
tags: [metroui-v5, modals, vue3, private-dashboard]

requires:
  - phase: 04-private-dashboard-core-inventory
    provides: Migrated private.html core activeTab sections
provides:
  - Removal of all legacy CSS links from public/private.html
  - Deduplicated and Metro UI v5 migrated modal templates (pokemonModalRef, cleanupModalRef, trashModalRef, teamBuilderModalRef, avatarModalRef)
affects: [05-02, phase-06]

tech-stack:
  added: []
  patterns: [Hidden Vue modal host (d-none) with template refs mounted into Metro.dialog.create()]

key-files:
  created: []
  modified:
    - public/private.html

key-decisions:
  - "Deduplicated Cleanup and Trash modals into a single modal each and wrapped all 5 modal templates in a d-none Vue host for Metro.dialog.create()"

patterns-established:
  - "All 5 HTML pages (index, private, login, register, health-check) now have zero legacy CSS <link> tags"

requirements-completed: [PMOD-01, PMOD-02]

duration: 3min
completed: 2026-12-16
---

# Phase 5 Plan 01: Private Dashboard Modals & Legacy CSS Link Removal Summary

**Removed `/main.css`, `style-base.css`, and `style-private.css` from `public/private.html`, deduplicated Cleanup/Trash modals, and migrated all 5 modals to pure Metro UI v5.**

## Performance

- **Duration:** ~3 min
- **Tasks:** 3
- **Files modified:** 1

## Accomplishments
- Removed the 3 remaining legacy CSS links and `dashboard-private` class from `public/private.html`, replacing the loading spinner with Metro UI `data-role="activity" data-type="ring"`.
- Consolidated duplicate Cleanup and Trash modal blocks into single Metro UI templates (`cleanupModalRef`, `trashModalRef`) preserving all search, accordion, preset, and threshold bindings.
- Migrated Pokémon Detail (`pokemonModalRef`), Team Builder (`teamBuilderModalRef`), and Avatar Selection (`avatarModalRef`) modals to pure Metro UI v5 inside a hidden `d-none` Vue host.
