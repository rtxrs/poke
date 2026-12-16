# Phase 2: Auth & Health Check Pages - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 2 migrates the three standalone utility/auth pages (`public/login.html`, `public/register.html`, and `public/health-check.html`) and their accompanying scripts (`public/scripts/login.ts`, `public/scripts/health-check.ts`) to pure Metro UI v5 components with zero custom CSS, removing all legacy stylesheet `<link>` tags and inline `<style>` blocks on these 3 pages.

</domain>

<decisions>
## Implementation Decisions

### Login Page Layout & Error Feedback (AUTH-01)
- **D-01:** Render `public/login.html` as a single centered Metro UI `card` using `data-role="tabs"` with two tabs: **Credentials** (`#form-credentials` with `username`, `password`, submit button) and **Player ID** (`#form-playerId` with `playerId`, submit button), plus the "Create a new account" link in the card footer.
- **D-02:** Display login validation and API errors using inline Metro UI `remark alert d-none` blocks (`#credential-error`, `#playerId-error`) toggled via `classList.remove('d-none')` / `classList.add('d-none')` in `public/scripts/login.ts` (preserving `POST /login` JSON payload and redirect to `/me`).

### Register Page Layout (AUTH-02)
- **D-03:** Render `public/register.html` as a single centered Metro UI `card` matching `login.html`'s visual proportions, with a Metro UI info `remark` explaining the PGSharp upload prerequisite, Metro UI `data-role="input"` controls for `playerId`, `web_username`, `password`, a `button primary w-100` submit button, and a footer link to `/login.html`, preserving `form action="/register" method="post"`.

### Health Check Page Layout (AUTH-03)
- **D-04:** Remove the entire `<style>` block (lines 22–109) and `style-base.css` link from `public/health-check.html`. Render `#cron-summary-card` as a full-width Metro UI `card` with semantic Metro badges (`bg-green fg-white`, `bg-red fg-white`, `bg-cyan fg-white`, `bg-gray fg-white`) and `#health-check-container` as full-width stacked Metro UI `card`s with `table striped row-border` and semantic status colors (`fg-green`, `fg-red`, `fg-amber`) driven by `public/scripts/health-check.ts`.

### Legacy Stylesheet Cleanup on Phase 2 Pages
- **D-05:** Remove `/main.css`, `style-base.css`, and `style-public.css` `<link>` tags from `public/login.html`, `public/register.html`, and `public/health-check.html` (actual file deletion happens in Phase 6 after Phases 3–5 finish).

### Agent's Discretion
- Exact Metro UI v5 spacing/grid utilities (`container`, `row`, `cell-md-*`, `p-4`, `mt-4`, `mx-auto`) and icon glyphs (`mif-user`, `mif-lock`, `mif-key`, `mif-checkmark`, etc.).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Requirements
- `.planning/PROJECT.md` — Constraints (zero custom CSS, CDN delivery, MPA preservation)
- `.planning/REQUIREMENTS.md` — `AUTH-01`, `AUTH-02`, `AUTH-03`
- `.planning/ROADMAP.md` — Phase 2 goal and success criteria

### Pages & Scripts
- `public/login.html` & `public/scripts/login.ts` — Login forms (`#form-credentials`, `#form-playerId`) and `POST /login`
- `public/register.html` — Registration form (`POST /register`)
- `public/health-check.html` & `public/scripts/health-check.ts` — Service health UI and `/api/health-check` renderer
- `routes/auth.ts` & `routes/api.ts` — Backend auth and health endpoints

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Metro UI v5 CDN (`metro.css`, `icons.css`, `metro.js`) and no-FOUC `.dark-side` script already wired in all 3 HTML files by Phase 1 (`01-01`).
- Shared sticky `appbar` and theme switcher loaded automatically by `/scripts/loadHeader.ts`.

### Established Patterns
- `public/scripts/login.ts` posts JSON `{ username, password }` or `{ playerId }` to `/login` and redirects to `/me` on `response.ok`.
- `public/register.html` submits standard form POST to `/register` with `playerId`, `web_username`, and `password`.
- `public/scripts/health-check.ts` fetches `/api/health-check`, renders `data.cron` into `#cron-summary-card`, and renders each file key (special-casing `max_battles` without hashes) into `#health-check-container`.

</code_context>

<specifics>
## Specific Ideas

- Ensure long SHA-512 hash strings in `health-check.ts` tables wrap cleanly on mobile/desktop using Metro UI utility classes (`text-break` / `word-break` or Metro table cell wrapping) without custom `<style>` tags.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within Phase 2 scope.

</deferred>

---

*Phase: 02-auth-health-check-pages*
*Context gathered: 2026-12-16*
