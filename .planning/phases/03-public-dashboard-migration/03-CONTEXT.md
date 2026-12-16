# Phase 3: Public Dashboard Migration - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 3 migrates the public dashboard (`public/index.html`) and its client scripts (`public/scripts/public.ts`, `public/scripts/events.ts`, `public/scripts/rankings.ts`) to pure Metro UI v5 components with zero custom CSS, removing `/main.css`, `style-base.css`, and `style-public.css` from `public/index.html`.

</domain>

<decisions>
## Implementation Decisions

### Dashboard Grid & Leaderboards (PUB-01)
- **D-01:** Render `public/index.html` using a 3-column responsive Metro UI grid (`container-fluid px-4 py-4` → `row` → three `cell-12 cell-lg-4` columns): Column 1 = Current & Upcoming Events + Recent Player Activity; Column 2 = Top 50 Strongest Pokémon; Column 3 = Rarest Pokémon Showcase.
- **D-02:** Render all three leaderboard tables using Metro UI `card`, `table striped row-hover compact` inside `overflow-x-auto`, and `d-none d-table-cell-md` (replacing legacy `hide-on-mobile`). Replace CSS `.expanded` height toggling in `public/scripts/rankings.ts` with JS row visibility toggling (`d-none` on `tr` rows beyond index 10 when collapsed, toggling Show All / Show Less buttons cleanly).
- **D-03:** Replace the loading overlay with Metro UI `data-role="activity" data-type="ring"` and toggle visibility via Metro `d-none` (replacing legacy `hidden`).

### Modals & Pokémon/Player Details (PUB-02)
- **D-04:** Use native HTML `<dialog>` (`showModal()` / `close()`) for `#modal-backdrop` and `#timeline-modal-backdrop`, removing all DaisyUI `modal`/`modal-box`/`btn` classes and styling the inner container with pure Metro UI v5 `card`, `card-header`, `card-content`, `button square flat-button`, `table striped`, `progress`, and `badge` classes.
- **D-05:** Style Pokémon badges in `public/scripts/public.ts` (`generateBadges`) using pure Metro UI color/badge classes (`bg-amber fg-dark` Shiny, `bg-yellow fg-dark` Lucky, `bg-cyan fg-white` Traded, `bg-red fg-white` Hundo, `bg-gray fg-white` Nundo, `bg-violet fg-white` Shadow, `bg-lightCyan fg-dark` Purified, `bg-orange fg-white` Legendary, `bg-pink fg-white` Mythical) without custom CSS classes.

### Events & Expanded Events Modal (PUB-03)
- **D-06:** Render the compact Events card in `public/scripts/events.ts` using Metro UI list/card rows with status badges (`bg-green fg-white` Active, `bg-blue fg-white` Upcoming) and countdown badges, plus Metro `button small outline` for Show All / Show Less.
- **D-07:** Replace the horizontal scrollable timeline grid inside `#timeline-modal-backdrop` with a clean chronological Metro UI `table striped row-border` grouped/badged by Active vs Upcoming with event type badge, start/end times, and countdown badges (zero custom timeline CSS).

### Legacy Stylesheet Cleanup on index.html
- **D-08:** Remove `/main.css`, `style-base.css`, and `style-public.css` `<link>` tags from `public/index.html` (actual file deletion happens in Phase 6 after Phases 4–5 finish).

### Agent's Discretion
- Exact Metro UI v5 spacing/alignment utilities (`p-3`, `p-4`, `mb-4`, `gap-2`, `flex-justify-between`, `flex-align-center`) and icon glyphs (`mif-arrow-up-right`, `mif-cross`, `mif-info`, `mif-calendar`, etc.).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Requirements
- `.planning/PROJECT.md` — Constraints (zero custom CSS, CDN delivery, MPA preservation)
- `.planning/REQUIREMENTS.md` — `PUB-01`, `PUB-02`, `PUB-03`
- `.planning/ROADMAP.md` — Phase 3 goal and success criteria

### Public Dashboard Files
- `public/index.html` — 3-column dashboard shell and `<dialog>` modals
- `public/scripts/public.ts` — Rankings fetch, table row rendering, player/Pokémon/rarity modals
- `public/scripts/events.ts` — ScrapedDuck `events.min.json` fetch, compact events list, and expanded events modal
- `public/scripts/rankings.ts` — Show All / Show Less row expansion controller
- `public/scripts/utils.ts` — `renderPlayerBadge` shared helper

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Metro UI v5 CDN (`metro.css`, `icons.css`, `metro.js`) and no-FOUC `.dark-side` script already wired in `public/index.html` by Phase 1.
- `renderPlayerBadge` in `public/scripts/utils.ts` used in leaderboard owner cells and modals.

### Established Patterns
- `public.ts` populates `#recent-players-body`, `#strongest-pokemon-body`, and `#rarest-pokemon-body`, and binds click handlers for player details, Pokémon details, and rarity calculation info modals (`#modal-backdrop`).
- `events.ts` fetches `https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json`, populates `#events-container`, and handles `#expand-events-btn` to open `#timeline-modal-backdrop`.
- `rankings.ts` listens for `.show-more-btn` and `.show-less-btn` clicks on `.ranking-column`.

</code_context>

<specifics>
## Specific Ideas

- Ensure `#modal-backdrop` and `#timeline-modal-backdrop` close on backdrop click (`event.target === dialog`) as well as close button click and `Esc` key when using native `<dialog>.showModal()`.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within Phase 3 scope.

</deferred>

---

*Phase: 03-public-dashboard-migration*
*Context gathered: 2026-12-16*
