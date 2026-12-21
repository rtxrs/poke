---
phase: 08-modern-card-infographic-statistics-redesign
plan: 01
subsystem: frontend-ui
tags: [metro-ui-v5, pokemon-cards, infographics, responsive]
requires:
  - phase: 07-layout-grid-correction
    provides: Valid Metro UI v5 layout foundation
provides:
  - Redesigned GridComponent Pokémon cards with type-tinted headers, CP pill badges, native .progress-component IV bars, and 2/3/4/6 responsive grid
  - Redesigned Character tab Trainer Summary KPI tiles, XP progress bar, and Item Bag
  - Aligned Pokédex and Tools tab cards with Metro UI v5 border-radius-6 and semantic icons
affects: [public/private.html, public/scripts/private-vue.ts]
requirements-completed: [RED-01]
completed: 2026-12-21
---

# Phase 8 Plan 01: Cards, Character Infographics, Pokédex & Tools Summary

Upgraded `GridComponent` Pokémon cards (`cell-6 cell-sm-6 cell-md-4 cell-lg-3 cell-xl-2`), Character tab Trainer Summary KPIs (`mif-star-full`, `mif-coins`, `mif-target`, `mif-database`, `mif-location`, `mif-history`), Item Bag, Pokédex cards, and Tools cards to native Metro UI v5 components and `.progress-component` bars while removing all non-existent `bg-lightGray`, `bg-darkGray`, and `shadow-2` classes.
