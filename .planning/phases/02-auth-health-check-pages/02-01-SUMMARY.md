---
phase: 02-auth-health-check-pages
plan: 01
subsystem: ui
tags: [metroui-v5, auth, login, register, tabs, remark]

requires:
  - phase: 01-metro-ui-v5-foundation-csp-shared-navigation-shell
    provides: Metro UI v5 CDN CSS/icons/JS and shared sticky appbar
provides:
  - Pure Metro UI v5 tabbed login page (public/login.html)
  - Metro UI d-none remark error toggling (public/scripts/login.ts)
  - Pure Metro UI v5 registration page (public/register.html)
affects: [phase-06]

tech-stack:
  added: []
  patterns: [Metro UI card + data-role="tabs" + data-role="input" + remark alert d-none]

key-files:
  created: []
  modified:
    - public/login.html
    - public/scripts/login.ts
    - public/register.html

key-decisions:
  - "Used Metro UI data-role='tabs' inside a centered card for Credentials and Player ID login forms"

patterns-established:
  - "Form error feedback uses Metro UI remark alert toggled via d-none"

requirements-completed: [AUTH-01, AUTH-02]

duration: 2min
completed: 2026-12-16
---

# Phase 2 Plan 01: Login & Register Metro UI v5 Migration Summary

**Migrated `public/login.html`, `public/scripts/login.ts`, and `public/register.html` to pure Metro UI v5 cards, tabs, inputs, and remark alerts with zero custom CSS.**

## Performance

- **Duration:** ~2 min
- **Tasks:** 3
- **Files modified:** 3

## Accomplishments
- Replaced `login.html` legacy CSS links and `.form-container` with a centered Metro UI `card` using `data-role="tabs"` (`Credentials` and `Player ID`), `data-role="input"` fields, and `remark alert d-none` error containers.
- Updated `public/scripts/login.ts` to toggle `d-none` via `classList` instead of inline `style.display`, and removed the duplicate `// @ts-nocheck`.
- Replaced `register.html` legacy CSS links and inline styles with a centered Metro UI `card`, `remark info`, `data-role="input"` fields, and `button primary w-100`.
