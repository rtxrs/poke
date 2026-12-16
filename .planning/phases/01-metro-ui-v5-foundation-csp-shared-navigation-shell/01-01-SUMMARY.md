---
phase: 01-metro-ui-v5-foundation-csp-shared-navigation-shell
plan: 01
subsystem: infra
tags: [metroui-v5, csp, vite, mpa, theme]

requires: []
provides:
  - Express CSP header permitting https://cdn.metroui.org.ua for scripts, styles, and icon fonts
  - Vite multi-page build entry for public/health-check.html
  - Metro UI v5 CDN CSS/icons/JS and no-FOUC OS theme initialization across all 5 HTML pages
affects: [01-02, phase-02, phase-03, phase-04, phase-05]

tech-stack:
  added: [Metro UI v5 CDN (https://cdn.metroui.org.ua/current/)]
  patterns: [No-FOUC inline theme script using localStorage + matchMedia + .dark-side]

key-files:
  created: []
  modified:
    - server.ts
    - vite.config.ts
    - public/index.html
    - public/private.html
    - public/login.html
    - public/register.html
    - public/health-check.html

key-decisions:
  - "Loaded Metro UI v5 from cdn.metroui.org.ua/current/ and avoided <meta name='metroui:theme'> to prevent conflict with theme-switcher"

patterns-established:
  - "All 5 MPA HTML shells apply .dark-side on <html> before paint from localStorage or OS prefers-color-scheme"

requirements-completed: [FND-01, FND-04]

duration: 2min
completed: 2026-12-16
---

# Phase 1 Plan 01: Express CSP, Vite Multi-Page Config & Metro UI v5 CDN Injection Summary

**Express CSP updated for `cdn.metroui.org.ua`, `health-check.html` added to Vite build inputs, and Metro UI v5 CDN + no-FOUC `.dark-side` init wired into all 5 HTML pages.**

## Performance

- **Duration:** ~2 min
- **Tasks:** 3
- **Files modified:** 7

## Accomplishments
- Added `https://cdn.metroui.org.ua` to `script-src`, `style-src`, and `font-src` in `server.ts` Content-Security-Policy middleware.
- Registered `healthCheck: path.resolve(__dirname, 'public/health-check.html')` in `vite.config.ts`.
- Added `metro.css`, `icons.css`, `metro.js`, and inline no-FOUC OS-theme `.dark-side` initialization to all 5 HTML pages (`index.html`, `private.html`, `login.html`, `register.html`, `health-check.html`) while removing legacy shared-nav CSS links (`style-header.css`, `style-subheader.css`, `style-theme-toggle.css`).

## Verification
- `pnpm tsc --noEmit` — passed
- `pnpm build` — passed (`dist/client/health-check.html` emitted)
- Grep checks confirmed `cdn.metroui.org.ua` in `server.ts` and all 5 HTML files, and zero `<meta name="metroui:theme">` tags.

## Next Phase Readiness
- Ready for Plan `01-02` (shared `header.html`, `subheader.html`, and `loadHeader.ts` Metro UI v5 migration).
