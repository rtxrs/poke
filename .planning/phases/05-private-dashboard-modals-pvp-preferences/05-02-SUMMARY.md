---
phase: 05-private-dashboard-modals-pvp-preferences
plan: 02
subsystem: ui
tags: [metroui-v5, dialog, toast, vue3, raid-boss]

requires:
  - phase: 05-private-dashboard-modals-pvp-preferences
    provides: Migrated Metro UI modal templates with template refs in public/private.html
provides:
  - Metro.dialog.create() Vue bridge for all 5 private dashboard modals (public/scripts/private-vue.ts)
  - Metro.toast.create() feedback for clipboard copy, presets, and avatar preferences
  - Pure Metro UI v5 RaidBossSelector and MaxBossSelector templates
affects: [phase-06]

tech-stack:
  added: []
  patterns: [bindMetroDialog helper syncing Vue watch + nextTick + Metro.dialog.create/close + DOM restore onClose]

key-files:
  created: []
  modified:
    - public/scripts/private-vue.ts

key-decisions:
  - "Moved live Vue-rendered modal elements into Metro.dialog.create() on open and restored them to their original parent on close to keep Vue reactivity intact"

patterns-established:
  - "User feedback uses showToast() backed by Metro.toast.create()"

requirements-completed: [PMOD-01, PMOD-03]

duration: 2min
completed: 2026-12-16
---

# Phase 5 Plan 02: Metro.dialog, Metro.toast & Boss Selectors Summary

**Wired `Metro.dialog.create()` for all 5 Vue modals, added `Metro.toast.create()` notifications, and migrated `RaidBossSelector`/`MaxBossSelector` in `public/scripts/private-vue.ts`.**

## Performance

- **Duration:** ~2 min
- **Tasks:** 2
- **Files modified:** 1

## Accomplishments
- Migrated `RaidBossSelector` and `MaxBossSelector` templates to pure Metro UI v5 `card`, `d-flex flex-wrap gap-2`, and `bd-cyan border-2` selection states.
- Implemented `bindMetroDialog()` in `setup()` watching `selectedPokemon`, `showCleanupModal`, `showTrashModal`, `showTeamBuilderModal`, and `showAvatarModal` to open/close `Metro.dialog.create()` with clean DOM restoration and state sync.
- Added `showToast()` backed by `Metro.toast.create()` and wired it into `copyToClipboard`, `copyDuplicatesTrashString`, `applyTrashPreset`, and `saveAvatar`.
