---
last_mapped_commit: ba55ae28940c0bcc5553fde97aa97cd735925c4e
last_mapped_at: 2026-12-16
---
# Coding Conventions

**Analysis Date:** 2026-12-16

## Naming Patterns

**Files:**
- Backend services and middlewares use `camelCase` with `.ts` extension: `services/playerDataService.ts`, `services/pokedexService.ts`, `services/pvpService.ts`, `services/raidBossService.ts`, `services/userService.ts`, `middlewares/rateLimiter.ts`
- Backend routes and root entry/config files use lowercase `camelCase` with `.ts`: `routes/api.ts`, `routes/auth.ts`, `server.ts`, `config.ts`
- Utility/build scripts in `scripts/` use `snake_case` (`scripts/generate_pvp_ranks.ts`, `scripts/compile_pvp_binary.ts`, `scripts/scrape_max_battles.ts`, `scripts/debug_user_id.ts`, `scripts/simulate_level_cap.ts`, `scripts/simulate_pvp.ts`) or `kebab-case` (`scripts/git-push.js`, `scripts/hash-helper.ts`)
- Frontend scripts in `public/scripts/` mix `camelCase` (`public/scripts/loadHeader.ts`) and `kebab-case` (`public/scripts/health-check.ts`, `public/scripts/private-vue.ts`, `public/scripts/pvp-worker.ts`, `public/scripts/scroll-indicators.ts`)
- Vue single-file components in `src/` use `PascalCase`: `src/App.vue`
- Stylesheets in `public/` use `kebab-case`: `public/style-base.css`, `public/style-pokemon-card.css`, `public/style-theme-toggle.css`
- Test files use `*.test.ts` for Vitest (`tests/services.test.ts`) and `*.spec.js` for Playwright (`tests/private.spec.js`, `tests/visual.spec.js`)

**Functions:**
- Use `camelCase` for functions and methods across backend and frontend: `findProjectRoot`, `readUsers`, `writeUsers`, `updateUserPreferences`, `getRank`, `checkForPokedexUpdates`, `stringToHslColor`, `renderPlayerBadge`, `getLevelFromCpm`
- Predicate/middleware functions use `is` or action prefixes: `isAuthenticated` (`routes/auth.ts`), `saveDataLimiter`, `authLimiter` (`middlewares/rateLimiter.ts`)

**Variables:**
- Local variables and object properties use `camelCase`: `playerDataService`, `publicIdMap`, `hashedPassword`, `clientPath`, `staticOptions`
- Module-level configuration constants and file paths use `UPPER_SNAKE_CASE`: `DATA_DIR`, `RANKINGS_FILE`, `POKEDEX_FILE`, `PORT`, `SALT_ROUNDS`, `SESSION_SECRET` (`config.ts`), `NAME_SIZE`, `RANK_TABLE_SIZE`, `INDEX_ENTRY_SIZE` (`services/pvpService.ts`)
- ESM directory shims consistently define `__filename` and `__dirname` at module top:
  ```typescript
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  ```

**Types:**
- Use `PascalCase` for TypeScript interfaces: `User`, `UserPreferences` (`services/userService.ts`), `PokemonRarity`, `PokemonRankData`, `PlayerRankingSummary`, `Rankings` (`services/playerDataService.ts`), `PokedexEntry`, `HealthStatus` (`services/pokedexService.ts`), `RaidBoss`, `RaidBossData`, `RaidBossHealthStatus` (`services/raidBossService.ts`)

## Code Style

**Formatting:**
- No Prettier, EditorConfig, or Biome config is present in the repository.
- Backend TypeScript files (`server.ts`, `config.ts`, `routes/*.ts`, `services/*.ts`, `middlewares/*.ts`, `tests/services.test.ts`) use 4-space indentation, single quotes for strings, and semicolons.
- Frontend Vue/Vite files (`src/App.vue`, `vite.config.ts`, `tests/private.spec.js`, `tests/visual.spec.js`) use 2-space indentation, single quotes, and semicolons.
- Follow the indentation of the directory you are editing (4 spaces for backend/tests-ts, 2 spaces for `src/` and Playwright specs).

**Linting:**
- No ESLint or Biome configuration exists.
- Type checking is enforced via TypeScript `strict: true` in `tsconfig.json` and run in CI (`Jenkinsfile`) with `pnpm tsc --noEmit`.
- Note: `tsconfig.json` excludes `public/` (`"exclude": ["node_modules", "dist", "public"]`), and all files in `public/scripts/` as well as several files in `scripts/` (`scripts/debug_user_id.ts`, `scripts/hash-helper.ts`, `scripts/simulate_level_cap.ts`, `scripts/simulate_pvp.ts`) carry `// @ts-nocheck` at line 1.
- New backend code in `services/`, `routes/`, `middlewares/`, `server.ts`, and `config.ts` must pass `tsc --noEmit` under `strict: true`.

## Import Organization

**Order:**
1. External packages and Node built-ins (`express`, `fs/promises`, `path`, `url`, `bcrypt`, `node-cron`, `node-fetch`, `vitest`)
2. Internal modules (`../config.js`, `./pokedexService.js`, `../services/userService.js`, `../middlewares/rateLimiter.js`)

**ESM & Path Resolution:**
- `"type": "module"` is set in `package.json`, and `tsconfig.json` uses `"module": "NodeNext"` with `"moduleResolution": "NodeNext"`.
- Always use explicit `.js` extensions on relative TypeScript imports (e.g., `import config from './config.js';`, `import { readUsers } from '../services/userService.js';`).
- No path aliases (`@/` or `~/`) are configured; use relative paths.
- Playwright specs (`tests/private.spec.js`, `tests/visual.spec.js`) and `playwright.config.js` use CommonJS `require(...)`.

## Error Handling

**Patterns:**
- **Route handlers** (`routes/api.ts`, `routes/auth.ts`): Wrap async handlers in `try { ... } catch (error: any) { ... }`. Log the error with `console.error(...)` and return an appropriate HTTP status (`400`, `401`, `404`, `409`, `500`) with JSON `{ message: error.message }` (or `{ success: false, message: ... }` in `routes/auth.ts`, or plain text/HTML in `/register`).
- **Services**:
  - Startup/initialization failures in `server.ts` log `console.error('❌ CRITICAL: ...', error)` and call `process.exit(1)`.
  - File-read helpers with expected missing-file states (such as `readUsers` in `services/userService.ts` or `pvpService.init` in `services/pvpService.ts`) catch errors and return safe defaults (`[]` or `null`) while logging warnings/errors.
- **Input validation**: Performed inline at the top of route handlers (e.g., checking required fields in `routes/auth.ts`, checking `req.body.pokemon.length > 10500` in `routes/api.ts`, and checking `req.session.user` in authenticated routes).

## Logging

**Framework:** Native `console` (`console.log`, `console.warn`, `console.error`).

**Patterns:**
- Status and lifecycle logs in `server.ts`, `services/`, and `tests/services.test.ts` use emoji prefixes for visual scanning:
  - `✅` for successful initialization/completion
  - `⚠️` for non-fatal warnings or fallback states
  - `❌` for critical or 500-level errors
  - `🚀` for server startup
  - `🔍` for validation/inspection steps
- Route error logs include the endpoint path (e.g., `console.error("Error in /api/rankings:", error);`).

## Comments

**When to Comment:**
- Use section divider comments in longer files: `// --- Middleware ---`, `// --- Routes ---`, `// --- Start Server ---` (`server.ts`), `// --- CPM Table for Level Calculation ---` (`public/scripts/private-vue.ts`).
- Document non-obvious invariants, binary formats, or fallback reasons inline (e.g., `// Format Constants (must match scripts/compile_pvp_binary.js)` and `// IV Key: (atk << 8) | (def << 4) | sta` in `services/pvpService.ts`).

**JSDoc/TSDoc:**
- Used selectively for shared utility functions and public helpers in `public/scripts/utils.ts` and `public/scripts/private-vue.ts` (`/** ... @param ... @returns ... */`), and for configuration notes in `config.ts`.
- Backend TypeScript services rely primarily on explicit TypeScript `interface` definitions and parameter/return type annotations rather than JSDoc blocks.

## Function Design

**Size:**
- Keep route handlers concise by delegating business logic and persistence to `services/*.ts`.
- Service modules range from small focused helpers (`services/userService.ts` at 48 lines) to larger domain modules (`services/pokedexService.ts` at 615 lines, `services/playerDataService.ts` at 647 lines).

**Parameters:**
- Express handlers type parameters explicitly as `(req: Request, res: Response)` or `(req: Request, res: Response, next: NextFunction)`.
- Service functions use positional parameters with explicit types and nullable/optional unions where appropriate (e.g., `form: string | null | undefined` in `services/pvpService.ts`).

**Return Values:**
- Service lookup/read functions return `Promise<T | null>` or empty collections (`[]`) when a record is missing (`getRank`, `updateUserPreferences`, `readUsers`).
- Async initialization functions return `Promise<void>`.

## Module Design

**Exports:**
- Services (`services/userService.ts`, `services/pvpService.ts`, `services/pokedexService.ts`, `services/playerDataService.ts`, `services/raidBossService.ts`), `config.ts`, and `middlewares/rateLimiter.ts` export named symbols (`export const ...`, `export function ...`, `export interface ...`) AND a default export object (`export default { ... }`).
- `routes/auth.ts` exports `{ router }` and `isAuthenticated` as named exports; `routes/api.ts` exports `router` as `export default`.
- Frontend scripts in `public/scripts/` are classic browser scripts (non-module) that attach shared helpers to `window` (e.g., `window.stringToHslColor = stringToHslColor;` in `public/scripts/utils.ts`), whereas `src/App.vue` uses `<script setup lang="ts">` with Vue 3 Composition API.

**Barrel Files:**
- Not used. Modules are imported directly by file path.

---

*Convention analysis: 2026-12-16*
