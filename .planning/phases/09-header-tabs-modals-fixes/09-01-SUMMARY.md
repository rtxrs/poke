---
phase: 09-header-tabs-modals-fixes
plan: 01
subsystem: frontend-navigation-modals
tags: [header, tabs, modals, metro-ui-v5, bugfix]
requires:
  - phase: 08-modern-card-infographic-statistics-redesign
    provides: Modernized cards and statistics layout
provides:
  - Valid Metro UI v5 header app-bar with correct Metro.init() ordering
  - Scrollable mobile subheader tabs with high-contrast bg-cobalt active pill highlight
  - Working, centered, responsive Metro.dialog.create() modals (all 5 private modals) with close X & footer Close button
  - Centered, viewport-safe public index.html <dialog> modals
affects:
  - public/components/header.html
  - public/components/subheader.html
  - public/scripts/loadHeader.ts
  - public/private.html
  - public/scripts/private-vue.ts
  - public/index.html
requirements-completed: [FIX-01]
completed: 2026-12-21
---

# Phase 9 Plan 01: Header, Tabs & Modals Fixes Summary

Fixed every broken interaction found in both local Playwright diagnostics and the read-only production audit on `https://poke.global-desk.top`:

1. **Public `<dialog>` modals stuck at `(0, 0)`** (`public/index.html`): Centered both `#modal-backdrop` and `#timeline-modal-backdrop` with `position: fixed; inset: 0; margin: auto; max-width: min(..., calc(100vw - 24px))` and replaced invalid `flat-button` on `#timeline-modal-close-btn`.
2. **Private `Metro.dialog.create()` completely broken** (`public/scripts/private-vue.ts`, `public/private.html`):
   - Passing a raw `HTMLElement` as `content` broke Metro UI v5's `setContent()`, aborting dialog creation before `.closer` or `.dialog-actions` could render. Switched to `content: '<div class="poke-modal-mount"></div>'` + DOM append into `.poke-modal-mount` + `plugin.setPosition()`.
   - Replaced bogus default `OK/Cancel/Help` buttons with `defaultActions: false` and `customButtons: [{ text: 'Close', cls: 'js-dialog-close outline' }]`.
   - Moved `v-if` inside stable non-conditional `<div ref="...ModalRef">` wrappers for all 5 modals so close/reopen never detaches Vue anchors.
   - Guarded null-unsafe `selectedPokemon.heightM.toFixed(2)`, `weightKg.toFixed(2)`, and `calculateDps()` `.toFixed(2)` calls.
   - Made modal widths responsive (`Math.min(width, Math.max(300, window.innerWidth - 24))`).
3. **Header & Subheader Tabs** (`public/components/header.html`, `public/components/subheader.html`, `public/scripts/loadHeader.ts`, `public/scripts/private-vue.ts`):
   - Ordered `authStatus` / `setLinkVisibility` / team accent *before* `Metro.init()`.
   - Removed non-existent `flat-button` / `nav-link` classes.
   - Added mobile horizontal scrolling (`overflow flex-nowrap`) to `.sub-header` and fixed active tab pill highlight using valid `bg-cobalt fg-white text-bold` (`rgb(0, 72, 173)` on `#fff`).
