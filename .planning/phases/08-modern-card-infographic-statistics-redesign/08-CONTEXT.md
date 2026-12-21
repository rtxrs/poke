# Phase 8: Modern Card, Infographic & Statistics Redesign - Context

**Gathered:** 2026-12-21
**Status:** Ready for planning

<domain>
## Phase Boundary

Redesign Pokémon cards, dashboard infographics, and the Statistics tab in `public/private.html` and `public/scripts/private-vue.ts` (plus Pokédex & Tools cards) into a modern, responsive Metro UI v5 dashboard layout while preserving all existing data fields, filters, sorting, dialogs, and interactions.

Requirement:
- **RED-01:** Modernize Pokémon cards, Character tab infographics, Statistics tab KPI/bento layout, Pokédex cards, and Tools cards using native Metro UI v5 visual components (`info-box`, `more-info-box`, `data-role="donut"`, `data-role="progress"`, `card`, `grid`/`row`/`cell-*`) with full desktop/tablet/mobile responsiveness and zero custom CSS files.

</domain>

<decisions>
## Implementation Decisions

### Visual Direction & Metro UI v5 Components
- Use **Metro UI v5 native visual components** (`info-box` / `more-info-box` KPI tiles, `data-role="donut"` or clean SVG/Metro rings, `data-role="progress"`, `card`, `badge`, `table`, and Metro color utilities) in a balanced responsive bento grid.
- **Pokémon Cards (`GridComponent` in Highlights & My Pokémon tab):**
  - Type-tinted visual header/accent using dynamic Pokémon type colors (`createBackgroundStyle`), crisp centered sprite, clear typography hierarchy (Pokémon name, CP badge, optional score), clean IV progress bar + IV% breakdown (`ATK/DEF/STA`), and organized badge/PvP rank strip.
  - **Responsive column density:** `cell-6 cell-sm-6 cell-md-4 cell-lg-3 cell-xl-2` (2 cards/row on mobile/sm, 3/row on md, 4/row on lg, 6/row on xl) with uniform card heights (`h-100`).
- **Character Tab Infographics:**
  - Modernize Trainer Summary (avatar ring, level/XP progress bar, and 6 stat KPI tiles using Metro `info-box` / `more-info-box` or crisp icon+value tiles) and Item Bag summary/expanded grid.
- **Statistics Tab (`#statistics-section`):**
  - Reorganize all 14 metrics/charts into a modern **KPI Hero Strip** at the top (e.g., Total Pokémon, Shiny Rate, Perfect/Nundo, PvP Ready) followed by a **responsive bento grid** (`cell-12 cell-md-6 cell-xl-4` / `cell-xl-8` as appropriate) using Metro UI progress bars, donut/ring infographics, and ranked tables.
  - Fix any visual edge cases (e.g., `NaN` capture year when `creationTimeMs` is string/missing, empty mega-evolved placeholder, light/dark contrast).
- **Pokédex & Tools Cards:**
  - Align Pokédex grid cards (`cell-6 cell-sm-4 cell-md-3 cell-lg-2` / `cell-xl-2`) and Tools tab cards (`cell-12 cell-md-6 cell-lg-4`) with the same modern Metro UI v5 visual language and consistent spacing.

### Custom CSS & Compatibility
- **Strict zero custom CSS files / `<style>` blocks:** Keep pure Metro UI v5 classes and utilities; allow inline `:style` only for data-driven dynamic values (Pokémon type colors/gradients, progress/ring percentages, sprite sizing).
- Preserve all existing Vue 3 bindings, element IDs, filters, sorting, modals (`Metro.dialog.create`), and interactions.

### Verification
- Verify in headless Chromium across desktop (`1440px`), tablet (`820px`), and mobile (`390px`) with zero horizontal overflow, clean dark/light theme rendering, and passing `pnpm tsc --noEmit`, `pnpm build`, and `pnpm test`.

</decisions>

<specifics>
## Specific Ideas

- Before planning/editing, inspect Metro UI v5 CDN `metro.css` / `metro.js` for exact `info-box`, `more-info-box`, `data-role="donut"`, `data-role="progress"`, and `cell-xl-*` class/API support so no invalid classes are used.

</specifics>

<deferred>
## Deferred Ideas

- Playwright E2E selector updates (`tests/private.spec.js`, `tests/visual.spec.js`) and visual snapshot regeneration remain deferred to v2.

</deferred>

---

*Phase: 08-modern-card-infographic-statistics-redesign*
*Context gathered: 2026-12-21*
