---
last_mapped_commit: ba55ae28940c0bcc5553fde97aa97cd735925c4e
last_mapped_at: 2026-12-16
---
# Codebase Concerns

**Analysis Date:** 2026-12-16

## Tech Debt

**Monolithic Frontend Script (`@ts-nocheck`):**
- Issue: The entire private dashboard Vue application lives in a single 2,665-line script with duplicate `// @ts-nocheck` headers, bypassing TypeScript type checking (`tsconfig.json` also excludes `public`).
- Files: `public/scripts/private-vue.ts` (lines 1-2,665), `tsconfig.json` (line 17)
- Impact: Type errors, broken API contracts, and refactoring regressions go undetected at build time; `vite.config.ts` bundles without type-checking frontend scripts, and every script under `public/scripts/` and most of `scripts/` disables TypeScript via `// @ts-nocheck`.
- Fix approach: Remove `// @ts-nocheck` incrementally, split `public/scripts/private-vue.ts` into composable modules/Vue SFCs under `src/`, and enable `vue-tsc` or `tsc` checks for client code.

**Duplicated Environment/Path Resolution:**
- Issue: Production vs. development path detection (`isProd` and `clientPath`) is duplicated between `server.ts` and `routes/auth.ts`, while `server.ts` also hardcodes `__dirname`-relative paths instead of using `config.ts`.
- Files: `server.ts` (lines 37, 60-61, 91, 112), `routes/auth.ts` (lines 14-15), `config.ts` (lines 29-48)
- Impact: Divergent path logic between entrypoints and routes; `server.ts` looks for `data/` inside `dist/` in production builds rather than `config.DATA_DIR`.
- Fix approach: Centralize `clientPath` and `isProd` in `config.ts` and reference `config.PVP_RANKS_BINARY_FILE` and `config.DATA_DIR` everywhere.

**Legacy/Dual Frontend Architecture:**
- Issue: Both a Vue 3 SFC entry (`src/App.vue`) and vanilla/global-Vue MPA scripts (`public/index.html`, `public/private.html`, `public/scripts/*.ts`) coexist, with `public/scripts/private-vue.ts` relying on global `Vue` instead of ES module imports.
- Files: `src/App.vue`, `public/private.html`, `public/scripts/private-vue.ts`, `vite.config.ts` (lines 44-51)
- Impact: Unclear ownership of UI components, global namespace coupling, and difficulty introducing shared TypeScript types or unit tests for UI logic.
- Fix approach: Consolidate client code into ES modules / Vue SFCs with explicit imports and shared types.

**Module-Level Side Effect in Scraper Script:**
- Issue: `scripts/scrape_max_battles.ts` unconditionally invokes `scrapeMaxBattles().catch(() => process.exit(1))` at module top level without a main-module guard, and is imported directly by `services/pokedexService.ts`.
- Files: `scripts/scrape_max_battles.ts` (lines 109-112), `services/pokedexService.ts` (line 21)
- Impact: Importing `pokedexService.ts` immediately triggers a network scrape of `https://www.snacknap.com/max-battles` and can terminate the entire server or test runner with `process.exit(1)` if the external site is unreachable.
- Fix approach: Guard the top-level execution with `import.meta.url` check or move the scraper logic into `services/` and keep `scripts/scrape_max_battles.ts` as a thin CLI wrapper.

## Known Bugs

**Production `dist/` Path Mismatch for Sessions and PvP Binary:**
- Issue: `server.ts` initializes `FileStore` at `path.join(__dirname, 'data/private/sessions')` and checks `PVP_BINARY_PATH` at `path.join(__dirname, 'data/user/generated/pvp_ranks.bin')`. When compiled to `dist/server.js`, `__dirname` is `<root>/dist`, whereas `config.DATA_DIR` and `services/pvpService.ts` read from `<root>/data`.
- Symptoms: In production (`node dist/server.js`), sessions are written to `dist/data/private/sessions` (which is not created by `directories` setup and is wiped on rebuilds), and `server.ts` fails to find `pvp_ranks.bin` on startup, triggering unnecessary background regeneration on every boot.
- Files: `server.ts` (lines 37, 91, 118), `services/pvpService.ts` (line 10), `config.ts` (lines 29, 46)
- Trigger: Running `pnpm build && pnpm start` (`node dist/server.js`).
- Workaround: None in code; `config.PVP_RANKS_BINARY_FILE` and `path.join(config.DATA_DIR, 'private/sessions')` should be used instead of `__dirname`.

**Payload Field Mismatch Bypassing Pokémon Count Limit:**
- Issue: `POST /api/save-data` checks `req.body.pokemon && req.body.pokemon.length > 10500` (singular `pokemon`), whereas `playerDataService.savePlayerData` and `updateRecentPlayersOnly` read `data.pokemons` (plural `pokemons`).
- Symptoms: Uploads with more than 10,500 Pokémon in `pokemons` bypass the validation check. Additionally, if `playerData.pokemons` is omitted in a valid-looking payload with `account` and `player`, `updateRecentPlayersOnly` throws a `TypeError` calling `.find()` on `undefined`.
- Files: `routes/api.ts` (lines 82-84), `services/playerDataService.ts` (lines 487, 533, 564)
- Trigger: `POST /api/save-data` with `{ account, player, pokemons: [...] }` exceeding 10,500 items or missing `pokemons`.
- Workaround: None.

**Stale `ETag` on `/api/rankings` After Recent Player Updates:**
- Issue: `/api/rankings` sets `ETag` from `rankings.lastHeavyUpdate`, but `playerDataService.updateRecentPlayersOnly()` updates `rankings.recentPlayers` and writes `RANKINGS_FILE` without updating `lastHeavyUpdate`.
- Symptoms: Clients caching `/api/rankings` receive `304 Not Modified` even after new player uploads change `recentPlayers`, until the 15-minute cron job runs `generateAndSaveRankings()`.
- Files: `routes/api.ts` (lines 41-46), `services/playerDataService.ts` (lines 474-510)
- Trigger: Uploading new player data via `POST /api/save-data` and polling `GET /api/rankings` with `If-None-Match`.
- Workaround: Hard-refresh or wait up to 15 minutes for the cron job.

**`pnpm` vs `npm` Mismatch in Playwright `webServer`:**
- Issue: `playwright.config.js` starts the test server with `command: 'npm start'`, while the project uses `pnpm` (`pnpm-lock.yaml`, `pnpm-workspace.yaml`) and `package.json` `start` expects `dist/server.js` to already be built.
- Symptoms: Running Playwright tests without a prior `pnpm build` fails to start the server.
- Files: `playwright.config.js` (line 54), `package.json` (line 7)
- Trigger: Running `npx playwright test` on a clean checkout.
- Workaround: Run `pnpm build` before running Playwright.

## Security Considerations

**Public Exposure of `data/private/` via Static Middleware:**
- Risk: `server.ts` mounts `app.use('/data', express.static(config.DATA_DIR, staticOptions))`. `config.DATA_DIR` (`data/`) contains `data/private/users.json` (usernames, `playerId`s, bcrypt password hashes, preferences), `data/private/sessions/` (active session files), `data/private/publicIdMap.json`, and `data/private/rankings.json`. Any unauthenticated client can download `GET /data/private/users.json` or session files directly.
- Files: `server.ts` (line 64), `config.ts` (lines 29-36, 56)
- Current mitigation: None.
- Recommendations: Serve only `path.join(config.DATA_DIR, 'public')` and `path.join(config.DATA_DIR, 'user/generated')` (whitelisted assets) under `/data`, never the parent `DATA_DIR`.

**Passwordless Authentication & Publicly Leaked `playerId`:**
- Risk: `POST /login` allows logging in with only `{ playerId }` without any password (`if (playerId) { user = users.find(u => u.playerId === playerId); }`), and also skips password verification if `user.password` is empty (`user.password !== ""`). Simultaneously, `GET /api/public-data` and `GET /api/rankings` return every player's `playerId` in public responses. Any attacker can read `playerId` from `/api/public-data` or `/api/rankings` and immediately authenticate as any user via `POST /login`.
- Files: `routes/auth.ts` (lines 71-83), `services/playerDataService.ts` (lines 413, 490, 546)
- Current mitigation: `authLimiter` limits login attempts to 10 per 15 minutes per IP.
- Recommendations: Remove `playerId`-only login from `POST /login` (or require a password/signed token), require a password for all web logins, and strip `playerId` from `/api/public-data` and `/api/rankings` (expose only `publicId`).

**Unauthenticated `/api/save-data` & Arbitrary File Write via Path Traversal:**
- Risk: `POST /api/save-data` has no authentication or shared-secret verification, and `playerDataService.savePlayerData()` writes to `path.join(DATA_PATH, `${playerId}.json`)` using `data.account.playerSupportId` without path-traversal validation. An attacker can overwrite arbitrary `.json` files (including `../data/private/users.json` or `../package.json` depending on permissions) or overwrite any existing player's data.
- Files: `routes/api.ts` (lines 80-91), `services/playerDataService.ts` (lines 452, 461)
- Current mitigation: `saveDataLimiter` (100 requests per 15 min per IP) and 10MB JSON body limit.
- Recommendations: Validate `playerId` strictly (e.g., `/^[a-zA-Z0-9_-]{8,64}$/` and `path.resolve` containment check inside `DATA_PATH`) in `savePlayerData`, `getPlayerDetail`, and `getPrivatePlayerData`, and authenticate uploaders (e.g., per-user upload token or API key).

**Weak Hardcoded `SESSION_SECRET` Fallback & Cookie Flags:**
- Risk: `config.ts` falls back to `'your-secret-key-goes-here'` if `SESSION_SECRET` is unset, and `server.ts` configures `session()` without `cookie.httpOnly`, `cookie.sameSite`, or `cookie.secure` in production.
- Files: `config.ts` (line 59), `server.ts` (lines 35-45)
- Current mitigation: `.env` / `.env.example` documents `SESSION_SECRET`.
- Recommendations: Fail fast on startup in production if `SESSION_SECRET` is missing or default, and set `cookie: { httpOnly: true, sameSite: 'lax', secure: isProd, maxAge: 86400000 }`.

**XSS Exposure via `innerHTML` and `v-html`:**
- Risk: Multiple frontend scripts interpolate server/API values (player names, error messages, Pokémon names, rank data) directly into `innerHTML` and `v-html` without HTML escaping. Combined with unauthenticated `POST /api/save-data`, a malicious `account.name` could inject scripts into public and private dashboards. Note also that `server.ts` CSP allows `'unsafe-inline'` and `'unsafe-eval'`.
- Files: `public/scripts/public.ts` (lines 41, 126, 216, 312, 323, 340, 355), `public/scripts/events.ts` (lines 156, 402, 630), `public/scripts/loadHeader.ts` (lines 110, 132), `public/scripts/private-vue.ts` (lines 397, 2587), `public/private.html` (lines 49, 168, 197), `server.ts` (line 29)
- Current mitigation: Basic CSP header in `server.ts`, though weakened by `'unsafe-inline'` and `'unsafe-eval'`.
- Recommendations: Escape all dynamic strings before `innerHTML` insertion (or use `textContent` / DOM builders), validate/sanitize `account.name` on ingestion, and tighten CSP.

**`git-push.js` Token Embedding in Command String:**
- Risk: `scripts/git-push.js` embeds `GITHUB_USERNAME` and `GITHUB_TOKEN` directly into a URL passed to `execSync(\`git push "${remoteUrl}"\`)`. If the command fails or is logged by a process monitor, the token can leak into shell/process logs.
- Files: `scripts/git-push.js` (lines 32-40)
- Current mitigation: `GITHUB_USERNAME` and `GITHUB_TOKEN` are read from `.env` (not committed).
- Recommendations: Use `GIT_ASKPASS` or SSH keys instead of embedding tokens in CLI arguments.

## Performance Bottlenecks

**Full-Directory Read & Parse on `/api/public-data`:**
- Problem: `getPublicPlayerSummaries()` reads and `JSON.parse`s every player `.json` file in `pgsharp_player_data/` concurrently (`Promise.all`) on every HTTP request to `GET /api/public-data`. Each file can contain up to 10,500 Pokémon.
- Files: `services/playerDataService.ts` (lines 523-552), `routes/api.ts` (lines 55-63)
- Cause: No in-memory or disk summary cache; full player dumps are re-parsed per request.
- Improvement path: Cache player summaries in memory (invalidated only on `savePlayerData` for that `playerId`) or read from the precomputed `rankings.json` / a dedicated `summaries.json` index.

**O(N * 50 log 50) Sorting Inside Rankings Loop:**
- Problem: `_calculatePokemonRankings()` calls `list.sort((a, b) => b[scoreField] - a[scoreField])` after pushing every single Pokémon across all players, and reads all player files sequentially.
- Files: `services/playerDataService.ts` (lines 243-247, 357-360)
- Cause: Maintaining top-50 candidate lists via full array re-sort on every item rather than a bounded min-heap or periodic prune.
- Improvement path: Use a 50-element min-heap or threshold filter (`score > minTop50Score`) before inserting/sorting.

**Synchronous File I/O in `scrapeMaxBattles`:**
- Problem: `scrapeMaxBattles()` uses `fs.readFileSync` on `pokedex_modified.json` and `fs.writeFileSync` on `max_battles.json`, blocking the Node.js event loop during startup and hourly cron runs.
- Files: `scripts/scrape_max_battles.ts` (lines 16, 98), `services/pokedexService.ts` (lines 422, 479)
- Cause: Script was written as a standalone CLI tool and imported directly into the Express server.
- Improvement path: Convert `fs.readFileSync`/`fs.writeFileSync` to `fs.promises` async equivalents.

## Fragile Areas

**Flat-File JSON Persistence Without Locking or Atomic Writes:**
- Files: `services/userService.ts` (lines 16-28, 30-46), `services/playerDataService.ts` (lines 154-164, 437, 461-468, 508), `services/raidBossService.ts` (lines 120, 132)
- Why fragile: `users.json`, `publicIdMap.json`, `rankings.json`, and `<playerId>.json` are read, mutated in memory, and overwritten directly with `fs.writeFile`. Concurrent requests (`/register`, `/api/update-preferences`, `/api/save-data`, cron `generateAndSaveRankings`) can cause lost updates or truncated/corrupt JSON on crash.
- Safe modification: Wrap writes in a per-file async mutex/queue and write to a temp file followed by `fs.rename` (atomic on POSIX).
- Test coverage: No concurrency or crash-recovery tests exist.

**External HTML Scraping for Max Battles:**
- Files: `scripts/scrape_max_battles.ts` (lines 11, 57-80)
- Why fragile: Parses `https://www.snacknap.com/max-battles` using `indexOf('id="to-cards"')` and regexes (`class="to-card"\s+data-tier="t(\d+)"`, `/assets/img/is_shiny-dark.png`). Any markup or CSS class change on the third-party site silently produces empty or broken `max_battles.json`.
- Safe modification: Add schema/count assertions before overwriting `MAX_BATTLES_FILE` so a broken scrape does not wipe existing data.
- Test coverage: None.

**Service Worker Cache Matching:**
- Files: `public/sw.js` (lines 30-65)
- Why fragile: `ALLOWED_HOSTS.some(host => url.hostname.endsWith(host))` uses suffix matching without a leading dot, and `fetch` handler lacks error fallback when offline and uncached.
- Safe modification: Match exact hostnames or `.domain` suffixes and add `.catch()` fallback handling.
- Test coverage: None.

**Frontend Sprite & Form Matching Logic:**
- Files: `services/pokedexService.ts` (lines 521-599), `services/playerDataService.ts` (lines 218-238)
- Why fragile: Relies on string normalization heuristics (`replace(/_/g, '').replace(/-/g, '')`, `includes(...)`, special-casing `pokemonId === 201` for Unown) to map PGSharp `formName`/`costume` to `pokemon-go-api` `assetForms`.
- Safe modification: Verify against real player dumps in `pgsharp_player_data/` whenever changing normalization rules.
- Test coverage: `tests/services.test.ts` tests only the first Pokémon of the first player file.

## Scaling Limits

**768 MB Heap Limit vs. In-Memory Buffers & Full JSON Loads:**
- Current capacity: `package.json` (`start`) and `ecosystem.config.cjs` cap Node.js heap at `--max-old-space-size=768`. `pvpService` loads `pvp_ranks.bin` into a single `Buffer` in memory, `pokedexService` holds the full Pokédex object in memory, and `playerDataService` reads/parses all player files during rankings generation and `/api/public-data`.
- Limit: As the number of player files in `pgsharp_player_data/` grows (each up to ~10,500 Pokémon, several MB of JSON), concurrent `/api/public-data` requests or `/api/save-data` + cron rankings can exceed 768 MB and trigger OOM restarts under PM2.
- Scaling path: Stream or cache player summaries instead of `Promise.all` full-file reads, and migrate player/user storage from flat JSON files to SQLite or PostgreSQL.

**File-Based Session Store:**
- Current capacity: `session-file-store` stores one file per session on disk.
- Limit: High session churn creates thousands of small files in `data/private/sessions` and slows directory scans.
- Scaling path: Move to Redis or a database-backed session store if user count grows.

## Dependencies at Risk

**`node-fetch` v2 (`^2.7.0`):**
- Risk: `node-fetch` v2 is legacy/maintenance-only while the project already targets Node.js `>=20.0.0` (`package.json` line 49), which includes native `fetch`.
- Impact: Unnecessary dependency and type mismatch risk (`@types/node-fetch`).
- Migration plan: Replace `import fetch from 'node-fetch'` in `services/pokedexService.ts`, `services/raidBossService.ts`, and `scripts/scrape_max_battles.ts` with Node's built-in `fetch`.

**`@types/uuid` (`^10.0.0`) with `uuid` (`^13.0.0`):**
- Risk: Major version mismatch between `uuid` v13 and `@types/uuid` v10, which is worked around in `services/playerDataService.ts` (lines 9, 90-91) using `let uuidv4: any` and dynamic `import('uuid')`.
- Impact: Untyped UUID generation and unnecessary dynamic import.
- Migration plan: Use Node's built-in `crypto.randomUUID()` or upgrade/align `uuid` types.

**Unpinned / CDN Runtime Dependencies in CSP & HTML:**
- Risk: `server.ts` CSP (line 29) and client HTML rely on `unpkg.com` and external image hosts (`raw.githubusercontent.com`, `leekduck.com`, `*.raids.nl`). If `unpkg.com` is slow or compromised, Vue/client libraries fail or execute untrusted code.
- Impact: Availability and supply-chain risk for frontend pages.
- Migration plan: Bundle frontend dependencies locally via Vite instead of loading from `unpkg.com`.

## Missing Critical Features

**Authentication for Data Ingestion (`POST /api/save-data`):**
- Problem: No API key, signature, or user secret is required to upload player data.
- Blocks: Protecting player accounts from data tampering and preventing arbitrary file creation.

**Password Reset / Account Recovery & CSRF Protection:**
- Problem: `routes/auth.ts` has `/register`, `/login`, `/logout`, and `/me`, but no password reset flow and no CSRF tokens on state-changing `POST` endpoints (`/register`, `/login`, `/api/update-preferences`).
- Blocks: Safe account management and protection against cross-site state changes.

## Test Coverage Gaps

**Authentication, Authorization, and API Route Tests:**
- What's not tested: `routes/auth.ts` (`/register`, `/login`, `/logout`, `/me`, `isAuthenticated`), `routes/api.ts` (`/save-data`, `/private-data`, `/update-preferences`, `/pvp-ranks`, `/public-data`, `/rankings`, `/player-detail/:publicId`), and `middlewares/rateLimiter.ts` have zero unit or integration tests.
- Files: `routes/auth.ts`, `routes/api.ts`, `middlewares/rateLimiter.ts`
- Risk: Auth bypasses, path traversal, and API regressions (such as the `pokemon` vs `pokemons` check) go completely undetected.
- Priority: High

**PvP Service & Binary Rank Lookup:**
- What's not tested: `services/pvpService.ts` (`init`, `getRank` binary offset math) and `scripts/compile_pvp_binary.ts` have no Vitest tests.
- Files: `services/pvpService.ts`, `scripts/compile_pvp_binary.ts`
- Risk: Binary format drift or off-by-one IV/league offset bugs silently return wrong PvP ranks.
- Priority: High

**Raid Boss & Max Battle Updaters:**
- What's not tested: `services/raidBossService.ts` (`transformRaidBossData`, `updateRaidBosses`) and `scripts/scrape_max_battles.ts` have no unit tests.
- Files: `services/raidBossService.ts`, `scripts/scrape_max_battles.ts`
- Risk: Upstream API or HTML changes break raid/max-battle data silently.
- Priority: Medium

**Data-Dependent Vitest Suite (`tests/services.test.ts`):**
- What's not tested: `tests/services.test.ts` relies on real files in `pgsharp_player_data/` (skipping assertions if empty) and does not test `savePlayerData`, `updateRecentPlayersOnly`, `getPrivatePlayerData`, or `userService.ts`.
- Files: `tests/services.test.ts`, `services/userService.ts`, `services/playerDataService.ts`
- Risk: CI environments without `pgsharp_player_data/` get false-green test runs; user persistence and write paths are untested.
- Priority: Medium

**Playwright E2E Tests Excluded from CI & Coupling to Real Player ID:**
- What's not tested: `Jenkinsfile` (line 53) has `npx playwright test` commented out, and `tests/private.spec.js` hardcodes a specific `PLAYER_ID` from `pgsharp_player_data/` and uses passwordless `playerId` login.
- Files: `Jenkinsfile` (line 53), `tests/private.spec.js` (lines 5, 11, 25), `tests/visual.spec.js`
- Risk: UI regressions in `public/scripts/private-vue.ts` and `public/scripts/public.ts` are not caught in CI.
- Priority: Medium

---

*Concerns audit: 2026-12-16*
