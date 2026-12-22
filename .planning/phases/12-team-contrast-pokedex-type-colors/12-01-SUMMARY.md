---
phase: 12-team-contrast-pokedex-type-colors
plan: 01
subsystem: frontend-polish
tags: [team-contrast, instinct, pokedex, type-colors]
requires:
  - phase: 11-layout-optimization
    provides: Centered tabs, equal-height public grid, horizontal boss groups
provides:
  - Guaranteed high-contrast dark text (#1d1d1d) on Team Instinct yellow header & active tab
  - Upper-right Normal/Completionist pill toggle in #pokedex-section .card-header with count badge next to title
  - Restored single-type and Pokédex element background colors (removed unconditional bg-dark !important override)
affects:
  - public/scripts/loadHeader.ts
  - public/private.html
  - public/scripts/private-vue.ts
requirements-completed: [POL-01]
completed: 2026-12-22
---

# Phase 12: Team Contrast, Pokédex Header & Type Colors Summary

Fixed all 3 reported visual issues and verified visually with a Team Instinct (`team: 3`) Playwright capture:

1. **Team Instinct Header & Active Tab Contrast (`public/scripts/loadHeader.ts`, `public/scripts/private-vue.ts`):** Applied explicit dark text (`fg-dark` / `#1d1d1d`) across `#main-appbar`, `#main-title`, nav links, `#lite-mode-toggle`, and active subheader tab for Team Instinct (`bg-amber`), and crisp `bg-cobalt`/`bg-crimson` + `#ffffff` for Mystic/Valor.
2. **Pokédex Upper-Right Toggle (`public/private.html`):** Moved `Normal` / `Completionist` to the upper-right of `#pokedex-section .card-header` using `<span role="button">` pill controls (avoiding Metro's `.card-header .button { width: 24px; height: 24px; }`), and moved the total count badge next to `Pokédex` on the left.
3. **Single-Type & Pokédex Element Colors (`public/scripts/private-vue.ts`, `public/private.html`):** Made `bg-dark` conditional when `typeColors` is empty on `GridComponent`, Pokédex cards, and the Pokémon detail modal banner (preventing `.bg-dark { background-color: ... !important; }` from clobbering single-type colors), and populated `typeColors: getPokemonTypeColors(species)` across all 4 `displayList.push(...)` calls in `pokedexDisplayData`.
