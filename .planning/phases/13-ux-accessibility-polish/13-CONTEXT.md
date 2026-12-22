# Phase 13: UX & Accessibility Polish - Context

**Gathered:** 2026-12-22
**Status:** Ready for planning
**Source:** `/agency-ux-researcher` audit of commit `6b4e460` (desktop `1280×800` & mobile `390×844`)

<domain>
## Phase Boundary

Resolve all prioritized UX, WCAG 2.1 AA contrast, form accessibility, touch-target sizing, reactive Lite Mode toggling, and semantic/keyboard accessibility findings across the 5 pages (`index.html`, `login.html`, `register.html`, `health-check.html`, `private.html`) and shared partials (`header.html`, `subheader.html`) using pure Metro UI v5 classes with zero custom CSS files.

</domain>

<decisions>
## Implementation Decisions

### 1. Contrast Fixes (WCAG 2.1 AA >= 4.5:1)
- **D-01:** `public/register.html` footer link `Already have an account? Login`: replace `class="button link"` (`1.26:1` on dark card) with `class="fg-cyan text-bold"`, matching `public/login.html`.
- **D-02:** Auth primary submit buttons (`login.html` Credentials/Player ID forms, `register.html` form): use `button bg-cobalt fg-white w-100` instead of Metro `.button.primary` (`3.29:1` white-on-coral).
- **D-03:** Bright green status badges (`events.ts` countdown badges on `index.html`, `health-check.ts` `Success (no update)` badge on `health-check.html`, currently white on `rgb(0, 179, 0)` = `2.82:1`): switch text color to `fg-dark` on bright green backgrounds (`bg-green` / `bg-emerald`).

### 2. Form Accessibility
- **D-04:** `public/login.html` and `public/register.html`: add matching `id` attributes on all 6 `<input>` elements and `for="..."` on their `<label>` elements (`login-username`, `login-password`, `login-player-id`, `register-player-id`, `register-username`, `register-password`).
- **D-05:** Add `autocomplete` attributes: `autocomplete="username"` and `autocomplete="current-password"` on `login.html`; `autocomplete="username"` and `autocomplete="new-password"` on `register.html`.

### 3. Touch Target Sizing
- **D-06:** Bump small interactive controls to at least `32px` height/width using pure Metro UI v5 utility classes/inline dimensions where Metro forces smaller boxes:
  - `index.html`: `#expand-events-btn`, rarity `.info-btn` (`32×32px`), and `Show All` / `Show Less` footer buttons (`min-height: 32px`).
  - `login.html`: `Credentials` / `Player ID` tab links (`py-2` / `min-height: 32px`).
  - `header.html`: nav links and `#lite-mode-toggle` (`min-height: 32px` keeping uniform height & alignment across all header items).

### 4. Reactive Lite Mode Toggle
- **D-07:** `public/components/header.html`: add initial `aria-pressed="false"` on `#lite-mode-toggle`.
- **D-08:** `public/scripts/loadHeader.ts`: replace `window.location.reload()` on click with a reactive state update:
  - Toggle `localStorage.setItem('liteMode', ...)`, update `#lite-mode-toggle` visual state (`bg-amber fg-dark` + `#1d1d1d` vs default team color) and `aria-pressed`.
  - Toggle `d-none` on existing `<img>` elements (and attach/disconnect the `MutationObserver`).
  - Dispatch `window.dispatchEvent(new CustomEvent('litemode:changed', { detail: { enabled } }))`.
- **D-09:** `public/scripts/private-vue.ts` (and `public.ts` where `isLiteMode` is read at render time): listen for `litemode:changed` and update `isLiteMode.value = event.detail.enabled` so Vue cards, Mega-Evolved names, and boss selectors switch instantaneously without losing filters, scroll, or open modals.

### 5. Semantic Hierarchy, Copy & Keyboard Accessibility
- **D-10:** Ensure each page has a semantic `<h1>` heading (preserve visual sizing with Metro classes like `h4`/`h5` so layout doesn't bloat): `index.html` (visually-clean or header title), `login.html` (`Sign In` card header as `<h1 class="text-bold h4 m-0">`), `register.html` (`Create a Web Account` card header as `<h1 class="text-bold h4 m-0">`).
- **D-11:** Align accented terminology in `public/components/subheader.html`: `Pokemon` -> `Pokémon`, `Pokedex` -> `Pokédex`.
- **D-12:** Add `role="button"`, `tabindex="0"`, and `@keydown.enter.prevent` / `@keydown.space.prevent` on clickable non-button cards/pills in `public/scripts/private-vue.ts` (`GridComponent` Pokémon cards, `RaidBossSelector`, `MaxBossSelector`) and Pokédex cards in `public/private.html`.

### Existing Constraints (Carried Forward)
- Zero custom CSS files (`public/*.css` remains empty; no `<style>` tags).
- Dark-mode-only (`.dark-side`).
- Pure Metro UI v5 classes; inline styles only for dynamic/unavoidable Metro box-size overrides.
- Preserve existing APIs, MPA structure, and Vue 3 reactivity.

</decisions>

<specifics>
## Specific Ideas
- Keep the existing `loadHeader.ts` team color rules intact when toggling Lite Mode off (restore Team Instinct `#1d1d1d` vs Mystic/Valor `#ffffff` on `#lite-mode-toggle`).
- Verify every fix in headless Chromium across desktop `1280×800` and mobile `390×844` using the same audit script that surfaced the findings (`0` contrast failures on `index`, `login`, `register`, `health-check`; `0` unlabeled inputs; `0` horizontal overflow; live Lite Mode toggle without reload).

</specifics>

<deferred>
## Deferred Ideas
- Upgrading `private.html` modal dialogs to full focus-trap WCAG 2.2 compliance (already using Metro dialog + Escape close).
- Broad `aria-live` announcements for async leaderboard refreshes.

</deferred>

---

*Phase: 13-ux-accessibility-polish*
*Context gathered: 2026-12-22*
