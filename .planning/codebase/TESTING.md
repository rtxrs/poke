---
last_mapped_commit: ba55ae28940c0bcc5553fde97aa97cd735925c4e
last_mapped_at: 2026-12-16
---
# Testing Patterns

**Analysis Date:** 2026-12-16

## Test Framework

**Runners:**
- **Unit / Integration:** Vitest `^4.0.18`
  - Config: `vitest.config.ts` (`globals: true`, `environment: 'node'`, `include: ['tests/**/*.test.ts']`)
- **E2E / Visual Regression:** Playwright Test `^1.58.0`
  - Config: `playwright.config.js` (`testDir: './tests'`, `fullyParallel: true`, `reporter: 'html'`, `baseURL: 'http://localhost:3000'`)

**Assertion Library:**
- Vitest built-in `expect` (`import { describe, it, expect, beforeAll } from 'vitest';`)
- Playwright built-in `expect` (`const { test, expect } = require('@playwright/test');`) including `toHaveScreenshot(...)` for visual regression

**Run Commands:**

```bash
pnpm test                      # Run all Vitest tests (vitest run)
pnpm tsc --noEmit              # Type-check backend TypeScript (run in CI before tests)
npx playwright test            # Run Playwright E2E and visual tests (starts server via npm start)
```

## Test File Organization

**Location:**
- All tests live in a dedicated top-level `tests/` directory (not co-located with source files).

**Naming:**
- Vitest suites use `*.test.ts` (`tests/services.test.ts`).
- Playwright suites use `*.spec.js` (`tests/private.spec.js`, `tests/visual.spec.js`).
- Visual regression baseline snapshots live alongside the spec in `tests/visual.spec.js-snapshots/` (e.g., `home-page-chromium-linux.png`, `player-modal-chromium-linux.png`).

**Structure:**

```
tests/
├── services.test.ts                  # Vitest service & data validation tests
├── private.spec.js                   # Playwright authenticated dashboard tests
├── visual.spec.js                    # Playwright public dashboard visual tests
└── visual.spec.js-snapshots/         # PNG baseline snapshots for visual.spec.js
```

## Test Structure

**Vitest Suite Organization (`tests/services.test.ts`):**

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import pokedexService from '../services/pokedexService.js';
import playerDataService from '../services/playerDataService.js';
import { DATA_PATH } from '../config.js';

describe('Service Validation with Real Data', () => {
    beforeAll(async () => {
        // Create required data directories and initialize services
        await pokedexService.initialize();
        await playerDataService.init();
    });

    it('should have a loaded pokedex', () => {
        expect(pokedexService.pokedex).toBeDefined();
        expect(Object.keys(pokedexService.pokedex || {}).length).toBeGreaterThan(0);
    });
});
```

**Playwright Suite Organization (`tests/private.spec.js`, `tests/visual.spec.js`):**

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Public Dashboard Visual Tests', () => {
  test('Home page should look correct on all devices', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#loading-overlay', { state: 'hidden', timeout: 15000 });
    await expect(page).toHaveScreenshot('home-page.png', {
      fullPage: true,
      mask: [page.locator('.loading-spinner')]
    });
  });
});
```

**Patterns:**
- **Setup:** `tests/services.test.ts` uses `beforeAll` to ensure `data/` and `pgsharp_player_data/` directories exist (`fs.mkdir(..., { recursive: true })`) and initializes real singleton services. `tests/private.spec.js` uses `test.beforeEach` to seed player data via `POST /api/save-data` and authenticate via `/login.html` before each test.
- **Teardown:** No explicit `afterEach`/`afterAll` cleanup is used in existing tests.
- **Assertions:** Vitest tests assert structural invariants (`toBeDefined()`, `toBeInstanceOf(Array)`, `toBeGreaterThan()`, `toContain()`, `toBeLessThan()`). Playwright tests assert element visibility (`toBeVisible()`, `not.toHaveClass(/hidden/)`) and pixel snapshots (`toHaveScreenshot()`).

## Mocking

**Framework:** None used (no `vi.mock`, `vi.fn`, or stubbing libraries are used in `tests/`).

**Patterns:**
- Tests execute directly against real filesystem data and live service instances rather than mocks.
- When `pgsharp_player_data` contains no player JSON files, `tests/services.test.ts` logs a warning and returns early instead of mocking fixture data.

**What to Mock:**
- External network calls or third-party APIs (`pokemon-go-api.github.io`, `pogoapi.net`, `leekduck.com`) if adding isolated unit tests that must run offline.

**What NOT to Mock:**
- Existing service validation tests intentionally exercise real `pokedexService` and `playerDataService` initialization against `data/` and `pgsharp_player_data/`.

## Fixtures and Factories

**Test Data:**
- No dedicated factory helpers or `fixtures/` directory exist.
- Tests read real JSON files from `pgsharp_player_data/` (`DATA_PATH` in `tests/services.test.ts`, and a specific player JSON file `cc4caddad5da1579d7790fed15aaee339db3d22e850f59079a96200a0ff661bf.json` in `tests/private.spec.js`).

**Location:**
- `pgsharp_player_data/*.json` (live/sample player data files)
- `tests/visual.spec.js-snapshots/*.png` (visual baseline images)

## Coverage

**Requirements:** None enforced (no coverage threshold or `@vitest/coverage-*` plugin configured in `package.json` or `vitest.config.ts`).

**View Coverage:**
- Not configured.

## Test Types

**Unit Tests:**
- `tests/services.test.ts` tests `pokedexService.getPokemonName`, `pokedexService.getPokemonSprite`, and `pokedexService.getShinyRate` alongside service initialization.

**Integration Tests:**
- `tests/services.test.ts` validates `playerDataService.generateAndSaveRankings()` and `playerDataService.getPlayerDetail()` end-to-end against `DATA_PATH` files.

**E2E / Visual Tests:**
- Configured via `playwright.config.js` across 5 browser/device projects (`chromium`, `firefox`, `webkit`, `Mobile Chrome` / Pixel 5, `Mobile Safari` / iPhone 12) with `webServer` running `npm start` on `http://localhost:3000`.
- `tests/visual.spec.js` covers the public dashboard (`/`) and its player, Pokémon, and rarity modals.
- `tests/private.spec.js` covers `/api/save-data` registration, `/login.html` authentication, `/me` dashboard tabs (Character, Pokémon, Pokédex, Statistics, Tools), tool modals, and mobile viewport (`375x667`).
- Note: In `Jenkinsfile`, `pnpm tsc --noEmit` and `pnpm test` run in the `Lint and Test` stage; `npx playwright test` is commented out.

## Common Patterns

**Async Testing:**

```typescript
it('should validate player data files and rankings', async () => {
    const rankings = await playerDataService.generateAndSaveRankings();
    expect(rankings).toBeDefined();
    expect(rankings.recentPlayers).toBeInstanceOf(Array);
});
```

**Waiting for UI & Network State in Playwright:**

```javascript
const loginPromise = page.waitForResponse(
  response => response.url().includes('/login') && response.request().method() === 'POST'
);
await page.click('#form-playerId button[type="submit"]');
const loginResponse = await loginPromise;
await page.waitForURL('**/me', { timeout: 10000 });
await page.waitForSelector('.loading-overlay', { state: 'hidden', timeout: 30000 });
```

**Error Testing:**
- Not currently present in `tests/services.test.ts`. Playwright tests log HTTP status errors via `console.error` when setup requests (`POST /api/save-data`, `POST /login`) do not return `200`.

---

*Testing analysis: 2026-12-16*
