---
last_mapped_commit: ba55ae28940c0bcc5553fde97aa97cd735925c4e
last_mapped_at: 2026-12-16
---
# External Integrations

**Analysis Date:** 2026-12-16

## APIs & External Services

**Pokémon GO Game Data APIs:**
- Pokémon GO API (`https://pokemon-go-api.github.io/pokemon-go-api/api/`) - Fetches `hashes.json`, `pokedex.json` (`POKEDEX_API_URL` in `config.ts`), and `raidboss.json` (`RAID_BOSS_URL` in `services/raidBossService.ts`).
  - SDK/Client: `node-fetch` (`services/pokedexService.ts`, `services/raidBossService.ts`)
  - Auth: None (public static JSON endpoints)
- PoGoAPI (`https://pogoapi.net/api/v1/`) - Fetches `api_hashes.json`, `fast_moves.json`, `charged_moves.json`, and `type_effectiveness.json` (`TYPE_EFFECTIVENESS_API_URL` in `config.ts`).
  - SDK/Client: `node-fetch` (`services/pokedexService.ts`)
  - Auth: None (public REST JSON endpoints)

**Web Scraping & Community Data:**
- SnackNap Max Battles (`https://www.snacknap.com/max-battles`) - HTML scraped to extract current Dynamax/Gigantamax battle tiers and shiny availability into `data/public/max_battles.json`.
  - SDK/Client: `node-fetch` + regex HTML parsing (`scripts/scrape_max_battles.ts`)
  - Auth: None
- ScrapedDuck Events (`https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json`) - Fetched directly from the browser for in-game event listings.
  - SDK/Client: Browser `fetch()` (`public/scripts/events.ts`)
  - Auth: None

**External Asset & CDN Providers:**
- PokeMiners (`https://raw.githubusercontent.com/PokeMiners/pogo_assets/master/...`) - Pokémon and item sprite assets (`services/pokedexService.ts`, `public/scripts/private-vue.ts`).
- PokeAPI (`https://raw.githubusercontent.com/PokeAPI/sprites/master/...`) - Fallback/Home/Showdown Pokémon sprites (`public/scripts/private-vue.ts`).
- LeekDuck (`https://leekduck.com/assets/img/types/...`, `https://cdn.leekduck.com/assets/img/events/default.jpg`) - Type icons and default event imagery (`public/scripts/private-vue.ts`, `public/scripts/events.ts`).
- Flaticon (`https://cdn-icons-png.flaticon.com/...`) - Team Mystic/Valor/Instinct icons (`public/scripts/script.ts`).
- unpkg (`https://unpkg.com/vue@3/dist/vue.global.prod.js`) - Vue 3 runtime loaded via script tag in `public/private.html`.
- Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) & Slant (`https://www.slant.co`) - Permitted in `Content-Security-Policy` (`server.ts`).

**PGSharp Client Ingestion:**
- `POST /api/save-data` (`routes/api.ts`) - Receives 10MB-capped JSON player inventory/profile payloads uploaded from the PGSharp app, rate-limited by `saveDataLimiter` (`middlewares/rateLimiter.ts`).

## Data Storage

**Databases:**
- None (no SQL or NoSQL database; all persistence uses JSON and binary files on disk).

**File Storage:**
- Local filesystem (`data/` and `pgsharp_player_data/`, configured in `config.ts`):
  - `data/public/` - Downloaded/scraped public datasets (`pokedex.json`, `fast_moves.json`, `charged_moves.json`, `type_effectiveness.json`, `raidboss.json`, `max_battles.json`).
  - `data/private/` - User accounts (`users.json`), rankings cache (`rankings.json`), `publicIdMap.json`, and `sessions/` (`session-file-store`).
  - `data/user/custom/` & `data/user/generated/` - Custom mappings (`costumeIdMap.json`, `shinyRates.json`), processed Pokédex files (`pokedex_modified.json`, `pokedex_server.json`, `pokedex_client.json`), `pvp_ranks.bin`, `pvp_ranks.json`, and `raidboss-update-status.json`.
  - `pgsharp_player_data/` - Per-player JSON data dumps indexed by `playerId`.

**Caching:**
- In-memory service caches (`pokedexService`, `playerDataService`, `pvpService`) backed by generated JSON/binary files on disk.
- HTTP static asset caching via `Cache-Control` headers (`server.ts`) and browser Service Worker (`public/sw.js`).

## Authentication & Identity

**Auth Provider:**
- Custom session-based authentication (`routes/auth.ts`, `services/userService.ts`).
  - Implementation: Users pre-exist via PGSharp upload (`playerId` in `data/private/users.json`) and claim accounts at `POST /register` using `bcrypt` (`SALT_ROUNDS = 10`). `POST /login` verifies credentials or `playerId` and stores `{ username, playerId }` in `express-session` backed by `session-file-store` (`data/private/sessions`). Protected routes use `isAuthenticated` middleware and `authLimiter` (10 requests / 15 min per IP).

## Monitoring & Observability

**Error Tracking:**
- None (errors logged to stdout/stderr and captured by PM2).

**Logs:**
- Console logging (`console.log`, `console.error`, `console.warn`) across `server.ts`, `services/*.ts`, and `routes/*.ts`.
- Health status persisted to `data/user/generated/raidboss-update-status.json` and exposed at `GET /api/health-check` (`routes/api.ts`, `public/health-check.html`).

## CI/CD & Deployment

**Hosting:**
- Self-managed GCP Linux VM (`34.53.125.33`, `/var/www/poke`) running Node.js behind PM2 (`ecosystem.config.cjs`).

**CI Pipeline:**
- Jenkins (`Jenkinsfile`) - Runs `pnpm install --frozen-lockfile`, `pnpm tsc --noEmit`, `pnpm test` (Vitest), SonarQube analysis (`sonar-scanner-4.0`, project key `poke-dashboard`), `pnpm run build`, and SSH/SCP tarball deployment with `rsync` preserving `data/`, `pgsharp_player_data/`, and `node_modules/`.
- GitHub deployment helper (`scripts/git-push.js`) - Commits and pushes over HTTPS using `GITHUB_USERNAME` and `GITHUB_TOKEN`.

## Environment Configuration

**Required env vars:**
- `PORT` - HTTP server listen port (default `3000`, `config.ts`).
- `SESSION_SECRET` - Signing secret for `express-session` cookies (`config.ts`).
- `GITHUB_USERNAME` - GitHub username for `scripts/git-push.js`.
- `GITHUB_TOKEN` - GitHub personal access token for `scripts/git-push.js`.
- `NODE_ENV` - Set to `production` in `ecosystem.config.cjs`.

**Secrets location:**
- Local `.env` file (gitignored, template at `.env.example`).
- Jenkins credentials store (`sonar-token`, `github-rtxrs`, `gcp-web-server` SSH key in `Jenkinsfile`).

## Webhooks & Callbacks

**Incoming:**
- `POST /api/save-data` (`routes/api.ts`) - PGSharp client data ingestion endpoint (not a signed webhook, rate-limited by IP).

**Outgoing:**
- None (scheduled `node-cron` jobs in `services/pokedexService.ts` at `0 * * * *` and `services/playerDataService.ts` at `0,15,30,45 * * * *` only pull external APIs or recalculate local rankings).

---

*Integration audit: 2026-12-16*
