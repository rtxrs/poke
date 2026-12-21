# Phase 9: Header, Tabs & Modals Fixes + Production Verification - Context

**Gathered:** 2026-12-21
**Status:** Ready for planning

<domain>
## Phase Boundary

Fix functional and layout issues across the shared **Header**, **Dashboard Subheader Tabs**, and **All Modals** (both Private Dashboard `Metro.dialog.create()` dialogs and Public `index.html` `<dialog>` modals), and run a read-only verification against the live production deployment plus full local production-build verification.

Requirement:
- **FIX-01:** Header/mobile app-bar, subheader tabs (with clear active state + responsive overflow), all Private Dashboard `Metro.dialog.create()` modals, and Public `index.html` `<dialog>` modals work reliably across desktop and mobile with zero console errors, verified on local production build and live production.

</domain>

<decisions>
## Implementation Decisions

### 1. Header & Mobile Menu (`public/components/header.html`, `public/scripts/loadHeader.ts`)
- Fix `Metro.init()` timing vs `setLinkVisibility` / `authStatus` and ensure the Metro UI v5 `app-bar` hamburger toggle, brand title, team color accent, Lite Mode toggle, and Theme toggle work reliably on desktop and mobile (`390px`).
- Ensure the header remains clean, non-overlapping, and properly positioned across all 5 pages.

### 2. Dashboard Subheader Tabs (`public/components/subheader.html`, `public/scripts/private-vue.ts`, `public/scripts/loadHeader.ts`)
- Use Metro UI v5 native tabs/pills styling in `.sub-header` with a clear, unmistakable active tab highlight (`primary` / `active` class synced on load, click, and `hashchange`).
- Make the tab bar cleanly scrollable/responsive on narrow mobile viewports (`390px`) without wrapping awkwardly or overflowing the page.

### 3. All Modals (`public/private.html`, `public/scripts/private-vue.ts`, `public/index.html`)
- **Private Dashboard Modals (`Metro.dialog.create`):**
  - Fix the Vue `v-if` + `ref` detachment bug in `bindMetroDialog`: move `v-if` *inside* stable non-conditional `<div ref="...ModalRef">` wrapper elements (or clone/render safely) so detaching/re-attaching content into `Metro.dialog.create()` never breaks Vue reactivity or prevents reopening.
  - Fix null-unsafe `.toFixed(2)` calls (`selectedPokemon.heightM`, `selectedPokemon.weightKg`, DPS values) that crash the Pokémon detail modal.
  - Ensure all 5 modals (Pokémon Detail, Cleanup, Trash String Generator, Raid Team Builder, Avatar Selector) open, close via X / backdrop / Escape, and reopen cleanly on both desktop (`1440px`) and mobile (`390px`, responsive dialog width).
- **Public Dashboard Modals (`public/index.html`, `public/scripts/public.ts`, `public/scripts/events.ts`):**
  - Verify and fix `#modal-backdrop` (player detail, rarity info, event detail) and `#timeline-modal-backdrop` (expanded chronological events) so they open, scroll, center, and close cleanly on desktop and mobile.

### 4. Production Verification
- Perform a read-only check (`curl` / Playwright) against the live production deployment (or `34.53.125.33` if reachable) to observe current production issues, plus full local `dist/server.js` Playwright verification across desktop and mobile after fixes.

</decisions>

<specifics>
## Specific Ideas

- Keep strict zero custom CSS files / `<style>` blocks; use pure Metro UI v5 classes and `Metro.dialog.create()`.

</specifics>

<deferred>
## Deferred Ideas

- Playwright E2E test suite selector updates (`tests/private.spec.js`, `tests/visual.spec.js`) remain deferred to v2.

</deferred>

---

*Phase: 09-header-tabs-modals-fixes*
*Context gathered: 2026-12-21*
