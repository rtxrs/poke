# Phase 16: Repo Cleanup & Simplification - Context

**Gathered:** 2026-12-23
**Status:** Complete
**Source:** `/ponytail-audit`

## Cuts Executed
- Deleted unreferenced client scripts: `public/scripts/pvp-worker.ts`, `public/scripts/script.ts`.
- Deleted one-off scratch scripts: `scripts/debug_user_id.ts`, `scripts/hash-helper.ts`, `scripts/simulate_level_cap.ts`, `scripts/simulate_pvp.ts`.
- Replaced `node-fetch` with Node >=20 built-in global `fetch` in `services/pokedexService.ts`, `services/raidBossService.ts`, and `scripts/scrape_max_battles.ts`.
- Replaced dynamic `uuid` import with `crypto.randomUUID()` from `node:crypto` in `services/playerDataService.ts`.
- Removed 5 redundant dependencies (`node-fetch`, `@types/node-fetch`, `uuid`, `@types/uuid`, `ts-node`) — 31 packages dropped total.
- Deduplicated `cpmTable`, `getLevelFromCpm`, and `createBackgroundStyle` into `public/scripts/utils.ts` (`window.*`) and removed duplicate `// @ts-nocheck`.
