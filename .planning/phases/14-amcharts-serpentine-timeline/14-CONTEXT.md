# Phase 14: amCharts 4 Serpentine Events Timeline - Context

**Gathered:** 2026-12-22
**Status:** Ready for planning

<domain>
## Phase Boundary

Replace the chronological events table inside the expanded **Current & Upcoming Events** modal (`#timeline-modal-backdrop` in `public/index.html` / `public/scripts/events.ts`) with a mobile-friendly, dark-themed **amCharts 4 Serpentine Timeline Chart** (`am4plugins_timeline.SerpentineChart`), while keeping the compact event list in the Column 1 card on `index.html` and preserving the existing `showEventDetailModal()` flow.

</domain>

<decisions>
## Implementation Decisions

### 1. Placement & Layout
- **D-01:** Keep the compact ongoing/upcoming event list inside the Column 1 card (`#events-card` in `public/index.html`) for fast scanning at narrow column width.
- **D-02:** Render the **amCharts 4 Serpentine Timeline Chart** inside the expanded modal (`#timeline-modal-backdrop` / `#timeline-scroll-container`) using `am4plugins_timeline.SerpentineChart`.

### 2. CDN & Security (CSP)
- **D-03:** Load amCharts 4 CDN scripts in `public/index.html`:
  - `https://cdn.amcharts.com/lib/4/core.js`
  - `https://cdn.amcharts.com/lib/4/charts.js`
  - `https://cdn.amcharts.com/lib/4/plugins/timeline.js`
  - `https://cdn.amcharts.com/lib/4/themes/dark.js`
  - `https://cdn.amcharts.com/lib/4/themes/animated.js`
- **D-04:** Update `server.ts` `Content-Security-Policy` `script-src` to allow `https://cdn.amcharts.com`.

### 3. Mobile-Friendly Responsive Design
- **D-05:** Add a **Chart / List** view toggle (`<span role="button">` pills or Metro buttons with `bg-cobalt fg-white` active / `bg-steel fg-dark` inactive) inside the `#timeline-modal-backdrop` header bar so users on any screen can switch between the Serpentine Timeline Chart and the accessible chronological table.
- **D-06:** Dynamically adjust the Serpentine chart configuration for viewport width:
  - Desktop (`>= 768px`): `levelCount = 3` (or `4` when many events span long ranges), generous container height (`min-height: 520px; height: 65vh`).
  - Mobile (`< 768px`): fewer levels (`levelCount = 2`), taller container (`min-height: 480px; height: 68vh`), compact axis labels, touch-friendly `CurveColumnSeries` hit targets and zoom/pan scrollbar.
- **D-07:** Properly dispose the amCharts instance (`chart.dispose()`) when closing the modal or switching to List view to prevent memory leaks.

### 4. Data & Series Plotting
- **D-08:** Show **all ongoing & upcoming events** (regardless of date range) as duration bars along the serpentine path using `am4plugins_timeline.CurveColumnSeries` (with `openDateX` = start date, `dateX` = end date, colored by `EVENT_COLORS[event.eventType]`).
- **D-09:** Group/stack overlapping events cleanly across tracks (`CategoryAxis` on Y or event category lanes) so simultaneous events don't cover each other.
- **D-10:** Add a subtle "Now" marker (`DateAxis` axisRange line) showing current time along the serpentine path.

### 5. Interaction & Dark Theme
- **D-11:** Apply `am4themes_dark` + `am4themes_animated` so axes, grids, scrollbars, and labels match the dark-mode-only Metro UI v5 palette with crisp contrast.
- **D-12:** Hover/tap tooltips display event name, status (`Ongoing` / `Upcoming`), countdown (`Starts in …` / `Ends in …`), and event type/heading.
- **D-13:** Clicking/tapping any event bar closes the timeline modal and opens the existing `showEventDetailModal(event, color)`.

### Existing Constraints (Carried Forward)
- Zero custom CSS files (`public/*.css` stays empty; no `<style>` tags).
- Dark-mode-only (`.dark-side`).
- Pure Metro UI v5 classes; inline styles only for dynamic dimensions/colors.
- Keep existing header-height offset & flex-scrollable modal sizing from commit `eec1588`.

</decisions>

<specifics>
## Specific Ideas
- Use `am4core.ready(...)` defensively and guard against `window.am4plugins_timeline` missing (gracefully fall back to the List table with an inline `remark warning` if CDN fails or is blocked).
- On very tall/wide timelines, include `chart.scrollbarX` (and `chart.cursor = new am4plugins_timeline.CurveCursor()`) so users can zoom into dense clusters of overlapping events on both desktop and mobile.

</specifics>

<deferred>
## Deferred Ideas
- Adding a mini serpentine sparkline directly inside the Column 1 card.
- Filtering events by `eventType` chips inside the timeline modal.

</deferred>

---

*Phase: 14-amcharts-serpentine-timeline*
*Context gathered: 2026-12-22*
