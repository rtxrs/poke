# Phase 6: Legacy CSS, Tailwind/DaisyUI & Prototype Cleanup - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Remove all legacy custom CSS files, unused Tailwind CSS / DaisyUI dependencies, and the unlinked `src/App.vue` prototype so the entire `poke` application runs cleanly on pure Metro UI v5 CDN styles with zero custom CSS bundles.

Requirements covered:
- **CLN-01:** Delete all 10 legacy CSS files in `public/` (`main.css`, `style.css`, `style-base.css`, `style-header.css`, `style-pokemon-card.css`, `style-private.css`, `style-public.css`, `style-sub-header.css`, `style-subheader.css`, `style-theme-toggle.css`) and verify zero remaining references.
- **CLN-02:** Remove `tailwindcss`, `@tailwindcss/vite`, `daisyui`, `@vitejs/plugin-vue`, and `src/App.vue` (and empty `src/`), plus clean up `vite.config.ts` and `pnpm-lock.yaml`.
- **CLN-03:** Verify `pnpm tsc --noEmit`, `pnpm build` (`tsc && vite build`), `pnpm test` (`vitest run`), and a production server HTTP smoke check across all 5 pages.

</domain>

<decisions>
## Implementation Decisions

### Legacy CSS Removal (CLN-01)
- Delete all 10 legacy CSS files in `public/`:
  - `public/main.css`
  - `public/style.css`
  - `public/style-base.css`
  - `public/style-header.css`
  - `public/style-pokemon-card.css`
  - `public/style-private.css`
  - `public/style-public.css`
  - `public/style-sub-header.css`
  - `public/style-subheader.css`
  - `public/style-theme-toggle.css`
- Verify no HTML (`public/*.html`, `public/components/*.html`) or TypeScript (`public/scripts/*.ts`) file references any local `.css` file (only `https://cdn.metroui.org.ua/current/*.css` CDN links should exist).

### Tailwind / DaisyUI / Prototype Cleanup (CLN-02)
- Delete `src/App.vue` and remove the now-empty `src/` directory.
- Remove `@tailwindcss/vite`, `tailwindcss`, `daisyui`, and `@vitejs/plugin-vue` via `pnpm remove` so `package.json` and `pnpm-lock.yaml` remain synchronized (`private.html` uses CDN Vue 3, so `@vitejs/plugin-vue` is unused).
- Clean `vite.config.ts`:
  - Remove `vue` and `tailwindcss` imports and plugin calls.
  - Remove the DaisyUI-only `css.lightningcss` `@property` workaround block.
  - Preserve `viteStaticCopy`, `root: 'public'`, `build.outDir: '../dist/client'`, `rollupOptions.input` (all 5 HTML entry points), and `server.proxy`.

### Final Verification (CLN-03)
- Run `pnpm tsc --noEmit`, `pnpm build` (`tsc && vite build`), and `pnpm test` (`vitest run`).
- Confirm `dist/client/` contains zero custom `.css` bundles.
- Run a quick production server smoke check (`node dist/server.js` on a test port, then shut it down cleanly) verifying HTTP 200 on `/`, `/login.html`, `/register.html`, `/health-check.html`, and auth redirect (302) on `/private.html` with CSP headers intact.

</decisions>

<specifics>
## Specific Ideas

- Keep all backend APIs, services, MPA structure, vanilla TS scripts, and CDN Vue 3 `public/scripts/private-vue.ts` intact.
- Use `export PATH="/home/ubuntu/.nvm/versions/node/v24.14.0/bin:$PATH"` when invoking `pnpm` or `node` in shell commands.

</specifics>

<deferred>
## Deferred Ideas

- Updating Playwright E2E selectors (`tests/private.spec.js`, `tests/visual.spec.js`) and regenerating visual snapshots remains deferred to v2.

</deferred>

---

*Phase: 06-legacy-css-tailwind-daisyui-prototype-cleanup*
*Context gathered: 2026-12-16*
