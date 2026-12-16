# Phase 1: Metro UI v5 Foundation, CSP & Shared Navigation Shell - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 1 delivers the Metro UI v5 foundation across the `poke` MPA frontend (`FND-01`, `FND-02`, `FND-03`, `FND-04`):
- Express Content-Security-Policy updates in `server.ts` allowing `https://cdn.metroui.org.ua`
- Metro UI v5 CDN stylesheet, icon font, and script loading on all 5 HTML pages (`index.html`, `private.html`, `login.html`, `register.html`, `health-check.html`)
- Registering `public/health-check.html` in `vite.config.ts` `rollupOptions.input`
- OS-aware light/dark theme auto-detection + persisted Metro UI theme switcher
- Shared `public/components/header.html`, `public/components/subheader.html`, and `public/scripts/loadHeader.ts` migrated to Metro UI v5 components

</domain>

<decisions>
## Implementation Decisions

### CDN Delivery & CSP (FND-01, FND-04)
- **D-01:** Load Metro UI v5 CSS (`metro.css`), icon font (`icons.css`), and JS (`metro.js`) from `https://cdn.metroui.org.ua/current/` on all 5 HTML pages (`public/index.html`, `public/private.html`, `public/login.html`, `public/register.html`, `public/health-check.html`).
- **D-02:** Update `Content-Security-Policy` in `server.ts` (lines 26–32) to include `https://cdn.metroui.org.ua` in `script-src`, `style-src`, and `font-src`.
- **D-03:** Register `public/health-check.html` in `vite.config.ts` `build.rollupOptions.input`.

### Team Color Accenting (FND-02)
- **D-04:** Color the Metro UI `app-bar` only using built-in Metro UI color classes based on `authStatus.team` (`bg-blue fg-white` for Team Mystic / `1`, `bg-red fg-white` for Team Valor / `2`, `bg-amber fg-dark` for Team Instinct / `3`), while keeping the page `<body>` in standard Metro light/dark theme (no `team-*-bg` custom CSS classes).

### App Bar & Subheader Layout (FND-02)
- **D-05:** Render `public/components/header.html` as a sticky top Metro UI `data-role="appbar"` with built-in responsive mobile collapse (`data-expand-point="md"`), preserving dynamic link visibility (`#nav-home`, `#nav-login`, `#nav-register`, `#nav-dashboard`, `#nav-logout`) and `#main-title` player badge injection in `public/scripts/loadHeader.ts`.
- **D-06:** Render `public/components/subheader.html` as a Metro UI `h-menu` / `tabs` bar directly below the app-bar on `public/private.html` (`#nav-character`, `#nav-pokemon`, `#nav-pokedex`, `#nav-statistics`, `#nav-tools`), still removed on `public/health-check.html`.

### Lite Mode (FND-02)
- **D-07:** Keep `#lite-mode-toggle` in the app-bar, preserving `localStorage.getItem('liteMode')` and page-reload semantics; apply Metro UI `d-none` via JS (instead of custom `.lite-mode` CSS rules) to hide images when Lite Mode is enabled.

### Theme Switcher & OS Auto-Detect (FND-03)
- **D-08:** Do NOT use `<meta name="metroui:theme" content="auto">` (conflicts with Metro UI `data-role="theme-switcher"`). On first visit (when `localStorage.getItem('theme')` is unset), detect OS preference via `window.matchMedia('(prefers-color-scheme: dark)').matches` and apply `.dark-side` to `<html>` (also keeping `data-theme` in sync if any script reads it).
- **D-09:** Render the theme switcher in the app-bar as a compact icon button (`data-role="theme-switcher" data-mode="button"` or equivalent sun/moon Metro icon button) that updates `.dark-side` on `<html>` and persists the user's choice in `localStorage`.

### Agent's Discretion
- Exact Metro UI v5 spacing/alignment utilities (`px-4`, `ml-auto`, `pos-sticky`, `z-top`) and exact icon glyph choices from Metro UI `icons.css`.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Requirements
- `.planning/PROJECT.md` — Constraints (zero custom CSS, CDN delivery, theme switcher compatibility, MPA + Vue 3 preservation)
- `.planning/REQUIREMENTS.md` — `FND-01`..`FND-04`
- `.planning/ROADMAP.md` — Phase 1 goal and success criteria

### Server & Build Config
- `server.ts` — Express CSP header middleware (lines 26–32)
- `vite.config.ts` — Multi-page HTML build inputs (`build.rollupOptions.input`)

### Shared Navigation Shell
- `public/components/header.html` — Shared header markup
- `public/components/subheader.html` — Private dashboard subheader markup
- `public/scripts/loadHeader.ts` — Header/subheader fetch injection, auth link toggling, team colors, theme toggle, Lite Mode, Service Worker registration

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `renderPlayerBadge` in `public/scripts/utils.ts`: Generates HTML badge for `#main-title` in `public/scripts/loadHeader.ts`.
- `/api/check-auth-status` endpoint: Returns `{ loggedIn, username, userId, publicId, team }` consumed by `loadHeader.ts`.
- `public/sw.js`: Service Worker registered at the bottom of `loadHeader.ts`.

### Established Patterns
- HTML partials (`header.html`, `subheader.html`) are fetched asynchronously on `DOMContentLoaded` and injected into `#header-placeholder` and `#subheader-placeholder`.
- `loadHeader.ts` toggles `<li>` visibility for `#nav-home`, `#nav-login`, `#nav-register`, `#nav-dashboard`, and `#nav-logout` based on `window.location.pathname` and `authStatus.loggedIn`.

### Integration Points
- `server.ts` CSP header governs all external scripts, styles, and fonts loaded by every HTML page.
- `vite.config.ts` `rollupOptions.input` controls which HTML entry points are bundled into `dist/client/`.

</code_context>

<specifics>
## Specific Ideas

- **Dynamic Metro UI Initialization Pitfall:** Because `header.html` and `subheader.html` are fetched asynchronously and inserted via `innerHTML` after `DOMContentLoaded`, `loadHeader.ts` must explicitly initialize Metro UI components on the injected DOM (e.g., `Metro.init()` or `Metro.makePlugin(...)`) so `data-role="appbar"` mobile collapse and `data-role="theme-switcher"` activate reliably.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within Phase 1 scope.

</deferred>

---

*Phase: 01-metro-ui-v5-foundation-csp-shared-navigation-shell*
*Context gathered: 2026-12-16*
