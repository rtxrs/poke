# Phase 4: Private Dashboard Core & Inventory - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 4 migrates the 5 core `activeTab` sections of `public/private.html` (`#character-section`, `#pokemon-section`, `#pokedex-section`, `#statistics-section`, `#tools-section`), `#pvp-progress-container`, `#scroll-to-top-btn`, and supporting style helpers in `public/scripts/private-vue.ts` to pure Metro UI v5 components while preserving Vue 3 reactivity. (The 5 modals and removing `private.html`'s legacy CSS `<link>` tags are handled in Phase 5.)

</domain>

<decisions>
## Implementation Decisions

### Pokémon & Pokédex Card Density (PRIV-02)
- **D-01:** Render `#pokemon-section` and `#pokedex-section` grids using a compact responsive Metro UI grid (`row` → `cell-6 cell-sm-4 cell-md-3 cell-lg-2` — 2/3/4/6 cards per row) with Metro UI `card`, `p-2`, `text-small`, and semantic Metro color pills (`bg-amber fg-dark` Shiny, `bg-yellow fg-dark` Lucky, `bg-violet fg-white` Shadow, `bg-lightCyan fg-dark` Purified, `bg-red fg-white` Hundo, etc.).

### Statistics Grid & Visualizations (PRIV-03)
- **D-02:** Render `#statistics-section` (14 analytics cards) in a 2-column responsive Metro UI grid (`row` → `cell-12 cell-md-6 mb-4`) using Metro UI `card`, `bg-lightGray` + colored `bg-*` horizontal progress bars for distributions, and `table striped compact` for leaderboards and lists.

### Vue 3 Reactivity & Form Controls (PRIV-01)
- **D-03:** Style Vue-bound `<input>` and `<select>` elements (`#search-bar`, `#sort-by`, Pokédex filters) using pure Metro UI CSS form classes (`metro-input` / `input` / `select` classes without `data-role="input"` or `data-role="select"` JS DOM wrappers) so Vue 3 `v-model`, `@input`, and `@change` stay 100% reactive with zero DOM conflicts.

### Character & Tools Sections (PRIV-01, PRIV-03)
- **D-04:** Render `#character-section` (`#trainer-summary`, `#item-summary`, `#pokemon-summary`) and `#tools-section` (Pokémon Cleanup, Trash String Generator, Raid Team Builder launcher cards) using Metro UI `row`/`cell-*`, `card`, `card-header`, `card-content`, and `button primary` / `button outline`.

### Type-Colored Card Backgrounds (PRIV-02)
- **D-05:** Update `createBackgroundStyle(typeColors)` in `public/scripts/private-vue.ts` (if it emits `--pokemon-bg: ...` CSS variable) to emit direct inline `background: ...` (or both) so type-colored Pokémon cards render cleanly without `style-pokemon-card.css` / `style-private.css`.

### Agent's Discretion
- Exact Metro UI v5 spacing/alignment utilities (`p-2`, `p-3`, `p-4`, `mb-3`, `mb-4`, `gap-2`) and icon glyphs (`mif-search`, `mif-sort-asc`, `mif-sort-desc`, `mif-arrow-up`, etc.).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Requirements
- `.planning/PROJECT.md` — Constraints (zero custom CSS, CDN delivery, preserve Vue 3 `private-vue.ts` logic)
- `.planning/REQUIREMENTS.md` — `PRIV-01`, `PRIV-02`, `PRIV-03`
- `.planning/ROADMAP.md` — Phase 4 goal and success criteria

### Private Dashboard Files
- `public/private.html` — Lines 350–742 (core sections) and 1004–1021 (progress bar & scroll-to-top)
- `public/scripts/private-vue.ts` — Vue 3 composition app state, computed filters, and style helpers

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Metro UI v5 CDN (`metro.css`, `icons.css`, `metro.js`) and no-FOUC `.dark-side` script already wired in `public/private.html` by Phase 1.
- Shared `subheader.html` (`h-menu`) anchors (`#character`, `#pokemon`, `#pokedex`, `#statistics`, `#tools`) drive `activeTab` in `private-vue.ts`.

### Established Patterns
- `private-vue.ts` mounts on `#app` via CDN global `Vue` and uses `v-show="activeTab === '...'"` for the 5 core sections.
- Duplicate `#cleanup-modal-backdrop` and `#trash-modal-backdrop` blocks exist in `private.html` (flagged for Phase 5 cleanup).

</code_context>

<specifics>
## Specific Ideas

- Keep all Vue `v-for`, `v-if`, `v-show`, `v-model`, `:class`, `:style`, and `@click` bindings intact while replacing legacy CSS classes with Metro UI v5 classes.

</specifics>

<deferred>
## Deferred Ideas

- All 5 modals (`#modal-backdrop`, `#cleanup-modal-backdrop`, `#trash-modal-backdrop`, `#team-builder-modal-backdrop`, `#avatar-modal-backdrop`) and final removal of `private.html`'s legacy CSS `<link>` tags — handled in Phase 5.

</deferred>

---

*Phase: 04-private-dashboard-core-inventory*
*Context gathered: 2026-12-16*
