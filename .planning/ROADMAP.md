# Roadmap: Poke — Metro UI v5 Frontend Migration

## Overview

This 6-phase vertical-slice roadmap migrates the entire `poke` multi-page frontend (`index.html`, `private.html`, `login.html`, `register.html`, `health-check.html`, and shared header/subheader partials) to **Metro UI v5** (`https://cdn.metroui.org.ua`) with zero custom CSS files, OS-aware light/dark theme switching, and full preservation of existing Express APIs and TypeScript/Vue 3 client logic.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

- [x] **Phase 1: Metro UI v5 Foundation, CSP & Shared Navigation Shell** - Configure Express CSP for `cdn.metroui.org.ua`, OS auto-detect + theme switcher, Vite build inputs, and Metro UI header/subheader partials
- [x] **Phase 2: Auth & Health Check Pages** - Migrate `login.html`, `register.html`, and `health-check.html` to pure Metro UI v5 components
- [x] **Phase 3: Public Dashboard Migration** - Migrate `index.html` global leaderboards, player detail modals, and live events/raids/max battles to pure Metro UI v5
- [x] **Phase 4: Private Dashboard Core & Inventory** - Migrate `private.html` shell, search/filter controls, tabs, and Pokémon inventory cards to pure Metro UI v5
- [x] **Phase 5: Private Dashboard Modals, PvP & Preferences** - Migrate detail dialogs, PvP rank tables, user preferences switches, and action toasts in `private.html`
- [x] **Phase 6: Legacy CSS, Tailwind/DaisyUI & Prototype Cleanup** - Delete all 10 custom CSS files, remove Tailwind/DaisyUI and `src/App.vue`, and verify clean `pnpm build` and `pnpm test`
- [x] **Phase 7: Layout & Grid Correction** - Fix overlaps and grid misuse across all pages using only Metro UI v5 grid/utilities/components, verified with responsive screenshots
- [x] **Phase 8: Modern Card, Infographic & Statistics Redesign** - Redesign Pokémon cards, Character infographics, Statistics bento grid, Pokédex, and Tools cards using native Metro UI v5 components and responsive breakpoints
- [x] **Phase 9: Header, Tabs & Modals Fixes** - Fix shared app-bar header/mobile menu, subheader active tabs, all Private & Public modals, and verify against production
- [x] **Phase 10: Dark Mode Only & Contrast Optimization** - Remove light mode and `#theme-toggle`, enforce `.dark-side` across all 5 pages, and optimize text/background contrast everywhere using pure Metro UI v5
- [x] **Phase 11: Layout Optimization** - Equal-height public 3-column grid (70%/30% Col 1), horizontal scrollable Raid/Max boss selectors, aligned header & centered tabs, and dark-mode button/layout audit
- [x] **Phase 12: Team Contrast, Pokédex Header & Type Colors** - Fix Instinct yellow header font contrast, move Pokédex toggle to upper-right header, and restore single-type & Pokédex element colors
- [x] **Phase 13: UX & Accessibility Polish** - Fix WCAG AA contrast, form labels/autocomplete, 32px+ touch targets, reactive Lite Mode toggle (no reload), heading/copy consistency, and keyboard accessibility
- [x] **Phase 14: amCharts 4 Serpentine Events Timeline** - Replace expanded events table with a dark-themed, mobile-friendly amCharts 4 Serpentine Timeline Chart (with Chart/List toggle and click-to-detail)
- [x] **Phase 15: Adaptive Events Timeline (Gantt + Vertical Timeline)** - Replace SerpentineChart with an adaptive Horizontal Gantt (`am4charts.XYChart`, landscape) + Vertical Timeline cards (portrait), one row per event, `+30d` / `Show All` toggle, and complete inline details
- [x] **Phase 16: Repo Cleanup & Simplification** - Execute `/ponytail-audit` cuts: delete dead scripts, drop `node-fetch`/`uuid`/`ts-node`, and deduplicate shared helpers into `utils.ts`

## Phase Details

### Phase 1: Metro UI v5 Foundation, CSP & Shared Navigation Shell
**Goal**: Establish Metro UI v5 CDN delivery, Express CSP headers, OS-aware theme switching, Vite multi-page inputs, and shared Metro UI navigation partials across all 5 pages.
**Mode:** mvp
**UI hint**: yes
**Depends on**: Nothing (first phase)
**Requirements**: [FND-01, FND-02, FND-03, FND-04]
**Success Criteria** (what must be TRUE):
  1. Browser loads Metro UI v5 CSS, icons, and JS from `https://cdn.metroui.org.ua/current/` on all pages with zero CSP console errors.
  2. Shared header and subheader (`public/components/header.html`, `public/components/subheader.html`, `public/scripts/loadHeader.ts`) render as Metro UI v5 app-bar/navigation components with working auth/session links.
  3. First-time visitors automatically get `.dark-side` when OS prefers dark mode, and toggling the Metro UI theme switcher updates the theme immediately and persists across page reloads.
  4. `public/health-check.html` is included in `vite.config.ts` `rollupOptions.input`.
**Plans**: 2 plans

Plans:
- [x] 01-01: Express CSP, Vite multi-page config & Metro UI v5 CDN injection
- [x] 01-02: Metro UI v5 shared navigation shell, OS-aware theme switcher & Lite Mode

### Phase 2: Auth & Health Check Pages
**Goal**: Migrate `public/login.html`, `public/register.html`, and `public/health-check.html` to pure Metro UI v5 with zero custom CSS.
**Mode:** mvp
**UI hint**: yes
**Depends on**: Phase 1
**Requirements**: [AUTH-01, AUTH-02, AUTH-03]
**Success Criteria** (what must be TRUE):
  1. `public/login.html` renders Metro UI v5 inputs, buttons, and error alerts, and authenticates users via `/auth/login`.
  2. `public/register.html` renders Metro UI v5 form controls and validation feedback, and registers accounts via `/auth/register`.
  3. `public/health-check.html` displays sync status, timestamps, and service health using Metro UI v5 cards, badges, and tables driven by `public/scripts/health-check.ts`.
**Plans**: 2 plans

Plans:
- [x] 02-01: Migrate login.html, login.ts, and register.html to Metro UI v5
- [x] 02-02: Migrate health-check.html and health-check.ts to Metro UI v5

### Phase 3: Public Dashboard Migration
**Goal**: Migrate `public/index.html` and its DOM-rendering scripts (`public.ts`, `events.ts`, `rankings.ts`) to pure Metro UI v5 components.
**Mode:** mvp
**UI hint**: yes
**Depends on**: Phase 1
**Requirements**: [PUB-01, PUB-02, PUB-03]
**Success Criteria** (what must be TRUE):
  1. Global leaderboards (Strongest, Rarest, Recent) render cleanly in Metro UI v5 tabs, cards/grids, and badges.
  2. Clicking a player opens a Metro UI v5 dialog/panel displaying their public Pokémon entries without custom CSS.
  3. Live events, Raid Bosses, and Max Battles render using Metro UI v5 layout, card, and badge components.
**Plans**: 2 plans

Plans:
- [x] 03-01: Migrate index.html, rankings.ts, and public.ts to Metro UI v5
- [x] 03-02: Migrate events.ts compact list, chronological modal table, and detail modal to Metro UI v5

### Phase 4: Private Dashboard Core & Inventory
**Goal**: Migrate the `public/private.html` shell, toolbar, filter/sort controls, view tabs, and Pokémon inventory cards to pure Metro UI v5 while keeping Vue 3 reactivity intact.
**Mode:** mvp
**UI hint**: yes
**Depends on**: Phase 1
**Requirements**: [PRIV-01, PRIV-02, PRIV-03]
**Success Criteria** (what must be TRUE):
  1. Summary stats, search input, filter/sort controls, and view toggles in `public/private.html` use pure Metro UI v5 controls bound to `public/scripts/private-vue.ts`.
  2. Pokémon inventory cards display CP, IVs, shiny/shadow/costume/lucky indicators, and type tags using only Metro UI v5 utility/component classes.
  3. Navigation between Pokémon storage, PvP rankings, Raid counters, and Pokédex/checklist views uses Metro UI v5 tabs/navigation without breaking Vue state.
**Plans**: 2 plans

Plans:
- [x] 04-01: Migrate private.html core activeTab sections and floating controls to Metro UI v5
- [x] 04-02: Migrate private-vue.ts GridComponent, badges, and type backgrounds to Metro UI v5

### Phase 5: Private Dashboard Modals, PvP & Preferences
**Goal**: Migrate all interactive dialogs, PvP rank tables, user preference controls, and toast notifications in `public/private.html` to pure Metro UI v5.
**Mode:** mvp
**UI hint**: yes
**Depends on**: Phase 4
**Requirements**: [PMOD-01, PMOD-02, PMOD-03]
**Success Criteria** (what must be TRUE):
  1. Pokémon detail dialogs display moves, IV breakdowns, `pvp-worker.ts` league rankings, and counters using Metro UI v5 dialogs, tables, and progress bars.
  2. Dashboard preferences use Metro UI v5 switches/inputs and persist via `/api/user/preferences`.
  3. User actions (sync/refresh, copy search strings, filter presets) trigger Metro UI v5 buttons, dropdowns, and toast notifications.
**Plans**: 2 plans

Plans:
- [x] 05-01: Remove legacy CSS links and migrate all 5 modals in private.html to Metro UI v5
- [x] 05-02: Wire Metro.dialog.create(), Metro.toast.create(), and boss selectors in private-vue.ts

### Phase 6: Legacy CSS, Tailwind/DaisyUI & Prototype Cleanup
**Goal**: Remove all 10 legacy custom CSS files, uninstall Tailwind/DaisyUI, delete `src/App.vue`, and verify clean TypeScript/Vite builds and Vitest unit tests.
**Mode:** mvp
**UI hint**: yes
**Depends on**: Phase 2, Phase 3, Phase 5
**Requirements**: [CLN-01, CLN-02, CLN-03]
**Success Criteria** (what must be TRUE):
  1. All 10 legacy CSS files in `public/` (`main.css`, `style*.css`) are deleted and no HTML/TS file references them.
  2. `tailwindcss`, `@tailwindcss/vite`, `daisyui`, and `src/App.vue` are removed from `package.json`, `vite.config.ts`, and `src/`.
  3. `pnpm build` (`tsc && vite build`) and `pnpm test` (Vitest) exit 0 with no missing asset or CSS errors.
**Plans**: 1 plan

Plans:
- [x] 06-01-PLAN.md — Delete all 10 legacy CSS files, remove Tailwind/DaisyUI/@vitejs/plugin-vue & src/App.vue, clean vite.config.ts, and verify build, tests, and production server HTTP smoke check

### Phase 7: Layout & Grid Correction
**Goal**: Eliminate overlaps and grid violations on all pages using pure Metro UI v5 (no custom CSS).
**Depends on**: Phase 6
**Requirements**: [LAY-01]
**Plans**: 1 plan

Plans:
- [x] 07-01-PLAN.md — Class audit, baseline screenshots, Metro grid fixes, responsive re-verification

### Phase 8: Modern Card, Infographic & Statistics Redesign
**Goal**: Redesign Pokémon cards, Character tab infographics, Statistics tab bento layout, and Pokédex/Tools cards using native Metro UI v5 visual components and responsive breakpoints with zero custom CSS.
**Depends on**: Phase 7
**Requirements**: [RED-01]
**Plans**: 2 plans

Plans:
- [x] 08-01-PLAN.md — Redesign GridComponent Pokémon cards, Character tab infographics, Pokédex cards, and Tools cards
- [x] 08-02-PLAN.md — Redesign Statistics tab KPI hero strip + bento grid, fix capture year NaN, and verify across desktop/tablet/mobile + dark mode

### Phase 9: Header, Tabs & Modals Fixes
**Goal**: Fix shared header/mobile menu, subheader active tab state & mobile responsiveness, all Private & Public modals, and verify against production.
**Depends on**: Phase 8
**Requirements**: [FIX-01]
**Plans**: 1 plan

Plans:
- [x] 09-01-PLAN.md — Fix header/mobile menu, subheader active tabs, all Private & Public modals, and verify interactively in Playwright

### Phase 10: Dark Mode Only & Contrast Optimization
**Goal**: Force dark mode exclusively across all 5 pages, remove `#theme-toggle`/light mode switching, and optimize dark-mode text/background contrast everywhere using pure Metro UI v5.
**Depends on**: Phase 9
**Requirements**: [DRK-01]
**Plans**: 1 plan

Plans:
- [x] 10-01-PLAN.md — Enforce dark-side on all 5 pages, remove #theme-toggle, optimize dark contrast, and verify visually in Playwright

### Phase 11: Layout Optimization
**Goal**: Equal-height public 3-column grid (70%/30% Col 1), horizontal scrollable Raid/Max boss lists, uniform header nav + centered subheader tabs, and secondary dark-mode layout cleanup.
**Depends on**: Phase 10
**Requirements**: [OPT-01]
**Plans**: 1 plan

Plans:
- [x] 11-01-PLAN.md — Equal-height public 3-col grid (70/30 Col 1), horizontal scrollable boss lists, aligned header & centered tabs, dark button contrast

### Phase 12: Team Contrast, Pokédex Header & Type Colors
**Goal**: Fix Team Instinct header font contrast, place Pokédex Normal/Completionist toggle in upper-right header, and fix black single-type/Pokédex card backgrounds.
**Depends on**: Phase 11
**Requirements**: [POL-01]
**Plans**: 1 plan

Plans:
- [x] 12-01 — Fix Team Instinct header/tab contrast, move Pokédex toggle to upper-right header, restore single-type & Pokédex element colors

### Phase 13: UX & Accessibility Polish
**Goal**: Resolve `/agency-ux-researcher` audit findings across all 5 pages and shared partials (contrast, form accessibility, 32px+ touch targets, reactive Lite Mode without reload, semantics & keyboard access) using pure Metro UI v5.
**Depends on**: Phase 12
**Requirements**: [UX-01]
**Plans**: 1 plan

Plans:
- [x] 13-01-PLAN.md — Contrast fixes, form labels/autocomplete, 32px+ touch targets, reactive Lite Mode toggle, h1/copy/keyboard accessibility

### Phase 14: amCharts 4 Serpentine Events Timeline
**Goal**: Implement a dark-themed, mobile-friendly amCharts 4 Serpentine Timeline Chart inside the expanded Current & Upcoming Events modal with Chart/List toggle, all ongoing & upcoming events, and click-to-detail.
**Depends on**: Phase 13
**Requirements**: [EVT-01]
**Plans**: 1 plan

Plans:
- [x] 14-01-PLAN.md — CSP & amCharts 4 CDN, Chart/List toggle, SerpentineChart implementation, mobile sizing & cleanup

### Phase 15: Adaptive Events Timeline (Gantt + Vertical Timeline)
**Goal**: Replace the cramped SerpentineChart with an adaptive Horizontal Gantt (`am4charts.XYChart`) in landscape and Vertical Chronological Timeline cards in portrait, one row per event, inline details, and `+30d` / `Show All` window toggle.
**Depends on**: Phase 14
**Requirements**: [EVT-02]
**Plans**: 1 plan

Plans:
- [x] 15-01-PLAN.md — Drop unused plugins, add `+30d`/`Show All` toggle, adaptive Gantt (`XYChart`) + Vertical Timeline cards, Playwright verify

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Metro UI v5 Foundation, CSP & Shared Navigation Shell | 2/2 | Complete | 2026-12-16 |
| 2. Auth & Health Check Pages | 2/2 | Complete | 2026-12-16 |
| 3. Public Dashboard Migration | 2/2 | Complete | 2026-12-16 |
| 4. Private Dashboard Core & Inventory | 2/2 | Complete | 2026-12-16 |
| 5. Private Dashboard Modals, PvP & Preferences | 2/2 | Complete | 2026-12-16 |
| 6. Legacy CSS, Tailwind/DaisyUI & Prototype Cleanup | 1/1 | Complete | 2026-12-16 |
| 7. Layout & Grid Correction | 1/1 | Complete | 2026-12-17 |
| 8. Modern Card, Infographic & Statistics Redesign | 2/2 | Complete | 2026-12-21 |
| 9. Header, Tabs & Modals Fixes | 1/1 | Complete | 2026-12-21 |
| 10. Dark Mode Only & Contrast Optimization | 1/1 | Complete | 2026-12-21 |
| 11. Layout Optimization | 1/1 | Complete | 2026-12-21 |
| 12. Team Contrast, Pokédex Header & Type Colors | 1/1 | Complete | 2026-12-22 |
| 13. UX & Accessibility Polish | 1/1 | Complete | 2026-12-22 |
| 14. amCharts 4 Serpentine Events Timeline | 1/1 | Complete | 2026-12-22 |
| 15. Adaptive Events Timeline (Gantt + Vertical Timeline) | 1/1 | Complete | 2026-12-23 |
| 16. Repo Cleanup & Simplification | 1/1 | Complete | 2026-12-23 |
