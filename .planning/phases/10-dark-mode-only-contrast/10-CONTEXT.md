# Phase 10: Dark Mode Only & Contrast Optimization - Context

**Gathered:** 2026-12-21
**Status:** Ready for planning

<domain>
## Phase Boundary

Remove light mode entirely so the entire `poke` application runs in **dark mode only** (`<html lang="en" class="dark-side">`), remove the `#theme-toggle` button and OS-preference switching scripts, and optimize background-to-text contrast across all 5 HTML pages, shared header/subheader, modals, cards, infographics, tables, and badges using pure Metro UI v5 dark utilities.

Requirement:
- **DRK-01:** Entire application renders exclusively in Metro UI v5 dark mode (`.dark-side`) with `#theme-toggle` removed and all text/background contrast verified crisp across all 5 pages, private tabs, and modals using zero custom CSS files.

</domain>

<decisions>
## Implementation Decisions

### 1. Dark Mode Only (Remove Light Mode)
- Add `class="dark-side"` directly to `<html lang="en" class="dark-side">` on all 5 pages (`index.html`, `private.html`, `login.html`, `register.html`, `health-check.html`).
- Remove the inline OS `matchMedia` / `localStorage.getItem('theme')` theme-detection `<script>` block from all 5 HTML `<head>` sections.
- Remove the `#theme-toggle` button from `public/components/header.html` and remove theme-toggle / light-mode switching logic from `public/scripts/loadHeader.ts` (keep `document.documentElement.classList.add('dark-side')` and `document.body.setAttribute('data-theme', 'dark')`).

### 2. Full Dark-Mode Contrast Optimization
- Audit and tune contrast across **all surfaces**:
  - **Shared Shell:** Header app-bar, team color accents (Mystic `bg-blue fg-white`, Valor `bg-red fg-white`, Instinct `bg-amber fg-dark`), subheader tabs (`bg-cobalt fg-white` active, readable light text inactive).
  - **Public Dashboard (`index.html`, `public.ts`, `events.ts`, `rankings.ts`):** Cards, tables, event rows, badges, rarity pills, and native `<dialog>` modals.
  - **Auth & Health Check (`login.html`, `register.html`, `health-check.html`, `health-check.ts`):** Forms, tabs, cards, hash badges, and remarks.
  - **Private Dashboard (`private.html`, `private-vue.ts`):** Pokémon cards (especially text over type-tinted backgrounds & CP badges), Trainer Summary KPIs, Item Bag, Pokédex, Statistics hero tiles + 14 bento charts/donuts (ensuring donut inner circles use dark surface background with crisp white text, no light-on-light or dark-on-dark badges), Tools cards, and all 5 `Metro.dialog.create()` modals.
- Replace low-contrast `fg-dark` on dark surfaces or `bg-white`/`bg-light` leftovers with Metro UI v5 dark-mode-friendly classes (`bg-dark`, `fg-white`, `fg-light`, `fg-gray` where readable, `bg-amber fg-dark`, `bg-yellow fg-dark`, `bg-cyan fg-dark`, `bg-cobalt fg-white`).

### 3. Styling Constraint & Verification
- Keep strict zero custom CSS files / `<style>` blocks.
- Verify with Playwright dark-mode screenshots across `index.html`, `login.html`, `health-check.html`, and all 5 private dashboard tabs + modals, plus `pnpm tsc --noEmit`, `pnpm build`, and `pnpm test`.

</decisions>

<specifics>
## Specific Ideas

- Watch out for Metro UI v5 `.bg-default` inside dark mode donuts and autocomplete dropdowns — verify computed `backgroundColor` and `color` in Playwright so no white text lands on white or dark text lands on dark.

</specifics>

<deferred>
## Deferred Ideas

- Re-introducing a properly contrast-tested light mode toggle is deferred to a future milestone.

</deferred>

---

*Phase: 10-dark-mode-only-contrast*
*Context gathered: 2026-12-21*
