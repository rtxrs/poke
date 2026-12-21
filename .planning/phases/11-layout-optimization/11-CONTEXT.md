# Phase 11: Layout Optimization - Context

**Gathered:** 2026-12-21
**Status:** Ready for planning

<domain>
## Phase Boundary

Resolve the remaining layout & alignment issues across the public dashboard, Raid Team Builder boss selectors, shared header, and subheader tabs, and audit/fix any other dark-mode layout or contrast defects.

Requirement:
- **OPT-01:** Public 3-column grid has equal-height viewport-filling columns on desktop with Column 1 split 70%/30%, Raid/Max boss selectors scroll horizontally, header nav items share uniform height/alignment, subheader tabs are centered, and secondary layout/contrast defects are cleaned up with zero custom CSS files.

</domain>

<decisions>
## Implementation Decisions

### 1. Public Dashboard Equal-Height 3-Column Grid (`public/index.html`)
- On desktop (`lg+`), all 3 columns share an equal viewport-filling height (`height: calc(100vh - 96px); min-height: 680px;`) using flex column layout:
  - **Column 1:** `Current & Upcoming Events` takes **70%** (`flex: 7 1 0; min-height: 0;`) and `Recent Player Activity` takes **30%** (`flex: 3 1 0; min-height: 0;`), both with scrollable `card-content` (`flex: 1 1 auto; overflow-y: auto; min-height: 0;`).
  - **Column 2 & Column 3:** Full-height (`h-100 d-flex flex-column`) with scrollable `card-content` and pinned `card-footer`.
- On mobile/tablet (`< lg`), stack naturally with readable card heights.

### 2. Raid Team Builder Horizontal Scrollable Boss Lists (`public/scripts/private-vue.ts`)
- Update both `RaidBossSelector` and `MaxBossSelector` to lay out enemies/bosses in a **single horizontal scrollable row** (`d-flex flex-nowrap gap-2 pb-2` with `overflow-x: auto; overflow-y: hidden;` and `flex-shrink: 0` on every boss item).

### 3. Shared Header & Centered Subheader Tabs (`public/components/header.html`, `public/components/subheader.html`)
- **Header (`#main-appbar`):** Make all nav links (`Home`, `Login`, `Register`, `Dashboard`, `Logout`) uniform height/padding/vertical alignment (`d-flex flex-align-center gap-2`); style `Lite` as a clean compact pill toggle matching the vertical baseline (`button mini border-radius-6 px-3`).
- **Subheader (`.sub-header`):** Center the tab bar (`flex-justify-center` on `.h-menu` with `px-3 py-2` and horizontal scroll fallback on narrow mobile `390px` so nothing clips).

### 4. Secondary Layout & Dark-Mode Contrast Audit
- Upgrade dim `button small outline` / `button square small outline` controls on dark cards (`index.html`, `private.html` sort/filter buttons) so all buttons remain clearly legible in `.dark-side`.
- Verify `login.html`, `register.html`, `health-check.html`, and `private.html` (`#pokemon-section` search/sort alignment, modals) in dark mode via Playwright at `1440px` and `390px`.

</decisions>

<specifics>
## Specific Ideas

- Keep strict zero custom CSS files / `<style>` blocks; use pure Metro UI v5 classes + minimal data/layout inline styles where Metro has no equivalent (`flex: 7 1 0`, `overflow-x: auto`, `calc(100vh - 96px)`).

</specifics>

<deferred>
## Deferred Ideas

- Playwright E2E selector updates (`tests/private.spec.js`, `tests/visual.spec.js`) remain deferred to v2.

</deferred>

---

*Phase: 11-layout-optimization*
*Context gathered: 2026-12-21*
