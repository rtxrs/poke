# Phase 7 Findings

Screenshots in `screens/`: `before-*` (baseline, production build), `after2-*` (public/auth/health pages), `t4-priv-*` (private dashboard tabs, mocked `/api/private-data`) at 1440, 820 and 390 px.

## Root causes
1. **`.card-content` is `display:flex` in Metro UI v5.** Every card body laid its children out in a row, so event lists, tables and stat blocks overflowed or shrank. Fix: add `d-block` to every `card-content` that is not already `d-flex` (HTML and TS-generated markup).
2. **`.card-header .button` is forced to 24x24px.** Text buttons in card headers were clipped (Item Bag "Expand All"). Fix: icon-only square button.
3. **Non-existent classes:** `overflow-x-auto`, `table-container` (adds border/margin), `text-break`, `no-hover`, and icons `mif-moon`, `mif-sun`, `mif-flash`, `mif-user`. Replaced with `overflow`, nothing, shortened hash text, and `mif-moon-right`, `mif-sunny`, `mif-power`, `mif-person`.
4. **`d-flex` + `d-none` conflict on the loading overlay** (both `!important`), so the "Loading rankings..." block never hid. Fix: put `d-flex` on an inner wrapper.
5. **Brand title overlapped the hamburger on mobile.** Fix: `h5 m-0 text-ellipsis`.
6. **CSP:** `worker-src` lacked `blob:`, blocking a Metro worker. Added.
7. **Health check hashes** overflowed cards; now shortened with full hash in `title`.

## Result
No horizontal overflow at 1440/820/390 on index, login, register, health-check and all 5 private dashboard tabs.

## Notes
- Dev backend (`pnpm dev:backend`) serves raw `.ts` files; layout must be checked against the production build (`dist/server.js`) or Vite dev server.
- Private page was verified with a mocked `/api/private-data` because no PGSharp player data exists locally. Please check it with your real account.
- `scripts/generate_pvp_ranks.ts` fails in `tsx` dev mode (`config.js` import); unrelated to this phase.
