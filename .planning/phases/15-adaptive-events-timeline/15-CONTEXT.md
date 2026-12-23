# Phase 15: Adaptive Events Timeline (Gantt + Vertical Timeline) - Context

**Gathered:** 2026-12-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Replace the cramped `SerpentineChart` inside `#timeline-modal-backdrop` (`public/index.html` / `public/scripts/events.ts`) with an **adaptive timeline** that works cleanly in both **landscape** and **portrait** orientations while displaying complete event details inline:
- **Landscape / Desktop (`window.innerWidth >= 768 && window.innerWidth >= window.innerHeight`, or `>= 768px`):** amCharts 4 **Horizontal Gantt Chart** (`am4charts.XYChart`) with one row per event, full event name + countdown inline, dashed amber **`NOW`** line, and smooth scroll/zoom.
- **Portrait / Mobile (`< 768px` or portrait aspect):** Clean **Vertical Chronological Timeline** built with pure Metro UI v5 cards, left date/status rail, color-coded type indicator, duration progress bar, full event name, window timestamps, and countdown badge.

</domain>

<decisions>
## Implementation Decisions

### 1. Adaptive Orientation Strategy
- **D-01:** Automatically pick the view based on viewport orientation/width (and re-render cleanly on debounced `resize` / `orientationchange` while the modal is open):
  - **Landscape (`width >= 768px` and `width >= height`):** amCharts 4 `XYChart` Horizontal Gantt.
  - **Portrait (`width < 768px` or `height > width`):** Vertical Chronological Timeline cards (zero cramped SVG labels, native vertical scrolling).

### 2. One Row Per Individual Event
- **D-02:** Plot **one row per individual event** (not grouped by category lane), sorted with **Ongoing** events (soonest ending first) followed by **Upcoming** events (soonest starting first).
- **D-03:** In the Horizontal Gantt (`XYChart`):
  - `CategoryAxis` (`yAxis`) shows crisp event name labels (truncated gracefully with full text in tooltip) with row height scaled dynamically (`~38px` per event, minimum `340px`, no overlapping labels).
  - `ColumnSeries` horizontal duration bars (`openDateX` = start, `dateX` = end) colored by `EVENT_COLORS[event.eventType]`.
  - Inline `LabelBullet` displaying the countdown (`Ends in …` / `Starts in …`) beside/inside each bar.
  - Vertical dashed amber **`NOW`** `DateAxis` axis range marker.
  - `am4charts.XYCursor` + `scrollbarX` for zooming/panning dense event clusters.
- **D-04:** In the Vertical Chronological Timeline (portrait):
  - Metro UI v5 cards with a left color-coded status accent/dot, full event name, type badge, status/countdown pill (`Ongoing` `bg-green fg-dark` / `Upcoming` `bg-blue fg-white`), formatted `start → end` window, and a compact `.progress-component` duration bar showing progress through ongoing events.

### 3. Date Window & "Show All" Toggle
- **D-05:** Default view window is **`now` → `+30 days`**.
- **D-06:** Add a **`+30d` / `Show All`** toggle pill inside the modal toolbar so users can expand beyond `+30 days` to see all future events without losing the default clean 30-day view.

### 4. Preserved Controls & Cleanup
- **D-07:** Keep the **Chart / List** toggle pills in `#timeline-modal-backdrop` header (`Chart` renders the adaptive Gantt/Vertical timeline; `List` renders the compact chronological table).
- **D-08:** Keep click/tap on any Gantt bar, vertical timeline card, or table row closing `#timeline-modal-backdrop` and opening `showEventDetailModal(event, color)`.
- **D-09:** Remove unused `plugins/timeline.js` and `plugins/bullets.js` script tags from `public/index.html` (no longer needed once `SerpentineChart` is replaced by `am4charts.XYChart`), keeping `core.js`, `charts.js`, `themes/dark.js`, and `themes/animated.js`.
- **D-10:** Properly call `disposeTimelineChart()` and remove the resize listener when closing the modal or switching views.

### Existing Constraints (Carried Forward)
- Zero custom CSS files (`public/*.css` stays empty; no `<style>` tags).
- Dark-mode-only (`.dark-side`) and WCAG AA contrast (`bg-green fg-dark`, `bg-cobalt fg-white`).
- Header-height-aware modal sizing & flex-scrollable body from commit `eec1588`.
- Uncapped `#serpentine-legend` → rename to `#timeline-legend` showing all distinct event types present in the active window.

</decisions>

<specifics>
## Specific Ideas
- Use `eventID` (or unique `${name}__${idx}`) as the `yAxis` category key so two events with the same display name never collapse onto the same Gantt row; display `name` via label adapter (`categoryAxis.renderer.labels.template.adapter.add('textOutput', ...)` or mapping a `label` field).
- On the Vertical Timeline, group or visually separate **Ongoing** and **Upcoming** sections so users immediately spot what is live right now.

</specifics>

<deferred>
## Deferred Ideas
- Filtering events by `eventType` directly when clicking a legend pill.

</deferred>

---

*Phase: 15-adaptive-events-timeline*
*Context gathered: 2026-12-23*
