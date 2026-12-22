# Phase 12: Team Contrast, Pokédex Header & Type Colors - Context

**Gathered:** 2026-12-22
**Status:** Ready for planning

<domain>
## Phase Boundary

Fix 3 specific visual defects reported by the user:
1. **Team Instinct / Header Font Contrast:** Ensure header/app-bar links, brand title, and `Lite` toggle use dark text (`#1d1d1d` / `fg-dark`) on yellow/light team backgrounds (Team Instinct `bg-amber`) instead of inheriting white/light text from `.dark-side`.
2. **Pokédex Toggle Position:** Place the `Normal` / `Completionist` toggle controls in the **upper-right of `#pokedex-section .card-header`** (where the total count badge currently sits) using non-`.button` pill controls so Metro UI v5 does not squish them to `24×24px`. Move/show the total count cleanly next to the `Pokédex` title.
3. **Pokémon & Pokédex Type Colors:** Remove unconditional `bg-dark` (`!important`) overriding single-type `background: <hex>` inline styles on Pokémon cards, Pokédex cards, and the Pokémon detail modal banner; also populate `typeColors: getPokemonTypeColors(species)` on every entry pushed by `pokedexDisplayData`.

Requirement:
- **POL-01:** Team-colored header contrast is WCAG-legible for Mystic, Valor, and Instinct; Pokédex `Normal`/`Completionist` toggle sits cleanly in the upper-right of `.card-header`; all single-type and dual-type Pokémon/Pokédex cards and detail banners display their element colors instead of black.

</domain>

<decisions>
## Implementation Decisions

### 1. Header & Team Color Contrast (`public/scripts/loadHeader.ts`)
- For **Team Instinct (`team === 3`)**: apply `bg-amber` with explicit dark text (`fg-dark`) on `#main-appbar`, `#main-title`, every `.app-bar-menu > li > a`, and `#lite-mode-toggle` (and inline `color: #1d1d1d` where Metro's `.dark-side` / `.app-bar` uses `!important` or CSS variables).
- For **Team Mystic (`team === 1`)** and **Team Valor (`team === 2`)**: use `bg-cobalt fg-white` and `bg-crimson fg-white` with crisp white text (`#ffffff`).

### 2. Pokédex Header Toggle (`public/private.html`)
- Place `Normal` / `Completionist` controls on the **upper-right of `#pokedex-section .card-header`** using `<a role="button">` / `<span role="button">` pill toggles (avoiding Metro UI v5's `.card-header .button { width: 24px; height: 24px; }` rule).
- Display the total count badge next to the `Pokédex` title on the left (`Pokédex [1,024]`).

### 3. Single-Type & Pokédex Element Background Colors (`public/scripts/private-vue.ts`, `public/private.html`)
- Replace unconditional `bg-dark` on:
  - `GridComponent` Pokémon card sprite header
  - `#pokedex-section` card sprite header
  - Pokémon detail modal banner
  with conditional `:class="(colors?.length) ? '' : 'bg-dark'"` so Metro's `.bg-dark { background-color: #1d1d1d !important; }` never clobbers single-type `background: #hex`.
- Populate `typeColors: getPokemonTypeColors(species)` in all `displayList.push(...)` entries in `pokedexDisplayData`.
- Ensure text over type-tinted backgrounds stays readable (`fg-white` with dark fallback or smart dark/light text contrast based on `getPokemonTypeColors`).

</decisions>

<deferred>
## Deferred Ideas

- Playwright E2E selector updates (`tests/private.spec.js`, `tests/visual.spec.js`) remain deferred to v2.

</deferred>

---

*Phase: 12-team-contrast-pokedex-type-colors*
*Context gathered: 2026-12-22*
