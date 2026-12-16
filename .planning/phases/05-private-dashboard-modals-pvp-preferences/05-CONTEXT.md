# Phase 5: Private Dashboard Modals, PvP & Preferences - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 5 migrates all 5 modals in `public/private.html` (`#modal-backdrop` Pokémon Detail, `#cleanup-modal-backdrop`, `#trash-modal-backdrop`, `#team-builder-modal-backdrop`, `#avatar-modal-backdrop`), deduplicates the legacy duplicate Cleanup/Trash modal blocks, migrates `RaidBossSelector` and `MaxBossSelector` in `public/scripts/private-vue.ts`, wires `Metro.dialog` and `Metro.toast.create()`, and removes `/main.css`, `style-base.css`, and `style-private.css` from `public/private.html`.

</domain>

<decisions>
## Implementation Decisions

### Metro UI Dialog Integration (PMOD-01)
- **D-01:** Drive all 5 private dashboard modals (`selectedPokemon`, `showCleanupModal`, `showTrashModal`, `showTeamBuilderModal`, `showAvatarModal`) using Metro UI v5's imperative `Metro.dialog` API (`Metro.dialog.create` / `Metro.dialog.close` via Vue `watch` helpers in `public/scripts/private-vue.ts`), attaching the live Vue-rendered DOM element so all Vue `v-model`, `@click`, `v-for`, and `<grid-component>` bindings remain 100% reactive inside Metro UI dialogs.
- **D-02:** Deduplicate the two `#cleanup-modal-backdrop` blocks and two `#trash-modal-backdrop` blocks in `public/private.html` into a single Metro UI Cleanup modal (preserving `#cleanup-search-bar`, `Copy Duplicates String`, `Group by Form/Costume`, and `<details>` accordions with `<grid-component>`) and a single Metro UI Trash String Generator modal (preserving quick presets, `trashConfig` checkboxes/thresholds, `generateTrashString`, and copyable `generatedTrashStrings` cards).
- **D-03:** Migrate Pokémon Detail modal IV bars, combat moves/DPS, and details to pure Metro UI v5 (`row`/`cell-*`, `table striped compact`, `bg-lightGray` + colored `bg-red`/`bg-amber` progress bars computed declaratively from `selectedPokemon.individualAttack/Defense/Stamina`), and migrate `RaidBossSelector` and `MaxBossSelector` templates in `public/scripts/private-vue.ts` to pure Metro UI cards/flex badges.

### Preferences & Action Toasts (PMOD-02, PMOD-03)
- **D-04:** Style all checkbox/toggle/number controls in Trash Rules, Cleanup options, and Avatar Selection with pure Metro UI CSS form classes (keeping Vue `v-model` conflict-free) while preserving `/api/update-preferences` (avatar/preference persistence).
- **D-05:** Add a `showToast(message, type)` helper in `public/scripts/private-vue.ts` using `window.Metro?.toast?.create(message, null, 3000, type)` (with safe fallback) for clipboard copy actions (`copyToClipboard`, `copyDuplicatesTrashString`), preset application, and avatar/preference save feedback.

### Final Legacy CSS Removal on private.html
- **D-06:** Remove `/main.css`, `style-base.css`, and `style-private.css` `<link>` tags from `public/private.html` so all 5 HTML pages have zero legacy CSS references entering Phase 6.

### Agent's Discretion
- Exact Metro UI v5 spacing/alignment utilities (`p-3`, `p-4`, `mb-3`, `gap-2`, `metro-input`) and dialog width/max-height styles.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Requirements
- `.planning/PROJECT.md` — Constraints (zero custom CSS, CDN delivery, preserve Vue 3 `private-vue.ts` logic)
- `.planning/REQUIREMENTS.md` — `PMOD-01`, `PMOD-02`, `PMOD-03`
- `.planning/ROADMAP.md` — Phase 5 goal and success criteria

### Private Dashboard Modals & Components
- `public/private.html` — Lines 21–24 (`<head>` CSS links), lines 33–348 and 853–1112 (5 modals)
- `public/scripts/private-vue.ts` — `RaidBossSelector`, `MaxBossSelector`, modal state refs, `copyToClipboard`, `copyDuplicatesTrashString`, `saveAvatar`

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Metro UI v5 CDN (`metro.css`, `icons.css`, `metro.js`) and no-FOUC `.dark-side` script already wired in `public/private.html` by Phase 1.
- `GridComponent`, `createBackgroundStyle`, and `getBadges` already migrated to pure Metro UI v5 in Phase 4 (`04-02`).

### Established Patterns
- Modal visibility is controlled by Vue refs (`selectedPokemon`, `showCleanupModal`, `showTrashModal`, `showTeamBuilderModal`, `showAvatarModal`).
- `private.html` currently has duplicate `#cleanup-modal-backdrop` and `#trash-modal-backdrop` blocks (lines 140–347 and 853–987) that must be consolidated into one each.

</code_context>

<specifics>
## Specific Ideas

- Ensure `Metro.dialog.create({ content: modalEl, ... })` syncs `onClose` back to the Vue ref (e.g., `selectedPokemon.value = null`, `showCleanupModal.value = false`) so closing via Esc or backdrop keeps Vue state consistent.

</specifics>

<deferred>
## Deferred Ideas

- Deleting the 10 legacy CSS files on disk, uninstalling Tailwind/DaisyUI, and deleting `src/App.vue` — handled in Phase 6.

</deferred>

---

*Phase: 05-private-dashboard-modals-pvp-preferences*
*Context gathered: 2026-12-16*
