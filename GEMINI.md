<!-- GSD:project-start source:PROJECT.md -->

## Project

**Poke — Metro UI v5 Frontend Migration**

An existing Express 5 + TypeScript Pokémon GO / PGSharp player dashboard and leaderboard web application (`poke`). This milestone migrates the entire multi-page frontend (`index.html`, `private.html`, `login.html`, `register.html`, `health-check.html`, and shared header/subheader partials) to **Metro UI v5** (`https://v5.metroui.org.ua`) with zero custom CSS files, while keeping all backend APIs, services, and frontend JavaScript/Vue 3 logic intact.

**Core Value:** Every public and private page renders cleanly and responsively using pure Metro UI v5 components with OS-aware light/dark theme switching, without breaking any existing PGSharp, Pokédex, or PvP functionality.

### Constraints

- **Zero Custom CSS:** Pure Metro UI v5 classes everywhere; all 10 `public/*.css` files must be removed.
- **CDN Delivery:** Metro UI v5 CSS, icons, and JS are loaded from `https://cdn.metroui.org.ua/current/` with matching CSP allowances in `server.ts`.
- **Architecture Preservation:** Keep the MPA structure, vanilla TypeScript scripts, and Vue 3 `private-vue.ts` logic intact.
- **Theme Switcher Compatibility:** Do NOT use `<meta name="metroui:theme" content="auto">` because Metro UI v5 documents a conflict with `data-role="theme-switcher"`; use JavaScript OS-preference detection (`window.matchMedia('(prefers-color-scheme: dark)')`) + `localStorage` + `.dark-side` class instead.

<!-- GSD:project-end -->

<!-- GSD:stack-start source:codebase/STACK.md -->

## Technology Stack

## Languages

- TypeScript `^5.9.3` - Backend server (`server.ts`), configuration (`config.ts`), routes (`routes/*.ts`), services (`services/*.ts`), middleware (`middlewares/*.ts`), utility/generation scripts (`scripts/*.ts`), client scripts (`public/scripts/*.ts`), and unit/integration tests (`tests/services.test.ts`).
- JavaScript (ESM & CommonJS) - Client service worker (`public/sw.js`), deployment helper (`scripts/git-push.js`), PM2 config (`ecosystem.config.cjs`), Playwright config (`playwright.config.js`), and E2E/visual test specs (`tests/*.spec.js`).
- HTML5 / CSS3 - Static multi-page frontend (`public/*.html`, `public/components/*.html`, `public/*.css`) and Vue SFC (`src/App.vue`).

## Runtime

- Node.js `>=20.0.0` (configured in `package.json` `engines`; production Jenkins deploy in `Jenkinsfile` targets Node `v24.4.0` via NVM).
- ES Modules (`"type": "module"` in `package.json`, `module: "NodeNext"` and `moduleResolution: "NodeNext"` in `tsconfig.json`).
- Production server runs with `--max-old-space-size=768` (`package.json` `start` script and `ecosystem.config.cjs`).
- pnpm (configured with `pnpm-workspace.yaml` allowing `bcrypt` and `esbuild` build scripts; CI runs `pnpm install --frozen-lockfile`).
- Lockfile: `pnpm-lock.yaml` (present).

## Frameworks

- Express `^5.1.0` - HTTP server, static file serving, session middleware, and REST API/auth routing (`server.ts`, `routes/api.ts`, `routes/auth.ts`).
- Vue.js `3` (`@vitejs/plugin-vue` `^6.0.4` and global CDN build in `public/private.html`) - Reactive client-side UI for the private dashboard (`public/scripts/private-vue.ts`) and revamped shell (`src/App.vue`).
- Tailwind CSS `^4.1.18` (`@tailwindcss/vite` `^4.1.18`) + DaisyUI `^5.5.18` - Utility-first styling and UI components (`vite.config.ts`, `src/App.vue`).
- Vitest `^4.0.18` - Unit/integration test runner configured for Node environment (`vitest.config.ts`, `tests/services.test.ts`).
- Playwright Test `^1.58.0` - Cross-browser E2E and visual regression testing across Chromium, Firefox, WebKit, Mobile Chrome, and Mobile Safari (`playwright.config.js`, `tests/private.spec.js`, `tests/visual.spec.js`).
- Vite `^7.3.1` - Frontend bundler (`root: 'public'`, `outDir: '../dist/client'`) with LightningCSS and `vite-plugin-static-copy` `^3.2.0` (`vite.config.ts`).
- `tsx` `^4.21.0` - TypeScript execution for backend dev (`pnpm dev:backend`) and CLI scripts (`pnpm pvp-gen`, `scripts/generate_pvp_ranks.ts`).
- `ts-node` `^10.9.2` - TypeScript execution dev dependency (`package.json`).

## Key Dependencies

- `bcrypt` `^6.0.0` - Password hashing and verification (`routes/auth.ts`, `scripts/hash-helper.ts`).
- `express-session` `^1.18.2` + `session-file-store` `^1.5.0` - File-backed server-side session management (`server.ts`).
- `express-rate-limit` `^8.2.1` - IP-based rate limiting for auth and data upload endpoints (`middlewares/rateLimiter.ts`).
- `node-fetch` `^2.7.0` - Server-side HTTP client for syncing Pokémon GO APIs and scraping Max Battles (`services/pokedexService.ts`, `services/raidBossService.ts`, `scripts/scrape_max_battles.ts`).
- `node-cron` `^4.2.1` - Scheduled background jobs for API data sync and rankings recalculation (`services/pokedexService.ts`, `services/playerDataService.ts`).
- `compression` `^1.8.1` - Gzip/deflate HTTP response compression (`server.ts`).
- `dotenv` `^17.3.1` - Loads `.env` environment variables into `process.env` (`config.ts`, `scripts/git-push.js`).
- `uuid` `^13.0.0` - Generates anonymized `publicId` identifiers for player profiles (`services/playerDataService.ts`).

## Configuration

- Configured via `.env` loaded in `config.ts` and `scripts/git-push.js` (template in `.env.example`).
- Key environment variables: `PORT` (defaults to `3000`), `SESSION_SECRET`, `GITHUB_USERNAME`, `GITHUB_TOKEN`, `NODE_ENV`.
- `tsconfig.json` - Targets `ESNext` with `NodeNext` module resolution, `strict: true`, outputs to `./dist`, excludes `node_modules`, `dist`, and `public`.
- `vite.config.ts` - Bundles multi-page HTML entry points (`public/index.html`, `public/login.html`, `public/register.html`, `public/private.html`) into `dist/client`, copies `public/components/*.html`, `public/sw.js`, and `public/assets/*`, and proxies `/api`, `/auth`, and `/data` to `http://localhost:3000` in dev.
- `vitest.config.ts` - Runs `tests/**/*.test.ts` in Node environment with globals enabled.
- `playwright.config.js` - Runs `tests/*.spec.js` against `http://localhost:3000` using `npm start` webServer.

## Platform Requirements

- Node.js `>=20.0.0` and `pnpm`.
- Local `.env` file based on `.env.example`.
- Dual dev servers: `pnpm dev:backend` (Express on port 3000) and `pnpm dev:frontend` (Vite dev server with API proxy).
- Linux server (`34.53.125.33` at `/var/www/poke` per `Jenkinsfile`) running PM2 (`ecosystem.config.cjs`) with `node --max-old-space-size=768 dist/server.js`.
- Persistent local filesystem directories (`data/` and `pgsharp_player_data/`) preserved across deployments.

<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

## Naming Patterns

- Backend services and middlewares use `camelCase` with `.ts` extension: `services/playerDataService.ts`, `services/pokedexService.ts`, `services/pvpService.ts`, `services/raidBossService.ts`, `services/userService.ts`, `middlewares/rateLimiter.ts`
- Backend routes and root entry/config files use lowercase `camelCase` with `.ts`: `routes/api.ts`, `routes/auth.ts`, `server.ts`, `config.ts`
- Utility/build scripts in `scripts/` use `snake_case` (`scripts/generate_pvp_ranks.ts`, `scripts/compile_pvp_binary.ts`, `scripts/scrape_max_battles.ts`, `scripts/debug_user_id.ts`, `scripts/simulate_level_cap.ts`, `scripts/simulate_pvp.ts`) or `kebab-case` (`scripts/git-push.js`, `scripts/hash-helper.ts`)
- Frontend scripts in `public/scripts/` mix `camelCase` (`public/scripts/loadHeader.ts`) and `kebab-case` (`public/scripts/health-check.ts`, `public/scripts/private-vue.ts`, `public/scripts/pvp-worker.ts`, `public/scripts/scroll-indicators.ts`)
- Vue single-file components in `src/` use `PascalCase`: `src/App.vue`
- Stylesheets in `public/` use `kebab-case`: `public/style-base.css`, `public/style-pokemon-card.css`, `public/style-theme-toggle.css`
- Test files use `*.test.ts` for Vitest (`tests/services.test.ts`) and `*.spec.js` for Playwright (`tests/private.spec.js`, `tests/visual.spec.js`)
- Use `camelCase` for functions and methods across backend and frontend: `findProjectRoot`, `readUsers`, `writeUsers`, `updateUserPreferences`, `getRank`, `checkForPokedexUpdates`, `stringToHslColor`, `renderPlayerBadge`, `getLevelFromCpm`
- Predicate/middleware functions use `is` or action prefixes: `isAuthenticated` (`routes/auth.ts`), `saveDataLimiter`, `authLimiter` (`middlewares/rateLimiter.ts`)
- Local variables and object properties use `camelCase`: `playerDataService`, `publicIdMap`, `hashedPassword`, `clientPath`, `staticOptions`
- Module-level configuration constants and file paths use `UPPER_SNAKE_CASE`: `DATA_DIR`, `RANKINGS_FILE`, `POKEDEX_FILE`, `PORT`, `SALT_ROUNDS`, `SESSION_SECRET` (`config.ts`), `NAME_SIZE`, `RANK_TABLE_SIZE`, `INDEX_ENTRY_SIZE` (`services/pvpService.ts`)
- ESM directory shims consistently define `__filename` and `__dirname` at module top:
- Use `PascalCase` for TypeScript interfaces: `User`, `UserPreferences` (`services/userService.ts`), `PokemonRarity`, `PokemonRankData`, `PlayerRankingSummary`, `Rankings` (`services/playerDataService.ts`), `PokedexEntry`, `HealthStatus` (`services/pokedexService.ts`), `RaidBoss`, `RaidBossData`, `RaidBossHealthStatus` (`services/raidBossService.ts`)

## Code Style

- No Prettier, EditorConfig, or Biome config is present in the repository.
- Backend TypeScript files (`server.ts`, `config.ts`, `routes/*.ts`, `services/*.ts`, `middlewares/*.ts`, `tests/services.test.ts`) use 4-space indentation, single quotes for strings, and semicolons.
- Frontend Vue/Vite files (`src/App.vue`, `vite.config.ts`, `tests/private.spec.js`, `tests/visual.spec.js`) use 2-space indentation, single quotes, and semicolons.
- Follow the indentation of the directory you are editing (4 spaces for backend/tests-ts, 2 spaces for `src/` and Playwright specs).
- No ESLint or Biome configuration exists.
- Type checking is enforced via TypeScript `strict: true` in `tsconfig.json` and run in CI (`Jenkinsfile`) with `pnpm tsc --noEmit`.
- Note: `tsconfig.json` excludes `public/` (`"exclude": ["node_modules", "dist", "public"]`), and all files in `public/scripts/` as well as several files in `scripts/` (`scripts/debug_user_id.ts`, `scripts/hash-helper.ts`, `scripts/simulate_level_cap.ts`, `scripts/simulate_pvp.ts`) carry `// @ts-nocheck` at line 1.
- New backend code in `services/`, `routes/`, `middlewares/`, `server.ts`, and `config.ts` must pass `tsc --noEmit` under `strict: true`.

## Import Organization

- `"type": "module"` is set in `package.json`, and `tsconfig.json` uses `"module": "NodeNext"` with `"moduleResolution": "NodeNext"`.
- Always use explicit `.js` extensions on relative TypeScript imports (e.g., `import config from './config.js';`, `import { readUsers } from '../services/userService.js';`).
- No path aliases (`@/` or `~/`) are configured; use relative paths.
- Playwright specs (`tests/private.spec.js`, `tests/visual.spec.js`) and `playwright.config.js` use CommonJS `require(...)`.

## Error Handling

- **Route handlers** (`routes/api.ts`, `routes/auth.ts`): Wrap async handlers in `try { ... } catch (error: any) { ... }`. Log the error with `console.error(...)` and return an appropriate HTTP status (`400`, `401`, `404`, `409`, `500`) with JSON `{ message: error.message }` (or `{ success: false, message: ... }` in `routes/auth.ts`, or plain text/HTML in `/register`).
- **Services**:
- **Input validation**: Performed inline at the top of route handlers (e.g., checking required fields in `routes/auth.ts`, checking `req.body.pokemon.length > 10500` in `routes/api.ts`, and checking `req.session.user` in authenticated routes).

## Logging

- Status and lifecycle logs in `server.ts`, `services/`, and `tests/services.test.ts` use emoji prefixes for visual scanning:
- Route error logs include the endpoint path (e.g., `console.error("Error in /api/rankings:", error);`).

## Comments

- Use section divider comments in longer files: `// --- Middleware ---`, `// --- Routes ---`, `// --- Start Server ---` (`server.ts`), `// --- CPM Table for Level Calculation ---` (`public/scripts/private-vue.ts`).
- Document non-obvious invariants, binary formats, or fallback reasons inline (e.g., `// Format Constants (must match scripts/compile_pvp_binary.js)` and `// IV Key: (atk << 8) | (def << 4) | sta` in `services/pvpService.ts`).
- Used selectively for shared utility functions and public helpers in `public/scripts/utils.ts` and `public/scripts/private-vue.ts` (`/** ... @param ... @returns ... */`), and for configuration notes in `config.ts`.
- Backend TypeScript services rely primarily on explicit TypeScript `interface` definitions and parameter/return type annotations rather than JSDoc blocks.

## Function Design

- Keep route handlers concise by delegating business logic and persistence to `services/*.ts`.
- Service modules range from small focused helpers (`services/userService.ts` at 48 lines) to larger domain modules (`services/pokedexService.ts` at 615 lines, `services/playerDataService.ts` at 647 lines).
- Express handlers type parameters explicitly as `(req: Request, res: Response)` or `(req: Request, res: Response, next: NextFunction)`.
- Service functions use positional parameters with explicit types and nullable/optional unions where appropriate (e.g., `form: string | null | undefined` in `services/pvpService.ts`).
- Service lookup/read functions return `Promise<T | null>` or empty collections (`[]`) when a record is missing (`getRank`, `updateUserPreferences`, `readUsers`).
- Async initialization functions return `Promise<void>`.

## Module Design

- Services (`services/userService.ts`, `services/pvpService.ts`, `services/pokedexService.ts`, `services/playerDataService.ts`, `services/raidBossService.ts`), `config.ts`, and `middlewares/rateLimiter.ts` export named symbols (`export const ...`, `export function ...`, `export interface ...`) AND a default export object (`export default { ... }`).
- `routes/auth.ts` exports `{ router }` and `isAuthenticated` as named exports; `routes/api.ts` exports `router` as `export default`.
- Frontend scripts in `public/scripts/` are classic browser scripts (non-module) that attach shared helpers to `window` (e.g., `window.stringToHslColor = stringToHslColor;` in `public/scripts/utils.ts`), whereas `src/App.vue` uses `<script setup lang="ts">` with Vue 3 Composition API.
- Not used. Modules are imported directly by file path.

<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

## System Overview

```text

```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| HTTP Server & Bootstrap | Initializes Express, CSP headers, file-backed sessions, static file serving, directory setup, service initialization, and background PvP binary regeneration | `server.ts` |
| Central Config | Resolves `rootDir` across dev/prod (`dist/`), defines all file paths under `data/` and `pgsharp_player_data/`, and loads `PORT` and `SESSION_SECRET` | `config.ts` |
| Auth Router | Handles `/register`, `/login`, `/logout`, `/me`, and `isAuthenticated` session guard middleware | `routes/auth.ts` |
| API Router | Exposes `/api/*` endpoints for rankings, player summaries/details, PGSharp data ingestion, private data, preferences, PvP ranks, combat moves, and health checks | `routes/api.ts` |
| Rate Limiters | Enforces IP-based rate limits (`authLimiter` and `saveDataLimiter`) | `middlewares/rateLimiter.ts` |
| Player Data Service | Manages public UUID mapping, computes global strongest/rarest/recent rankings on a 15-minute cron, ingests PGSharp JSON payloads, and serves public/private player views | `services/playerDataService.ts` |
| Pokedex Service | Fetches and hash-checks remote Pokédex, move, and type effectiveness JSONs hourly, generates minified client/server Pokédex variants, resolves sprites, type colors, and shiny rates | `services/pokedexService.ts` |
| PvP Service | Loads `data/user/generated/pvp_ranks.bin` into an in-memory `Buffer` + `Map` index for O(1) Great/Ultra/Master League IV rank lookups | `services/pvpService.ts` |
| Raid Boss Service | Fetches and transforms `raidboss.json` from `pokemon-go-api`, tracks SHA-512 hashes, and persists `raidboss-update-status.json` | `services/raidBossService.ts` |
| User Service | Reads and writes `data/private/users.json` and merges per-user dashboard preferences | `services/userService.ts` |
| Private Dashboard (Vue) | Client-side Vue 3 SPA (`private.html` + `private-vue.ts`) for inspecting personal Pokémon storage, IVs, PvP ranks, raid counters, and preferences | `public/scripts/private-vue.ts` |
| Public Dashboard | Vanilla TypeScript DOM scripts rendering global leaderboards, player detail modals, and live events/raid bosses/max battles | `public/scripts/public.ts` |
| PvP Binary Generator | Multi-threaded (`worker_threads`) generator for 4096 IV combinations per species/form, compiled into `pvp_ranks.bin` | `scripts/generate_pvp_ranks.ts` |

## Pattern Overview

- **No external database:** All state (player dumps, users, sessions, rankings, Pokédex caches, and binary PvP tables) is stored on the local filesystem under `data/` and `pgsharp_player_data/` and cached in service-level memory.
- **MPA with a Vue 3 Dashboard Island:** Public pages (`public/index.html`, `public/login.html`, `public/register.html`, `public/health-check.html`) use vanilla TypeScript modules (`public/scripts/*.ts`), while `public/private.html` mounts a Vue 3 app via CDN global (`Vue`) in `public/scripts/private-vue.ts`. An incomplete Tailwind/DaisyUI migration scaffold exists in `src/App.vue` (not yet wired into `vite.config.ts` build inputs).
- **Precomputed Binary & Minified Artifacts:** Heavy datasets are pre-processed into `data/user/generated/pvp_ranks.bin` (binary lookup table) and `data/user/generated/pokedex_client.json` (key-shortened JSON via `CLIENT_MAPPING` in `services/pokedexService.ts`).

## Layers

- Purpose: Renders public leaderboards, live event/raid/max-battle schedules, auth forms, health status, and the authenticated Pokémon inventory dashboard.
- Location: `public/*.html`, `public/components/*.html`, `public/scripts/*.ts`, `public/sw.js`
- Contains: Vanilla TS DOM controllers, Vue 3 composition app (`public/scripts/private-vue.ts`), Web Worker (`public/scripts/pvp-worker.ts`), and image-caching Service Worker (`public/sw.js`).
- Depends on: Express `/api/*`, `/auth` routes, `/data/*` static JSONs, and external image/font CDNs.
- Used by: End users via browser.
- Purpose: Terminates HTTP requests, applies compression/CSP/session/rate-limiting middleware, and routes to auth or API handlers.
- Location: `server.ts`, `routes/auth.ts`, `routes/api.ts`, `middlewares/rateLimiter.ts`
- Contains: Express 5 routers, `express-session` with `session-file-store`, `express-rate-limit` instances, and `isAuthenticated` guard.
- Depends on: `services/*` and `config.ts`.
- Used by: Client browser pages and external PGSharp app uploads (`POST /api/save-data`).
- Purpose: Encapsulates business logic, in-memory caches, external API synchronization, cron scheduling, and data transformations.
- Location: `services/*.ts`
- Contains: Singleton service objects (`playerDataService`, `pokedexService`, `raidBossService`, `userService`) and module-level stateful functions (`pvpService`).
- Depends on: `config.ts`, `fs/promises`, `node-fetch`, `node-cron`, `bcrypt`, `uuid`, and `scripts/scrape_max_battles.ts`.
- Used by: `server.ts`, `routes/auth.ts`, `routes/api.ts`, and `tests/services.test.ts`.
- Purpose: Performs CPU-intensive PvP rank generation, binary compilation, Max Battle scraping, and deployment/debug utilities.
- Location: `scripts/*.ts`, `scripts/*.js`
- Contains: `worker_threads` parallel rank calculator (`scripts/generate_pvp_ranks.ts`), binary serializer (`scripts/compile_pvp_binary.ts`), HTML scraper (`scripts/scrape_max_battles.ts`), and dev/deploy scripts.
- Depends on: `config.ts`, `data/user/generated/pokedex_modified.json`.
- Used by: `server.ts` (spawns `generate_pvp_ranks` via `child_process.exec` when `pvp_ranks.bin` is missing/stale) and `pokedexService.ts` (imports `scrapeMaxBattles`).
- Purpose: Stores raw, custom, generated, and private JSON/binary files and per-player PGSharp dumps.
- Location: `data/public/`, `data/private/`, `data/user/custom/`, `data/user/generated/`, `pgsharp_player_data/`
- Contains: JSON files, binary `pvp_ranks.bin`, and Express session files.
- Depends on: Local filesystem.
- Used by: `services/*` and static `/data` route in `server.ts`.

## Data Flow

### Primary Request Path (Authenticated Private Dashboard)

### PGSharp Data Ingestion & Global Rankings Flow

- **Server:** In-memory singleton state on `playerDataService` (`rankingsCache`, `publicIdMap`, `playerIdToPublicIdMap`), `pokedexService` (`pokedex`, `moveMap`, `shinyRates`, `healthStatus`), and `pvpService` (`pvpBuffer`, `pvpIndex`, `dataVersion`), backed by JSON/binary files on disk. Sessions are persisted to `data/private/sessions/` via `session-file-store`.
- **Client:** Local Vue `ref`/`computed` state in `public/scripts/private-vue.ts` synced with server preferences via `POST /api/update-preferences`.

## Key Abstractions

- Purpose: Group domain state, initialization, cron scheduling, and file I/O per domain.
- Examples: `services/playerDataService.ts`, `services/pokedexService.ts`, `services/raidBossService.ts`
- Pattern: Plain object literals exported as default (`export default serviceName`), with module-level `Buffer`/`Map` state in `services/pvpService.ts`.
- Purpose: Prevent exposing raw `playerSupportId` values in public URLs and API responses (`/api/player-detail/:publicId`).
- Examples: `services/playerDataService.ts` (`publicIdMap`, `playerIdToPublicIdMap`, `generatePublicId`, `getPlayerIdFromPublicId`)
- Pattern: Bidirectional `Map<string, string>` persisted to `data/private/publicIdMap.json` using UUIDv4.
- Purpose: Serve 4,096 IV rank lookups per species/form/league without parsing a multi-megabyte JSON file into JS objects.
- Examples: `services/pvpService.ts`, `scripts/compile_pvp_binary.ts`
- Pattern: Fixed-header binary format (`4-byte count` + `68-byte index entries` of `32B species + 32B form + 4B offset` + `3 × 8192B` `UInt16LE` rank tables indexed by `(atk << 8) | (def << 4) | sta`).

## Entry Points

- Location: `server.ts` (compiled to `dist/server.js` via `pnpm build`)
- Triggers: `pnpm dev:backend` (`tsx server.ts`), `pnpm start` (`node --max-old-space-size=768 dist/server.js`), or PM2 (`ecosystem.config.cjs`).
- Responsibilities: Creates data directories, initializes `pokedexService`, checks/spawns `generate_pvp_ranks` if `pvp_ranks.bin` is missing/stale, initializes `pvpService` and `playerDataService`, and listens on `config.PORT`.
- Location: `public/index.html`, `public/login.html`, `public/register.html`, `public/private.html`, `public/health-check.html`
- Triggers: `pnpm dev` / `pnpm dev:frontend` (proxies `/api`, `/auth`, `/data` to `http://localhost:3000` per `vite.config.ts`) or `pnpm build` (outputs to `dist/client/`).
- Responsibilities: Serves multi-page HTML shells and loads page-specific TypeScript modules from `public/scripts/`.
- Location: `scripts/generate_pvp_ranks.ts`, `scripts/compile_pvp_binary.ts`, `scripts/scrape_max_battles.ts`
- Triggers: `pnpm pvp-gen`, `child_process.exec` in `server.ts`, or hourly cron in `services/pokedexService.ts`.
- Responsibilities: Precompute PvP rankings/binaries and scrape Max Battle boss data.

## Architectural Constraints

- **Threading:** Main Express server runs on a single Node.js event loop (`--max-old-space-size=768` in `package.json` and `ecosystem.config.cjs`). CPU-heavy PvP rank generation is offloaded to a child process (`server.ts:118`) running `worker_threads` (`scripts/generate_pvp_ranks.ts`), and client-side PvP fallback calculations can run in `public/scripts/pvp-worker.ts`.
- **Global state:** Services hold mutable module-level singletons (`pvpBuffer`/`pvpIndex` in `services/pvpService.ts`; `rankingsCache`/`publicIdMap` in `services/playerDataService.ts`; `pokedex`/`healthStatus` in `services/pokedexService.ts`). Multi-process clustering (e.g., PM2 cluster mode) is not supported without externalizing state and file locks.
- **Filesystem race conditions:** `users.json`, `rankings.json`, and `publicIdMap.json` are read-modify-written with `fs.writeFile` without file locking.
- **Path resolution in prod vs dev:** `config.ts` walks up directories to locate `package.json` (`findProjectRoot`), while `server.ts:37` and `server.ts:91` use `__dirname` directly for `data/private/sessions` and `data/user/generated/pvp_ranks.bin` (assuming `dist/` sits directly under `rootDir`).
- **Two UI architectures in flight:** Production pages are served from `public/*.html` + `public/scripts/*.ts` (with `private-vue.ts` using global CDN `Vue`), while `src/App.vue` is an unmounted Vue SFC / Tailwind v4 / DaisyUI revamp prototype.

## Anti-Patterns

### Duplicated CPM Table and Pokedex Matching Logic

### Hardcoded Relative `__dirname` Paths Alongside `config.ts`

### Type-Checking Disabled on Frontend Scripts

## Error Handling

- **API routes (`routes/api.ts`):** Wrap async handlers in `try/catch`, log with `console.error`, and return `400`/`404`/`500` JSON `{ message }`.
- **File reads with fallback (`services/userService.ts`, `services/playerDataService.ts`):** Catch `ENOENT` to initialize defaults (`[]`, empty `Rankings`, or regenerate `publicIdMap.json` from `users.json`).
- **Remote sync resilience (`services/pokedexService.ts`):** Backs up `originalPokedexContent` in memory before overwriting `POKEDEX_RAW_FILE` and restores on failure; records per-source status in `healthStatus` and `STATUS_FILE`.

## Cross-Cutting Concerns

<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.agents/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-fast` for a trivial task inline, with no subagents and no PLAN.md
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
