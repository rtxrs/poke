---
last_mapped_commit: ba55ae28940c0bcc5553fde97aa97cd735925c4e
last_mapped_at: 2026-12-16
---
# Codebase Structure

**Analysis Date:** 2026-12-16

## Directory Layout

```text
poke/
├── .planning/                  # GSD planning and codebase analysis docs
│   └── codebase/               # Generated architecture, structure, and audit docs
├── data/                       # Local JSON & binary persistence (git-ignored/runtime)
│   ├── private/                # Users, rankings cache, publicIdMap, session files
│   │   └── sessions/           # express-session file-store files
│   ├── public/                 # Synced reference JSONs (pokedex, moves, raids, types, max battles)
│   └── user/                   # Custom overrides and generated artifacts
│       ├── custom/             # Hand-maintained maps (costumeIdMap, shinyRates)
│       └── generated/          # Generated pokedex_client/server/modified & pvp_ranks.bin
├── middlewares/                # Express middleware (rate limiting)
├── pgsharp_player_data/        # Per-player PGSharp JSON dumps (<playerId>.json)
├── public/                     # Frontend MPA root (Vite root)
│   ├── assets/                 # Logos, favicons, icons, webmanifest
│   ├── components/             # Shared HTML partials (header.html, subheader.html)
│   └── scripts/                # Frontend TypeScript modules & PvP Web Worker
├── routes/                     # Express route modules (auth.ts, api.ts)
├── scripts/                    # CLI utilities, PvP generators, scrapers, deploy scripts
├── services/                   # Domain services (playerData, pokedex, pvp, raidBoss, user)
├── src/                        # Vue SFC revamp prototype (App.vue)
├── tests/                      # Vitest unit tests & Playwright E2E/visual specs + snapshots
├── config.ts                   # Central path & environment configuration
├── server.ts                   # Express server entry point & bootstrap
├── ecosystem.config.cjs        # PM2 production process configuration
├── Jenkinsfile                 # CI/CD build, test, and GCP deploy pipeline
├── package.json                # Dependencies and pnpm scripts
├── tsconfig.json               # Backend TypeScript compiler configuration
├── vite.config.ts              # Frontend Vite + Vue + Tailwind build configuration
├── vitest.config.ts            # Vitest test runner configuration
└── playwright.config.js        # Playwright E2E/visual test configuration
```

## Directory Purposes

**`services/`:**
- Purpose: Core backend domain logic, external API syncing, caching, and file-system persistence.
- Contains: TypeScript singleton service modules.
- Key files: `services/playerDataService.ts`, `services/pokedexService.ts`, `services/pvpService.ts`, `services/raidBossService.ts`, `services/userService.ts`

**`routes/`:**
- Purpose: HTTP endpoint definitions and request/response handling.
- Contains: Express `Router` modules.
- Key files: `routes/api.ts`, `routes/auth.ts`

**`middlewares/`:**
- Purpose: Reusable Express request middleware.
- Contains: Rate-limiting middleware configurations.
- Key files: `middlewares/rateLimiter.ts`

**`public/`:**
- Purpose: Static HTML pages, CSS stylesheets, assets, Service Worker, and client TypeScript modules (configured as Vite `root` in `vite.config.ts`).
- Contains: HTML entry pages, `components/` partials, CSS files (`style-*.css`, `main.css`), `sw.js`, `assets/`, and `scripts/`.
- Key files: `public/index.html`, `public/private.html`, `public/login.html`, `public/register.html`, `public/health-check.html`, `public/sw.js`

**`public/scripts/`:**
- Purpose: Client-side application logic for both vanilla TS pages and the Vue 3 private dashboard.
- Contains: Page controllers, header loader, utility helpers, and a PvP calculation Web Worker.
- Key files: `public/scripts/private-vue.ts`, `public/scripts/public.ts`, `public/scripts/events.ts`, `public/scripts/pvp-worker.ts`, `public/scripts/loadHeader.ts`, `public/scripts/utils.ts`

**`scripts/`:**
- Purpose: Offline/background data generation, scraping, debugging, and deployment helpers.
- Contains: TypeScript and Node.js CLI scripts.
- Key files: `scripts/generate_pvp_ranks.ts`, `scripts/compile_pvp_binary.ts`, `scripts/scrape_max_battles.ts`, `scripts/git-push.js`

**`src/`:**
- Purpose: UI revamp workspace for unified Tailwind/DaisyUI Vue Single File Components.
- Contains: Root `App.vue` component (currently not listed in `vite.config.ts` `rollupOptions.input`).
- Key files: `src/App.vue`

**`tests/`:**
- Purpose: Automated unit/service tests and Playwright browser/visual regression tests.
- Contains: Vitest `.test.ts` files, Playwright `.spec.js` files, and PNG visual snapshots.
- Key files: `tests/services.test.ts`, `tests/private.spec.js`, `tests/visual.spec.js`

**`data/`:**
- Purpose: Structured runtime data store partitioned by visibility (`public/`, `private/`, `user/`).
- Contains: Downloaded game data, generated caches/binaries, custom maps, user accounts, and sessions.
- Key files: `data/public/pokedex.json`, `data/public/fast_moves.json`, `data/public/charged_moves.json`, `data/public/raidboss.json`, `data/public/max_battles.json`, `data/public/type_effectiveness.json`

## Key File Locations

**Entry Points:**
- `server.ts`: Backend Express server bootstrap and service initialization (compiled to `dist/server.js`)
- `public/index.html`: Public rankings, players, and events dashboard
- `public/private.html`: Authenticated user Pokémon storage & PvP dashboard (mounts `public/scripts/private-vue.ts`)
- `public/login.html`: User login page
- `public/register.html`: Player registration page (links `playerId` to web credentials)
- `public/health-check.html`: Data sync and cron status page

**Configuration:**
- `config.ts`: All filesystem paths (`DATA_DIR`, `DATA_PATH`, `USERS_FILE`, etc.) and env vars (`PORT`, `SESSION_SECRET`)
- `.env` / `.env.example`: Environment variable templates (`GITHUB_USERNAME`, `GITHUB_TOKEN`, `SESSION_SECRET`, `PORT`)
- `tsconfig.json`: Backend TS config (`NodeNext` module resolution, excludes `public/`)
- `vite.config.ts`: Frontend build config (`outDir: '../dist/client'`, proxies `/api`, `/auth`, `/data` to `:3000`)
- `ecosystem.config.cjs`: PM2 runtime config (`./dist/server.js`, `--max-old-space-size=768`)
- `Jenkinsfile`: CI/CD pipeline stages (`tsc --noEmit`, `pnpm test`, build, deploy)

**Core Logic:**
- `services/playerDataService.ts`: Player ingestion, public UUID mapping, rarity/CP ranking engine, private data enrichment
- `services/pokedexService.ts`: Remote Pokédex/move/type sync, client/server Pokédex minification, sprite/type/shiny-rate resolution
- `services/pvpService.ts`: In-memory binary PvP rank lookup engine
- `services/raidBossService.ts`: Raid boss feed sync and transformation
- `services/userService.ts`: User account and preference persistence

**Testing:**
- `vitest.config.ts`: Configures Vitest to run `tests/**/*.test.ts` in Node environment
- `playwright.config.js`: Configures Playwright against `http://localhost:3000`
- `tests/services.test.ts`: Unit tests for backend services
- `tests/private.spec.js` & `tests/visual.spec.js`: E2E and visual regression tests

## Naming Conventions

**Files:**
- Backend services: `camelCase` ending in `Service.ts` (e.g., `services/playerDataService.ts`, `services/pokedexService.ts`)
- Routes & middlewares: `camelCase.ts` (e.g., `routes/api.ts`, `middlewares/rateLimiter.ts`)
- Frontend HTML & CSS: `kebab-case` (e.g., `public/health-check.html`, `public/style-pokemon-card.css`)
- Frontend scripts: `kebab-case.ts` or `camelCase.ts` (e.g., `public/scripts/private-vue.ts`, `public/scripts/loadHeader.ts`)
- CLI/batch scripts: `snake_case.ts` for data scripts (`scripts/generate_pvp_ranks.ts`), `kebab-case` for tooling (`scripts/git-push.js`, `scripts/hash-helper.ts`)
- Tests: `*.test.ts` for Vitest (`tests/services.test.ts`), `*.spec.js` for Playwright (`tests/visual.spec.js`)

**Directories:**
- Lowercase plural nouns for code modules: `services/`, `routes/`, `middlewares/`, `scripts/`, `tests/`
- Lowercase snake_case for player dump folder: `pgsharp_player_data/`

## Where to Add New Code

**New API Endpoint:**
- Route handler: `routes/api.ts` (or `routes/auth.ts` if session/credential related)
- Business logic: Add method to the relevant service in `services/` (or create `services/<domain>Service.ts`)
- Rate limiting (if needed): Define limiter in `middlewares/rateLimiter.ts`
- Tests: `tests/services.test.ts` (or new `tests/<domain>.test.ts`)

**New Frontend Page or Feature:**
- HTML shell: `public/<page-name>.html` (and register in `rollupOptions.input` inside `vite.config.ts` so `vite build` bundles it)
- Client script: `public/scripts/<page-name>.ts`
- Stylesheet: `public/style-<feature>.css` (or Tailwind classes in `public/main.css`)
- Shared UI partial: `public/components/<component>.html`

**New Background Job / CLI Script:**
- Script implementation: `scripts/<task_name>.ts`
- Output path constant: Register file path in `config.ts` under `DATA_DIR` (`data/public/` or `data/user/generated/`)
- Scheduled execution: Wire into `node-cron` in `services/pokedexService.ts` or `services/playerDataService.ts`

**Utilities:**
- Backend path/env constants: `config.ts`
- Frontend shared helpers: `public/scripts/utils.ts`

## Special Directories

**`dist/`:**
- Purpose: Compiled backend JS (`dist/server.js`, `dist/services/`, `dist/routes/`, `dist/scripts/`) and Vite-bundled frontend (`dist/client/`).
- Generated: Yes (`pnpm build` runs `tsc && vite build`).
- Committed: No.

**`data/private/` and `pgsharp_player_data/`:**
- Purpose: Runtime user credentials, session files, UUID mappings, rankings cache, and uploaded PGSharp player JSON files.
- Generated: Yes (created at startup by `server.ts` and populated at runtime).
- Committed: No (contains user/session data).

**`data/user/generated/`:**
- Purpose: Pre-processed Pokédex variants (`pokedex_client.json`, `pokedex_server.json`, `pokedex_modified.json`), `raidboss-update-status.json`, and `pvp_ranks.bin`.
- Generated: Yes (by `services/pokedexService.ts`, `services/raidBossService.ts`, and `scripts/generate_pvp_ranks.ts`).
- Committed: No.

**`tests/visual.spec.js-snapshots/`:**
- Purpose: Baseline PNG screenshots for Playwright visual regression assertions.
- Generated: Yes (via Playwright `--update-snapshots`).
- Committed: Yes.

---

*Structure analysis: 2026-12-16*
