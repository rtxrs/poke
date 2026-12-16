---
last_mapped_commit: ba55ae28940c0bcc5553fde97aa97cd735925c4e
last_mapped_at: 2026-12-16
---
# Technology Stack

**Analysis Date:** 2026-12-16

## Languages

**Primary:**
- TypeScript `^5.9.3` - Backend server (`server.ts`), configuration (`config.ts`), routes (`routes/*.ts`), services (`services/*.ts`), middleware (`middlewares/*.ts`), utility/generation scripts (`scripts/*.ts`), client scripts (`public/scripts/*.ts`), and unit/integration tests (`tests/services.test.ts`).

**Secondary:**
- JavaScript (ESM & CommonJS) - Client service worker (`public/sw.js`), deployment helper (`scripts/git-push.js`), PM2 config (`ecosystem.config.cjs`), Playwright config (`playwright.config.js`), and E2E/visual test specs (`tests/*.spec.js`).
- HTML5 / CSS3 - Static multi-page frontend (`public/*.html`, `public/components/*.html`, `public/*.css`) and Vue SFC (`src/App.vue`).

## Runtime

**Environment:**
- Node.js `>=20.0.0` (configured in `package.json` `engines`; production Jenkins deploy in `Jenkinsfile` targets Node `v24.4.0` via NVM).
- ES Modules (`"type": "module"` in `package.json`, `module: "NodeNext"` and `moduleResolution: "NodeNext"` in `tsconfig.json`).
- Production server runs with `--max-old-space-size=768` (`package.json` `start` script and `ecosystem.config.cjs`).

**Package Manager:**
- pnpm (configured with `pnpm-workspace.yaml` allowing `bcrypt` and `esbuild` build scripts; CI runs `pnpm install --frozen-lockfile`).
- Lockfile: `pnpm-lock.yaml` (present).

## Frameworks

**Core:**
- Express `^5.1.0` - HTTP server, static file serving, session middleware, and REST API/auth routing (`server.ts`, `routes/api.ts`, `routes/auth.ts`).
- Vue.js `3` (`@vitejs/plugin-vue` `^6.0.4` and global CDN build in `public/private.html`) - Reactive client-side UI for the private dashboard (`public/scripts/private-vue.ts`) and revamped shell (`src/App.vue`).
- Tailwind CSS `^4.1.18` (`@tailwindcss/vite` `^4.1.18`) + DaisyUI `^5.5.18` - Utility-first styling and UI components (`vite.config.ts`, `src/App.vue`).

**Testing:**
- Vitest `^4.0.18` - Unit/integration test runner configured for Node environment (`vitest.config.ts`, `tests/services.test.ts`).
- Playwright Test `^1.58.0` - Cross-browser E2E and visual regression testing across Chromium, Firefox, WebKit, Mobile Chrome, and Mobile Safari (`playwright.config.js`, `tests/private.spec.js`, `tests/visual.spec.js`).

**Build/Dev:**
- Vite `^7.3.1` - Frontend bundler (`root: 'public'`, `outDir: '../dist/client'`) with LightningCSS and `vite-plugin-static-copy` `^3.2.0` (`vite.config.ts`).
- `tsx` `^4.21.0` - TypeScript execution for backend dev (`pnpm dev:backend`) and CLI scripts (`pnpm pvp-gen`, `scripts/generate_pvp_ranks.ts`).
- `ts-node` `^10.9.2` - TypeScript execution dev dependency (`package.json`).

## Key Dependencies

**Critical:**
- `bcrypt` `^6.0.0` - Password hashing and verification (`routes/auth.ts`, `scripts/hash-helper.ts`).
- `express-session` `^1.18.2` + `session-file-store` `^1.5.0` - File-backed server-side session management (`server.ts`).
- `express-rate-limit` `^8.2.1` - IP-based rate limiting for auth and data upload endpoints (`middlewares/rateLimiter.ts`).
- `node-fetch` `^2.7.0` - Server-side HTTP client for syncing Pokémon GO APIs and scraping Max Battles (`services/pokedexService.ts`, `services/raidBossService.ts`, `scripts/scrape_max_battles.ts`).
- `node-cron` `^4.2.1` - Scheduled background jobs for API data sync and rankings recalculation (`services/pokedexService.ts`, `services/playerDataService.ts`).

**Infrastructure:**
- `compression` `^1.8.1` - Gzip/deflate HTTP response compression (`server.ts`).
- `dotenv` `^17.3.1` - Loads `.env` environment variables into `process.env` (`config.ts`, `scripts/git-push.js`).
- `uuid` `^13.0.0` - Generates anonymized `publicId` identifiers for player profiles (`services/playerDataService.ts`).

## Configuration

**Environment:**
- Configured via `.env` loaded in `config.ts` and `scripts/git-push.js` (template in `.env.example`).
- Key environment variables: `PORT` (defaults to `3000`), `SESSION_SECRET`, `GITHUB_USERNAME`, `GITHUB_TOKEN`, `NODE_ENV`.

**Build:**
- `tsconfig.json` - Targets `ESNext` with `NodeNext` module resolution, `strict: true`, outputs to `./dist`, excludes `node_modules`, `dist`, and `public`.
- `vite.config.ts` - Bundles multi-page HTML entry points (`public/index.html`, `public/login.html`, `public/register.html`, `public/private.html`) into `dist/client`, copies `public/components/*.html`, `public/sw.js`, and `public/assets/*`, and proxies `/api`, `/auth`, and `/data` to `http://localhost:3000` in dev.
- `vitest.config.ts` - Runs `tests/**/*.test.ts` in Node environment with globals enabled.
- `playwright.config.js` - Runs `tests/*.spec.js` against `http://localhost:3000` using `npm start` webServer.

## Platform Requirements

**Development:**
- Node.js `>=20.0.0` and `pnpm`.
- Local `.env` file based on `.env.example`.
- Dual dev servers: `pnpm dev:backend` (Express on port 3000) and `pnpm dev:frontend` (Vite dev server with API proxy).

**Production:**
- Linux server (`34.53.125.33` at `/var/www/poke` per `Jenkinsfile`) running PM2 (`ecosystem.config.cjs`) with `node --max-old-space-size=768 dist/server.js`.
- Persistent local filesystem directories (`data/` and `pgsharp_player_data/`) preserved across deployments.

---

*Stack analysis: 2026-12-16*
