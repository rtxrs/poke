# Poke — Metro UI v5 Frontend Migration

## What This Is

An existing Express 5 + TypeScript Pokémon GO / PGSharp player dashboard and leaderboard web application (`poke`). This milestone migrates the entire multi-page frontend (`index.html`, `private.html`, `login.html`, `register.html`, `health-check.html`, and shared header/subheader partials) to **Metro UI v5** (`https://v5.metroui.org.ua`) with zero custom CSS files, while keeping all backend APIs, services, and frontend JavaScript/Vue 3 logic intact.

## Core Value

Every public and private page renders cleanly and responsively using pure Metro UI v5 components with OS-aware light/dark theme switching, without breaking any existing PGSharp, Pokédex, or PvP functionality.

## Requirements

### Validated

- ✓ Express 5 REST API (`/api/*`), session-file-store authentication (`/auth/*`), and IP rate limiting (`middlewares/rateLimiter.ts`) — existing
- ✓ Automated Pokédex, move, type effectiveness, Raid Boss, and Max Battle syncing via `node-cron` (`services/pokedexService.ts`, `services/raidBossService.ts`) — existing
- ✓ PGSharp player data ingestion, anonymized public UUID mapping, and global rankings (Strongest, Rarest, Recent) (`services/playerDataService.ts`) — existing
- ✓ Precomputed binary PvP rank lookup (`pvp_ranks.bin` via `services/pvpService.ts` + `public/scripts/pvp-worker.ts`) and private Vue 3 Pokémon inventory dashboard (`public/scripts/private-vue.ts`) — existing

### Active

- [ ] Migrate all 5 HTML pages (`index.html`, `private.html`, `login.html`, `register.html`, `health-check.html`) and shared `header.html` / `subheader.html` partials to pure Metro UI v5 loaded from `https://cdn.metroui.org.ua`
- [ ] Update Express Content-Security-Policy headers in `server.ts` to permit `cdn.metroui.org.ua` CSS, scripts, and icon fonts
- [ ] Implement OS auto-detect theme initialization + persisted Metro UI light/dark theme switcher (avoiding `<meta name="metroui:theme">` conflict)
- [ ] Delete all 10 legacy custom CSS files in `public/` (`main.css`, `style*.css`), remove `tailwindcss` / `@tailwindcss/vite` / `daisyui` dependencies, and remove unused `src/App.vue`

### Out of Scope

- Playwright E2E selector updates & visual regression snapshot regeneration (`tests/private.spec.js`, `tests/visual.spec.js`) — deferred to v2 per user decision
- Converting the MPA + CDN Vue 3 `private.html` architecture into a bundled Vue SPA — out of scope for UI-only migration
- Backend API or domain service behavior changes (other than CSP header updates in `server.ts`) — out of scope

## Context

- **Backend stack:** Node.js (`>=20.0.0`, ESM), TypeScript `^5.9.3`, Express `^5.1.0`, `express-session` with `session-file-store`, `express-rate-limit`, `node-cron`, local JSON/binary persistence under `data/` and `pgsharp_player_data/`.
- **Frontend stack:** Vite `^7.3.1` (`root: 'public'`, `outDir: '../dist/client'`), vanilla TypeScript modules (`public/scripts/*.ts`), Vue 3 CDN global mounted by `public/scripts/private-vue.ts` on `public/private.html`, and service worker `public/sw.js`.
- **Current styling:** 10 legacy CSS files in `public/` (`main.css`, `style.css`, `style-base.css`, `style-header.css`, `style-pokemon-card.css`, `style-private.css`, `style-public.css`, `style-sub-header.css`, `style-subheader.css`, `style-theme-toggle.css`) plus `@tailwindcss/vite` / `daisyui` in `package.json` and `vite.config.ts`, and an unused `src/App.vue` prototype.
- **Build & CSP gaps:** `public/health-check.html` is not currently listed in `vite.config.ts` `rollupOptions.input`, and `server.ts` lines 27–30 restrict `script-src`/`style-src`/`font-src` without `cdn.metroui.org.ua`.

## Constraints

- **Zero Custom CSS:** Pure Metro UI v5 classes everywhere; all 10 `public/*.css` files must be removed.
- **CDN Delivery:** Metro UI v5 CSS, icons, and JS are loaded from `https://cdn.metroui.org.ua/current/` with matching CSP allowances in `server.ts`.
- **Architecture Preservation:** Keep the MPA structure, vanilla TypeScript scripts, and Vue 3 `private-vue.ts` logic intact.
- **Theme Switcher Compatibility:** Do NOT use `<meta name="metroui:theme" content="auto">` because Metro UI v5 documents a conflict with `data-role="theme-switcher"`; use JavaScript OS-preference detection (`window.matchMedia('(prefers-color-scheme: dark)')`) + `localStorage` + `.dark-side` class instead.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Migrate all 5 pages + shared partials and remove Tailwind/DaisyUI + `src/App.vue` | Unified Metro UI v5 experience with no dead CSS frameworks or unused prototype | — Pending |
| Load Metro UI v5 from `cdn.metroui.org.ua` and update Express CSP in `server.ts` | Matches user preference for CDN delivery while keeping strict CSP | — Pending |
| Keep existing MPA + Vue 3 `private-vue.ts` logic; migrate markup/CSS/components only | Minimizes regression risk in PvP worker, rankings, and inventory logic | — Pending |
| Auto-detect OS theme + provide persisted theme switcher without `metroui:theme` meta tag | Prevents Metro UI v5 documented conflict between meta auto-theme and switcher | — Pending |
| Use pure Metro UI v5 classes with zero custom CSS files; defer Playwright test updates | Enforces strict Metro UI styling and scopes v1 to app migration | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-16 after initialization*
