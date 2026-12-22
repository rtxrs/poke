# Requirements: Poke — Metro UI v5 Frontend Migration

**Defined:** 2026-12-16
**Core Value:** Every public and private page renders cleanly and responsively using pure Metro UI v5 components with OS-aware light/dark theme switching, without breaking any existing PGSharp, Pokédex, or PvP functionality.

## v1 Requirements

Requirements for the Metro UI v5 frontend migration. Each maps to a roadmap phase.

### Foundation & Theme

- [x] **FND-01**: Express CSP headers in `server.ts` allow loading Metro UI v5 CSS, JS, and icon fonts from `https://cdn.metroui.org.ua` without console violations.
- [x] **FND-02**: Shared navigation shell (`public/components/header.html`, `public/components/subheader.html`, `public/scripts/loadHeader.ts`) renders using Metro UI v5 app-bar and navigation components across all pages.
- [x] **FND-03**: Every page auto-detects OS light/dark preference on first visit (applying `.dark-side` when dark) and provides a working Metro UI theme switcher persisted in `localStorage` without `<meta name="metroui:theme">` conflict.
- [x] **FND-04**: All 5 HTML pages load Metro UI v5 from `https://cdn.metroui.org.ua/current/` and `public/health-check.html` is registered in `vite.config.ts` build inputs.

### Auth & Health Pages

- [x] **AUTH-01**: `public/login.html` renders with pure Metro UI v5 form controls, buttons, and alerts while preserving `/auth/login`.
- [x] **AUTH-02**: `public/register.html` renders with pure Metro UI v5 form controls and validation feedback while preserving `/auth/register`.
- [x] **AUTH-03**: `public/health-check.html` renders with pure Metro UI v5 cards, badges, and tables while preserving `public/scripts/health-check.ts`.

### Public Dashboard

- [x] **PUB-01**: Global leaderboards (Strongest, Rarest, Recent) on `public/index.html` render with pure Metro UI v5 tabs, cards/grids, and badges.
- [x] **PUB-02**: Player detail modals/views on `public/index.html` render with pure Metro UI v5 dialogs/panels and Pokémon entries.
- [x] **PUB-03**: Live events, Raid Bosses, and Max Battles on `public/index.html` render with pure Metro UI v5 layout, card, and badge components.

### Private Dashboard — Core & Inventory

- [x] **PRIV-01**: `public/private.html` shell (summary stats, search, filter/sort controls, view toggles, toolbar) renders with pure Metro UI v5 controls wired to `public/scripts/private-vue.ts`.
- [x] **PRIV-02**: Pokémon inventory grid/cards render purely with Metro UI v5 classes (CP, IVs, shiny/shadow/costume/lucky indicators, type tags) with zero custom CSS.
- [x] **PRIV-03**: Inventory tabs/views (Pokémon storage, PvP rankings, Raid counters, Pokédex/checklist) use Metro UI v5 tabs/navigation while preserving Vue 3 reactivity.

### Private Dashboard — Modals, PvP & Preferences

- [x] **PMOD-01**: Pokémon detail dialogs (moves, IV breakdown, PvP league ranks from `public/scripts/pvp-worker.ts`, counters) render with pure Metro UI v5 dialogs, tables, and progress bars.
- [x] **PMOD-02**: Dashboard preferences UI uses Metro UI v5 switches/inputs persisted via `/api/user/preferences`.
- [x] **PMOD-03**: User actions (sync/refresh, copy search strings, filter presets) use Metro UI v5 buttons, dropdowns, and toasts/notifications.

### Legacy CSS & Build Cleanup

- [x] **CLN-01**: All 10 legacy custom CSS files in `public/` (`main.css`, `style.css`, `style-base.css`, `style-header.css`, `style-pokemon-card.css`, `style-private.css`, `style-public.css`, `style-sub-header.css`, `style-subheader.css`, `style-theme-toggle.css`) are deleted with zero remaining references.
- [x] **CLN-02**: `tailwindcss`, `@tailwindcss/vite`, `daisyui`, and unused `src/App.vue` are removed from `package.json`, `vite.config.ts`, and `src/`.
- [x] **CLN-03**: `pnpm build` (`tsc && vite build`) and `pnpm test` (Vitest) succeed cleanly with zero broken stylesheet/script references.

### Layout Correction

- [x] **LAY-01**: All pages lay out cleanly on the Metro UI v5 grid at desktop, tablet and mobile widths with no overlaps, using zero custom CSS.
- [x] **RED-01**: Pokémon cards, Character tab infographics, Statistics tab KPI hero strip & bento grid, Pokédex cards, and Tools cards use modern native Metro UI v5 components with full responsiveness and zero custom CSS.
- [x] **FIX-01**: Header app-bar, scrollable subheader active tabs, all 5 Private Dashboard `Metro.dialog.create()` modals, and Public `index.html` `<dialog>` modals work reliably across desktop and mobile with zero Vue/console errors.
- [x] **DRK-01**: Entire application runs exclusively in Metro UI v5 dark mode (`.dark-side`) with `#theme-toggle` removed and crisp text/background contrast verified across all pages and modals.
- [x] **OPT-01**: Public 3-column grid is equal-height on desktop with Column 1 split 70%/30%, Raid/Max boss lists scroll horizontally, header nav is uniformly aligned, subheader tabs are centered, and dark-mode buttons are high contrast.
- [x] **POL-01**: Team-colored header/tab contrast is legible for Mystic, Valor, and Instinct; Pokédex `Normal`/`Completionist` toggle sits cleanly in the upper-right header; single-type and Pokédex cards display their element colors.

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Automated Browser & Visual Testing

- **TEST-01**: Update Playwright E2E selectors in `tests/private.spec.js` and `tests/visual.spec.js` to match Metro UI v5 DOM structure.
- **TEST-02**: Regenerate Playwright visual regression snapshots in `tests/visual.spec.js-snapshots/` for the Metro UI v5 design.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Bundled Vue 3 SPA rewrite | User chose to preserve existing MPA + Vue 3 `private-vue.ts` architecture |
| Backend API / service behavior changes | Migration is frontend-only (aside from CSP header allowance in `server.ts`) |
| Custom CSS stylesheets | User chose pure Metro UI v5 classes everywhere with zero custom CSS files |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| FND-01 | Phase 1 | Complete |
| FND-02 | Phase 1 | Complete |
| FND-03 | Phase 1 | Complete |
| FND-04 | Phase 1 | Complete |
| AUTH-01 | Phase 2 | Complete |
| AUTH-02 | Phase 2 | Complete |
| AUTH-03 | Phase 2 | Complete |
| PUB-01 | Phase 3 | Complete |
| PUB-02 | Phase 3 | Complete |
| PUB-03 | Phase 3 | Complete |
| PRIV-01 | Phase 4 | Complete |
| PRIV-02 | Phase 4 | Complete |
| PRIV-03 | Phase 4 | Complete |
| PMOD-01 | Phase 5 | Complete |
| PMOD-02 | Phase 5 | Complete |
| PMOD-03 | Phase 5 | Complete |
| CLN-01 | Phase 6 | Complete |
| CLN-02 | Phase 6 | Complete |
| CLN-03 | Phase 6 | Complete |
| LAY-01 | Phase 7 | Complete |
| RED-01 | Phase 8 | Complete |
| FIX-01 | Phase 9 | Complete |
| DRK-01 | Phase 10 | Complete |
| OPT-01 | Phase 11 | Complete |
| POL-01 | Phase 12 | Complete |

**Coverage:**
- v1 requirements: 19 total
- Mapped to phases: 19
- Unmapped: 0 ✓

---
*Requirements defined: 2026-12-16*
*Last updated: 2026-12-16 after initial definition*
