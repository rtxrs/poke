# Phase 7: Layout & Grid Correction - Context

**Gathered:** 2026-12-17
**Status:** Ready for planning

<domain>
## Phase Boundary
User reports the whole site layout is "wonky": overlaps, content not following the Metro UI grid. Fix layout so every page uses Metro UI v5 grid, utilities and components properly, with no custom CSS or overrides.
</domain>

<decisions>
## Implementation Decisions
- **Coverage:** All pages: `index.html`, `login.html`, `register.html`, `health-check.html`, `private.html`, shared `header.html`/`subheader.html`, and all responsive breakpoints.
- **Verification:** Playwright screenshots at desktop, tablet and mobile widths; fix issues iteratively and re-shoot until no overlaps remain.
- **Styling constraint:** Strict zero custom CSS (no CSS files, no `<style>` blocks, avoid inline styles). Use Metro UI v5 grid (`grid`, `row`, `cell-*`), flex/spacing/display utilities and components; minimal markup/script changes only.
- Root-cause audit first: verify the Metro UI v5 class names used so far actually exist in the CDN `metro.css` (e.g. grid/cell naming, appbar, dialog, utility classes), and replace any invalid classes.
- Preserve MPA, Vue 3 `private-vue.ts`, theme switcher approach (no `metroui:theme` meta).

## Deferred
- Playwright E2E selector updates and snapshot regeneration (v2).
</decisions>
