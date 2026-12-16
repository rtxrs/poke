---
last_mapped_commit: ba55ae28940c0bcc5553fde97aa97cd735925c4e
last_mapped_at: 2026-12-16
---
<!-- refreshed: 2026-12-16 -->

# Architecture

**Analysis Date:** 2026-12-16

## System Overview

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                         Client / Browser Layer                          │
├─────────────────────┬──────────────────────────┬────────────────────────┤
│  Public Dashboard   │   Private Dashboard      │  Utility & Auth Pages  │
│  `public/index.html`│  `public/private.html`   │  `public/login.html`   │
│  `public/scripts/   │  `public/scripts/        │  `public/register.html`│
│   public.ts`,       │   private-vue.ts` (Vue3) │  `public/health-check. │
│   `events.ts`,      │  `public/scripts/        │   html`                │
│   `rankings.ts`     │   pvp-worker.ts` (Worker)│  `public/sw.js` (SW)   │
└──────────┬──────────┴─────────────┬────────────┴───────────┬────────────┘
           │ HTTP/JSON (/api/*, /auth, /data/*)              │
           ▼                        ▼                        ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      Express Server & Routing Layer                     │
│                               `server.ts`                               │
├──────────────────────────────┬──────────────────────────────────────────┤
│      Auth & Session Routes   │            REST API Routes               │
│       `routes/auth.ts`       │            `routes/api.ts`               │
│  `middlewares/rateLimiter.ts`│      `middlewares/rateLimiter.ts`        │
└──────────────┬───────────────┴─────────────────────┬────────────────────┘
               │                                     │
               ▼                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         Domain Service Layer                            │
├──────────────────┬──────────────────┬──────────────────┬────────────────┤
│ `services/       │ `services/       │ `services/       │ `services/     │
│  playerData      │  pokedexService  │  pvpService.ts`  │  userService.  │
│  Service.ts`     │  .ts`            │                  │  ts`           │
│                  │ `services/       │ (Binary Buffer   │                │
│                  │  raidBossService │  Lookup)         │                │
│                  │  .ts`            │                  │                │
└────────┬─────────┴────────┬─────────┴────────┬─────────┴───────┬────────┘
         │                  │                  │                 │
         ▼                  ▼                  ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                 File-System Store & Background Workers                  │
│  `data/public/`, `data/private/`, `data/user/`, `pgsharp_player_data/`  │
│  `scripts/generate_pvp_ranks.ts` (worker_threads)                       │
│  `scripts/compile_pvp_binary.ts`                                        │
│  `scripts/scrape_max_battles.ts`                                        │
└─────────────────────────────────────────────────────────────────────────┘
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

**Overall:** Layered Monolith with File-Based Persistence and Multi-Page Frontend (MPA + Vue 3 Island)

**Key Characteristics:**
- **No external database:** All state (player dumps, users, sessions, rankings, Pokédex caches, and binary PvP tables) is stored on the local filesystem under `data/` and `pgsharp_player_data/` and cached in service-level memory.
- **MPA with a Vue 3 Dashboard Island:** Public pages (`public/index.html`, `public/login.html`, `public/register.html`, `public/health-check.html`) use vanilla TypeScript modules (`public/scripts/*.ts`), while `public/private.html` mounts a Vue 3 app via CDN global (`Vue`) in `public/scripts/private-vue.ts`. An incomplete Tailwind/DaisyUI migration scaffold exists in `src/App.vue` (not yet wired into `vite.config.ts` build inputs).
- **Precomputed Binary & Minified Artifacts:** Heavy datasets are pre-processed into `data/user/generated/pvp_ranks.bin` (binary lookup table) and `data/user/generated/pokedex_client.json` (key-shortened JSON via `CLIENT_MAPPING` in `services/pokedexService.ts`).

## Layers

**Presentation Layer (Client):**
- Purpose: Renders public leaderboards, live event/raid/max-battle schedules, auth forms, health status, and the authenticated Pokémon inventory dashboard.
- Location: `public/*.html`, `public/components/*.html`, `public/scripts/*.ts`, `public/sw.js`
- Contains: Vanilla TS DOM controllers, Vue 3 composition app (`public/scripts/private-vue.ts`), Web Worker (`public/scripts/pvp-worker.ts`), and image-caching Service Worker (`public/sw.js`).
- Depends on: Express `/api/*`, `/auth` routes, `/data/*` static JSONs, and external image/font CDNs.
- Used by: End users via browser.

**HTTP & Middleware Layer:**
- Purpose: Terminates HTTP requests, applies compression/CSP/session/rate-limiting middleware, and routes to auth or API handlers.
- Location: `server.ts`, `routes/auth.ts`, `routes/api.ts`, `middlewares/rateLimiter.ts`
- Contains: Express 5 routers, `express-session` with `session-file-store`, `express-rate-limit` instances, and `isAuthenticated` guard.
- Depends on: `services/*` and `config.ts`.
- Used by: Client browser pages and external PGSharp app uploads (`POST /api/save-data`).

**Domain Service Layer:**
- Purpose: Encapsulates business logic, in-memory caches, external API synchronization, cron scheduling, and data transformations.
- Location: `services/*.ts`
- Contains: Singleton service objects (`playerDataService`, `pokedexService`, `raidBossService`, `userService`) and module-level stateful functions (`pvpService`).
- Depends on: `config.ts`, `fs/promises`, `node-fetch`, `node-cron`, `bcrypt`, `uuid`, and `scripts/scrape_max_battles.ts`.
- Used by: `server.ts`, `routes/auth.ts`, `routes/api.ts`, and `tests/services.test.ts`.

**CLI & Batch Processing Layer:**
- Purpose: Performs CPU-intensive PvP rank generation, binary compilation, Max Battle scraping, and deployment/debug utilities.
- Location: `scripts/*.ts`, `scripts/*.js`
- Contains: `worker_threads` parallel rank calculator (`scripts/generate_pvp_ranks.ts`), binary serializer (`scripts/compile_pvp_binary.ts`), HTML scraper (`scripts/scrape_max_battles.ts`), and dev/deploy scripts.
- Depends on: `config.ts`, `data/user/generated/pokedex_modified.json`.
- Used by: `server.ts` (spawns `generate_pvp_ranks` via `child_process.exec` when `pvp_ranks.bin` is missing/stale) and `pokedexService.ts` (imports `scrapeMaxBattles`).

**Persistence Layer:**
- Purpose: Stores raw, custom, generated, and private JSON/binary files and per-player PGSharp dumps.
- Location: `data/public/`, `data/private/`, `data/user/custom/`, `data/user/generated/`, `pgsharp_player_data/`
- Contains: JSON files, binary `pvp_ranks.bin`, and Express session files.
- Depends on: Local filesystem.
- Used by: `services/*` and static `/data` route in `server.ts`.

## Data Flow

### Primary Request Path (Authenticated Private Dashboard)

1. User navigates to `/me` (`routes/auth.ts:100`), which checks `isAuthenticated` (`routes/auth.ts:25`) and serves `public/private.html` (or `dist/client/private.html` in production).
2. `public/scripts/private-vue.ts` initializes the Vue 3 app and fetches `/api/private-data` (`routes/api.ts:93`), `/api/combat-moves` (`routes/api.ts:17`), `/api/moves` (`routes/api.ts:178`), and `/data/user/generated/pokedex_client.json`.
3. `playerDataService.getPrivatePlayerData(playerId)` (`services/playerDataService.ts:625`) reads `pgsharp_player_data/<playerId>.json`, enriches `account` with `userId`, `publicId`, and `preferences` from `data/private/users.json`, and attaches `pvpService.getDataVersion()`.
4. The client posts Pokémon batches to `POST /api/pvp-ranks` (`routes/api.ts:140`), where `pvpService.getRank()` (`services/pvpService.ts:63`) performs O(1) `Buffer.readUInt16LE()` lookups across Great, Ultra, and Master leagues.

### PGSharp Data Ingestion & Global Rankings Flow

1. External PGSharp client posts player JSON (up to 10 MB, max 10,500 Pokémon) to `POST /api/save-data` (`routes/api.ts:80`) guarded by `saveDataLimiter`.
2. `playerDataService.savePlayerData()` (`services/playerDataService.ts:449`) writes `pgsharp_player_data/<playerId>.json`, upserts the player in `data/private/users.json`, and calls `updateRecentPlayersOnly()` (`services/playerDataService.ts:474`) to update `recentPlayers` in `data/private/rankings.json` and `rankingsCache`.
3. Every 15 minutes (`0,15,30,45 * * * *`), `playerDataService.scheduleRankingsUpdate()` (`services/playerDataService.ts:145`) runs `generateAndSaveRankings()` (`services/playerDataService.ts`) across all files in `pgsharp_player_data/` to recompute `strongestPokemon` and `rarestPokemon`, writing `data/private/rankings.json` and updating `rankingsCache`.
4. Public clients (`public/scripts/public.ts`) fetch `GET /api/rankings` (`routes/api.ts:37`), which uses `lastHeavyUpdate` as an `ETag` and returns `304` when `req.fresh` is true.

**State Management:**
- **Server:** In-memory singleton state on `playerDataService` (`rankingsCache`, `publicIdMap`, `playerIdToPublicIdMap`), `pokedexService` (`pokedex`, `moveMap`, `shinyRates`, `healthStatus`), and `pvpService` (`pvpBuffer`, `pvpIndex`, `dataVersion`), backed by JSON/binary files on disk. Sessions are persisted to `data/private/sessions/` via `session-file-store`.
- **Client:** Local Vue `ref`/`computed` state in `public/scripts/private-vue.ts` synced with server preferences via `POST /api/update-preferences`.

## Key Abstractions

**Singleton Service Objects:**
- Purpose: Group domain state, initialization, cron scheduling, and file I/O per domain.
- Examples: `services/playerDataService.ts`, `services/pokedexService.ts`, `services/raidBossService.ts`
- Pattern: Plain object literals exported as default (`export default serviceName`), with module-level `Buffer`/`Map` state in `services/pvpService.ts`.

**Public/Private ID Indirection:**
- Purpose: Prevent exposing raw `playerSupportId` values in public URLs and API responses (`/api/player-detail/:publicId`).
- Examples: `services/playerDataService.ts` (`publicIdMap`, `playerIdToPublicIdMap`, `generatePublicId`, `getPlayerIdFromPublicId`)
- Pattern: Bidirectional `Map<string, string>` persisted to `data/private/publicIdMap.json` using UUIDv4.

**Binary PvP Rank Table:**
- Purpose: Serve 4,096 IV rank lookups per species/form/league without parsing a multi-megabyte JSON file into JS objects.
- Examples: `services/pvpService.ts`, `scripts/compile_pvp_binary.ts`
- Pattern: Fixed-header binary format (`4-byte count` + `68-byte index entries` of `32B species + 32B form + 4B offset` + `3 × 8192B` `UInt16LE` rank tables indexed by `(atk << 8) | (def << 4) | sta`).

## Entry Points

**Backend HTTP Server:**
- Location: `server.ts` (compiled to `dist/server.js` via `pnpm build`)
- Triggers: `pnpm dev:backend` (`tsx server.ts`), `pnpm start` (`node --max-old-space-size=768 dist/server.js`), or PM2 (`ecosystem.config.cjs`).
- Responsibilities: Creates data directories, initializes `pokedexService`, checks/spawns `generate_pvp_ranks` if `pvp_ranks.bin` is missing/stale, initializes `pvpService` and `playerDataService`, and listens on `config.PORT`.

**Frontend Vite Dev/Build Entry Points:**
- Location: `public/index.html`, `public/login.html`, `public/register.html`, `public/private.html`, `public/health-check.html`
- Triggers: `pnpm dev` / `pnpm dev:frontend` (proxies `/api`, `/auth`, `/data` to `http://localhost:3000` per `vite.config.ts`) or `pnpm build` (outputs to `dist/client/`).
- Responsibilities: Serves multi-page HTML shells and loads page-specific TypeScript modules from `public/scripts/`.

**Batch CLI Scripts:**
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

**What happens:** The 109-entry `CPM_TABLE` and `getPokedexEntry` form-matching logic are duplicated across `public/scripts/private-vue.ts`, `public/scripts/public.ts`, `public/scripts/pvp-worker.ts`, `scripts/generate_pvp_ranks.ts`, and `services/playerDataService.ts`.
**Why it's wrong:** Level caps, CPM precision, or regional/costume form resolution fixes must be applied in multiple files and can drift between server rankings, client display, and PvP calculations.
**Do this instead:** Centralize shared constants and Pokédex form resolution helpers in a shared module or serve canonical computed values from `services/pokedexService.ts`.

### Hardcoded Relative `__dirname` Paths Alongside `config.ts`

**What happens:** `server.ts:37` (`path.join(__dirname, 'data/private/sessions')`) and `server.ts:91` (`path.join(__dirname, 'data/user/generated/pvp_ranks.bin')`) construct paths relative to `__dirname` instead of using `config.DATA_DIR` and `config.PVP_RANKS_BINARY_FILE`.
**Why it's wrong:** In compiled `dist/server.js`, `__dirname` is `<root>/dist`, which diverges from `<root>/data/...` used by `config.ts`.
**Do this instead:** Always import path constants from `config.ts` (`config.DATA_DIR`, `config.PVP_RANKS_BINARY_FILE`) as done in `services/pvpService.ts` and `services/playerDataService.ts`.

### Type-Checking Disabled on Frontend Scripts

**What happens:** `public/scripts/private-vue.ts`, `public/scripts/public.ts`, and `public/scripts/pvp-worker.ts` begin with `// @ts-nocheck`, and `tsconfig.json` excludes `public/`.
**Why it's wrong:** `pnpm tsc --noEmit` does not catch type errors or broken API contract assumptions in client scripts.
**Do this instead:** Gradually remove `// @ts-nocheck` and define shared API response interfaces used by both `routes/api.ts` and `public/scripts/*.ts`.

## Error Handling

**Strategy:** Try/catch blocks at route and service boundaries with console logging and HTTP JSON/text error responses; startup failures exit the process (`process.exit(1)` in `server.ts:140`).

**Patterns:**
- **API routes (`routes/api.ts`):** Wrap async handlers in `try/catch`, log with `console.error`, and return `400`/`404`/`500` JSON `{ message }`.
- **File reads with fallback (`services/userService.ts`, `services/playerDataService.ts`):** Catch `ENOENT` to initialize defaults (`[]`, empty `Rankings`, or regenerate `publicIdMap.json` from `users.json`).
- **Remote sync resilience (`services/pokedexService.ts`):** Backs up `originalPokedexContent` in memory before overwriting `POKEDEX_RAW_FILE` and restores on failure; records per-source status in `healthStatus` and `STATUS_FILE`.

## Cross-Cutting Concerns

**Logging:** `console.log` / `console.warn` / `console.error` with emoji prefixes (`✅`, `❌`, `⚠️`, `🔄`, `📅`); no structured logger.
**Validation:** Manual presence/bounds checks in route handlers (e.g., `pokemon.length > 10500` in `routes/api.ts:82`, required fields in `routes/auth.ts:38`, array check in `routes/api.ts:143`); no schema validation library.
**Authentication:** Cookie-backed `express-session` (`session-file-store`, 24-hour TTL) storing `{ username, playerId }`, `bcrypt` password hashing (`SALT_ROUNDS = 10`), `isAuthenticated` middleware redirecting unauthenticated `/me` requests to `/login.html` (while `/api/private-data` and `/api/update-preferences` also check `req.session.user` and return `401`).

---

*Architecture analysis: 2026-12-16*
