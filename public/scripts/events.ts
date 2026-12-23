// @ts-nocheck
/**
 * This script fetches and displays Pokemon GO events in the public dashboard.
 */
let cachedEvents = [];
let showAllEvents = false;
let activeTimelineChart = null;
let timelineViewMode = 'chart';
let timelineWindowMode = '30d';
let timelineResizeHandler = null;
let timelineResizeTimer = null;

function isTimelineLandscape() {
    return window.innerWidth >= 768 && window.innerWidth >= window.innerHeight;
}

function disposeTimelineChart() {
    if (activeTimelineChart) {
        try {
            activeTimelineChart.dispose();
        } catch {}
        activeTimelineChart = null;
    }
}

function renderTimelineLegend(host, trackMap) {
    if (!host) return;
    host.innerHTML = Array.from(trackMap.entries()).map(([label, color]) =>
        `<span class="d-inline-flex flex-align-center px-2 py-1 text-small border-radius-4" style="background: rgba(255,255,255,0.06);">
            <span class="d-inline-block mr-1" style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color}; flex-shrink: 0;"></span>
            <span>${label}</span>
        </span>`
    ).join('');
}

function buildTrackMap(ordered, eventColors) {
    const trackMap = new Map();
    ordered.forEach(({ event }) => {
        const track = event.heading || event.eventType || 'Event';
        const color = eventColors[event.eventType] || eventColors['default'];
        if (!trackMap.has(track)) trackMap.set(track, color);
    });
    return trackMap;
}

function renderTimelineTable(scrollContainer, ordered, eventColors, closeModal) {
    const fmt = (d) => parseLocalDate(d).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

    scrollContainer.innerHTML = `
        <table class="table striped row-border m-0">
            <thead>
                <tr>
                    <th>Status</th>
                    <th>Event</th>
                    <th class="d-none d-table-cell-md">Type</th>
                    <th class="d-none d-table-cell-md">Window</th>
                    <th>Timer</th>
                </tr>
            </thead>
            <tbody>
                ${ordered.map(({ event, isUpcoming }) => {
                    const color = eventColors[event.eventType] || eventColors['default'];
                    const statusBadge = isUpcoming
                        ? '<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>'
                        : '<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>';
                    const timer = getTimeRemaining(isUpcoming ? event.start : event.end);
                    const timerLabel = isUpcoming ? `Starts in ${timer}` : `Ends in ${timer}`;
                    return `
                        <tr class="c-pointer timeline-event-row" data-event-id="${event.eventID}">
                            <td>${statusBadge}</td>
                            <td class="text-bold">${event.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${color}; border-radius: 4px;">${event.heading || event.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${fmt(event.start)} → ${fmt(event.end)}</td>
                            <td class="text-small text-bold">${timerLabel}</td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;

    scrollContainer.querySelectorAll('.timeline-event-row').forEach(row => {
        row.addEventListener('click', () => {
            const eventId = row.getAttribute('data-event-id');
            const ev = cachedEvents.find(e => e.eventID === eventId);
            if (ev) {
                closeModal();
                showEventDetailModal(ev, eventColors[ev.eventType] || eventColors['default']);
            }
        });
    });
}

function renderGanttChart(scrollContainer, ordered, eventColors, windowEnd, closeModal) {
    disposeTimelineChart();

    const am4core = window.am4core;
    const am4charts = window.am4charts;

    if (!am4core || !am4charts || typeof am4charts.XYChart !== 'function') {
        scrollContainer.innerHTML = '<div class="p-3"><div class="remark warning mb-3">Interactive Gantt chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';
        const fallback = document.getElementById('timeline-fallback-table');
        if (fallback) renderTimelineTable(fallback, ordered, eventColors, closeModal);
        return;
    }

    const rowHeightPx = 38;
    const chartHeight = Math.max(360, ordered.length * rowHeightPx + 96);
    const rangeLabel = windowEnd ? 'Next 30 days' : 'All upcoming events';

    scrollContainer.innerHTML = `
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Click any bar for event details. Drag the scrollbar or chart to zoom dates.</span>
            <span>${ordered.length} events • ${rangeLabel}</span>
        </div>
        <div id="gantt-chart-container" class="w-100" style="height: ${chartHeight}px;"></div>
        <div id="timeline-legend" class="d-flex flex-wrap gap-2 px-3 pt-1 pb-3"></div>
    `;

    const chartDiv = document.getElementById('gantt-chart-container');
    if (!chartDiv) return;

    const trackMap = buildTrackMap(ordered, eventColors);
    renderTimelineLegend(document.getElementById('timeline-legend'), trackMap);

    am4core.ready(() => {
        if (!document.body.contains(chartDiv)) return;
        disposeTimelineChart();

        if (window.am4themes_dark) am4core.useTheme(window.am4themes_dark);
        if (window.am4themes_animated) am4core.useTheme(window.am4themes_animated);

        const chart = am4core.create(chartDiv, am4charts.XYChart);
        activeTimelineChart = chart;
        chart.padding(10, 20, 12, 8);
        chart.fontSize = 11;

        const now = new Date();
        const nameByKey = {};
        const chartData = ordered.map(({ event, isUpcoming }, idx) => {
            const rawStart = parseLocalDate(event.start);
            const rawEnd = parseLocalDate(event.end);
            const start = rawStart < now ? new Date(now) : rawStart;
            let end = (windowEnd && rawEnd > windowEnd) ? new Date(windowEnd) : rawEnd;
            if (end.getTime() <= start.getTime() + 3600000) {
                const bumped = start.getTime() + 3600000 * 6;
                end = new Date(windowEnd ? Math.min(windowEnd.getTime(), bumped) : bumped);
            }
            const timer = getTimeRemaining(isUpcoming ? event.start : event.end);
            const color = eventColors[event.eventType] || eventColors['default'];
            const track = event.heading || event.eventType || 'Event';
            const rowKey = `${event.eventID || 'ev'}__${idx}`;
            nameByKey[rowKey] = event.name;
            return {
                rowKey,
                name: event.name,
                track,
                start,
                end,
                color,
                statusLabel: isUpcoming ? 'Upcoming' : 'Ongoing',
                timerLabel: isUpcoming ? `Starts in ${timer}` : `Ends in ${timer}`,
                rawEvent: event
            };
        });

        chart.data = chartData;

        const categoryAxis = chart.yAxes.push(new am4charts.CategoryAxis());
        categoryAxis.dataFields.category = 'rowKey';
        categoryAxis.renderer.inversed = true;
        categoryAxis.renderer.minGridDistance = 1;
        categoryAxis.renderer.grid.template.location = 0;
        categoryAxis.renderer.grid.template.strokeOpacity = 0.12;
        categoryAxis.renderer.labels.template.fill = am4core.color('#dbdfe7');
        categoryAxis.renderer.labels.template.fontSize = 11;
        categoryAxis.renderer.labels.template.truncate = true;
        categoryAxis.renderer.labels.template.maxWidth = 220;
        categoryAxis.renderer.labels.template.adapter.add('textOutput', (text) => {
            return (text && nameByKey[text]) ? nameByKey[text] : text;
        });
        categoryAxis.tooltip.disabled = true;

        const dateAxis = chart.xAxes.push(new am4charts.DateAxis());
        dateAxis.min = now.getTime();
        if (windowEnd) {
            dateAxis.max = windowEnd.getTime();
            dateAxis.strictMinMax = true;
        }
        dateAxis.baseInterval = { count: 1, timeUnit: 'hour' };
        dateAxis.renderer.minGridDistance = 65;
        dateAxis.renderer.grid.template.strokeOpacity = 0.15;
        dateAxis.renderer.labels.template.fill = am4core.color('#dbdfe7');
        dateAxis.dateFormats.setKey('day', 'MMM d');
        dateAxis.periodChangeDateFormats.setKey('day', 'MMM d');
        dateAxis.tooltip.background.fillOpacity = 0.9;

        // Vertical dashed amber "NOW" marker
        const nowRange = dateAxis.axisRanges.create();
        nowRange.date = now;
        nowRange.grid.stroke = am4core.color('#ffc929');
        nowRange.grid.strokeWidth = 2;
        nowRange.grid.strokeOpacity = 0.95;
        nowRange.grid.strokeDasharray = '4,3';
        nowRange.label.text = 'NOW';
        nowRange.label.fill = am4core.color('#ffc929');
        nowRange.label.fontWeight = 'bold';
        nowRange.label.fontSize = 10;
        nowRange.label.verticalCenter = 'bottom';
        nowRange.label.horizontalCenter = 'left';

        const series = chart.series.push(new am4charts.ColumnSeries());
        series.dataFields.categoryY = 'rowKey';
        series.dataFields.openDateX = 'start';
        series.dataFields.dateX = 'end';
        series.columns.template.height = am4core.percent(62);
        series.columns.template.propertyFields.fill = 'color';
        series.columns.template.propertyFields.stroke = 'color';
        series.columns.template.fillOpacity = 0.9;
        series.columns.template.strokeOpacity = 1;
        series.columns.template.cornerRadiusTopLeft = 4;
        series.columns.template.cornerRadiusBottomLeft = 4;
        series.columns.template.cornerRadiusTopRight = 4;
        series.columns.template.cornerRadiusBottomRight = 4;
        series.columns.template.cursorOverStyle = am4core.MouseCursorStyle.pointer;
        series.columns.template.tooltipText = '[bold]{name}[/]\n{statusLabel} • {timerLabel}\n[opacity:0.85]{track}[/]';
        series.tooltip.label.wrap = true;
        series.tooltip.label.maxWidth = 300;

        // Inline countdown label beside each bar
        const labelBullet = series.bullets.push(new am4charts.LabelBullet());
        labelBullet.label.text = '{timerLabel}';
        labelBullet.label.fill = am4core.color('#dbdfe7');
        labelBullet.label.fontSize = 10;
        labelBullet.label.horizontalCenter = 'left';
        labelBullet.label.dx = 6;
        labelBullet.label.hideOversized = false;
        labelBullet.label.truncate = false;
        labelBullet.locationX = 1;

        series.columns.template.events.on('hit', (ev) => {
            const item = ev.target.dataItem && ev.target.dataItem.dataContext;
            if (item && item.rawEvent) {
                closeModal();
                showEventDetailModal(item.rawEvent, item.color);
            }
        });

        const cursor = new am4charts.XYCursor();
        cursor.behavior = 'zoomX';
        cursor.lineY.disabled = true;
        cursor.xAxis = dateAxis;
        cursor.yAxis = categoryAxis;
        chart.cursor = cursor;

        chart.scrollbarX = new am4core.Scrollbar();
        chart.scrollbarX.marginBottom = 8;
    });
}

function renderVerticalTimeline(scrollContainer, ordered, eventColors, windowEnd, closeModal) {
    disposeTimelineChart();
    const fmt = (d) => parseLocalDate(d).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const nowMs = Date.now();
    const ongoing = ordered.filter(o => !o.isUpcoming);
    const upcoming = ordered.filter(o => o.isUpcoming);
    const trackMap = buildTrackMap(ordered, eventColors);
    const rangeLabel = windowEnd ? 'Next 30 days' : 'All upcoming events';

    const renderCard = ({ event, isUpcoming }) => {
        const color = eventColors[event.eventType] || eventColors['default'];
        const track = event.heading || event.eventType || 'Event';
        const timer = getTimeRemaining(isUpcoming ? event.start : event.end);
        const timerLabel = isUpcoming ? `Starts in ${timer}` : `Ends in ${timer}`;
        const badgeClass = isUpcoming ? 'bg-blue fg-white' : 'bg-green fg-dark text-bold';
        let progressHtml = '';
        if (!isUpcoming) {
            const s = parseLocalDate(event.start).getTime();
            const e = parseLocalDate(event.end).getTime();
            const pct = e > s ? Math.max(2, Math.min(100, Math.round(((nowMs - s) / (e - s)) * 100))) : 100;
            progressHtml = `
                <div class="progress-component w-100 mt-2" style="height: 6px;">
                    <div class="progress" data-role="progress" data-value="${pct}">
                        <div class="bar" style="width: ${pct}%; background-color: ${color};"></div>
                    </div>
                </div>
            `;
        }
        return `
            <div class="vertical-timeline-card card w-100 m-0 mb-2 p-3 c-pointer border-radius-6"
                 role="button" tabindex="0"
                 data-event-id="${event.eventID}"
                 style="border-left: 4px solid ${color};">
                <div class="d-flex flex-justify-between flex-align-start gap-2 mb-1">
                    <div class="text-bold" style="line-height: 1.25;">${event.name}</div>
                    <span class="px-2 py-1 text-small ${badgeClass}" style="border-radius: 4px; white-space: nowrap; flex-shrink: 0;">${timerLabel}</span>
                </div>
                <div class="d-flex flex-wrap flex-align-center gap-2 text-small fg-gray">
                    <span class="px-2 py-0 text-small fg-white border-radius-4" style="background-color: ${color};">${track}</span>
                    <span>${fmt(event.start)} → ${fmt(event.end)}</span>
                </div>
                ${progressHtml}
            </div>
        `;
    };

    scrollContainer.innerHTML = `
        <div class="p-3">
            <div class="d-flex flex-justify-between flex-align-center text-small fg-gray mb-2">
                <span>Tap any event card for full details</span>
                <span>${ordered.length} events • ${rangeLabel}</span>
            </div>
            <div id="timeline-legend" class="d-flex flex-wrap gap-2 mb-3"></div>
            ${ongoing.length > 0 ? `<div class="text-bold text-upper text-small fg-gray mb-2">Ongoing (${ongoing.length})</div>${ongoing.map(renderCard).join('')}` : ''}
            ${upcoming.length > 0 ? `<div class="text-bold text-upper text-small fg-gray mt-3 mb-2">Upcoming (${upcoming.length})</div>${upcoming.map(renderCard).join('')}` : ''}
        </div>
    `;

    renderTimelineLegend(document.getElementById('timeline-legend'), trackMap);

    scrollContainer.querySelectorAll('.vertical-timeline-card').forEach(card => {
        const open = () => {
            const eventId = card.getAttribute('data-event-id');
            const ev = cachedEvents.find(e => e.eventID === eventId);
            if (ev) {
                closeModal();
                showEventDetailModal(ev, eventColors[ev.eventType] || eventColors['default']);
            }
        };
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });
    });
}

function parseLocalDate(dateStr) {
    if (!dateStr) return new Date();
    const matches = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);
    if (matches) {
        return new Date(
            parseInt(matches[1], 10),
            parseInt(matches[2], 10) - 1,
            parseInt(matches[3], 10),
            parseInt(matches[4], 10),
            parseInt(matches[5], 10),
            parseInt(matches[6], 10)
        );
    }
    return new Date(dateStr);
}

const EVENT_COLORS = {
    'community-day': '#1660a9',
    'raid-day': '#e74c3c',
    'raid-battles': '#c0392b',
    'event': '#27ae60',
    'raid-hour': '#c0392b',
    'research': '#1abc9c',
    'timed-research': '#1abc9c',
    'limited-research': '#159e83',
    'live-event': '#d63031',
    'pokemon-go-fest': '#153d94',
    'research-breakthrough': '#795548',
    'special-research': '#13a185',
    'global-challenge': '#0a64b5',
    'go-rocket-takeover': '#1e1e1e',
    'team-go-rocket': '#1e1e1e',
    'giovanni-special-research': '#1e272e',
    'safari-zone': '#3d7141',
    'ticketed-event': '#de3e9b',
    'go-battle-league': '#8e44ad',
    'pokemon-spotlight-hour': '#e58e26',
    'bonus-hour': '#40407a',
    'update': '#2980b9',
    'raid-weekend': '#6f1e51',
    'potential-ultra-unlock': '#2c3e50',
    'location-specific': '#284b92',
    'season': '#38ada9',
    'elite-raids': '#a21416',
    'pokemon-go-tour': '#1d3a74',
    'pokestop-showcase': '#ff9f43',
    'default': '#7f8c8d'
};

function getTimeRemaining(targetTime) {
    const total = parseLocalDate(targetTime).getTime() - new Date().getTime();
    if (total <= 0) return 'Soon';

    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((total / 1000 / 60) % 60);

    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
}

async function loadEvents() {
    const eventsContainer = document.getElementById('events-container');
    if (!eventsContainer) return;

    const API_URL = 'https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json';

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch events');

        cachedEvents = await response.json();
        const now = new Date();

        const activeEvents = [];
        const upcomingEvents = [];

        cachedEvents.forEach(event => {
            const start = parseLocalDate(event.start);
            const end = parseLocalDate(event.end);
            if (now >= start && now <= end) {
                activeEvents.push(event);
            } else if (now < start) {
                upcomingEvents.push(event);
            }
        });

        upcomingEvents.sort((a, b) => parseLocalDate(a.start) - parseLocalDate(b.start));
        activeEvents.sort((a, b) => parseLocalDate(a.end) - parseLocalDate(b.end));

        if (activeEvents.length === 0 && upcomingEvents.length === 0) {
            eventsContainer.innerHTML = '<div class="remark info">No active or upcoming events found.</div>';
            return;
        }

        let displayedActive = activeEvents;
        let displayedUpcoming = upcomingEvents;
        const defaultLimit = 5;
        const totalCount = activeEvents.length + upcomingEvents.length;
        const hasMore = totalCount > defaultLimit;

        if (!showAllEvents && hasMore) {
            if (activeEvents.length >= defaultLimit) {
                displayedActive = activeEvents.slice(0, defaultLimit);
                displayedUpcoming = [];
            } else {
                displayedActive = activeEvents;
                displayedUpcoming = upcomingEvents.slice(0, defaultLimit - activeEvents.length);
            }
        }

        const renderEvent = (event, isUpcoming) => {
            const statusText = isUpcoming ? 'Starts in' : 'Ends in';
            const timer = getTimeRemaining(isUpcoming ? event.start : event.end);
            const color = EVENT_COLORS[event.eventType] || EVENT_COLORS['default'];
            const badgeClass = isUpcoming ? 'bg-blue fg-white' : 'bg-green fg-dark text-bold';

            return `
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${event.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${color}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${event.name}">${event.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${badgeClass}" style="border-radius: 4px; white-space: nowrap;">${statusText} ${timer}</span>
                </div>
            `;
        };

        let html = '';
        if (displayedActive.length > 0) {
            html += '<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>';
            html += displayedActive.map(e => renderEvent(e, false)).join('');
        }
        if (displayedUpcoming.length > 0) {
            html += '<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>';
            html += displayedUpcoming.map(e => renderEvent(e, true)).join('');
        }

        if (hasMore) {
            html += `
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${showAllEvents ? 'Show Less' : `Show All (${totalCount})`}
                </button>
            `;
        }

        eventsContainer.innerHTML = html;

        eventsContainer.querySelectorAll('.event-item').forEach(item => {
            item.addEventListener('click', () => {
                const eventId = item.getAttribute('data-event-id');
                const event = cachedEvents.find(e => e.eventID === eventId);
                if (event) {
                    showEventDetailModal(event, EVENT_COLORS[event.eventType] || EVENT_COLORS['default']);
                }
            });
        });

        const toggleBtn = document.getElementById('toggle-events-btn');
        if (toggleBtn) {
            toggleBtn.onclick = () => {
                showAllEvents = !showAllEvents;
                loadEvents();
            };
        }

        const expandBtn = document.getElementById('expand-events-btn');
        if (expandBtn) {
            expandBtn.onclick = () => {
                showTimelineModal(EVENT_COLORS);
            };
        }
    } catch (error) {
        console.error('Error loading events:', error);
        eventsContainer.innerHTML = '<div class="remark alert">Error loading events.</div>';
    }
}

function showTimelineModal(eventColors) {
    const backdrop = document.getElementById('timeline-modal-backdrop') as HTMLDialogElement | null;
    const scrollContainer = document.getElementById('timeline-scroll-container');
    const closeBtn = document.getElementById('timeline-modal-close-btn');
    const expandBtn = document.getElementById('expand-events-btn');

    if (!backdrop || !scrollContainer || !closeBtn) return;

    const appbar = document.getElementById('main-appbar');
    const topOffset = Math.ceil(appbar ? appbar.getBoundingClientRect().height : 52) + 12;
    const maxH = `calc(100vh - ${topOffset + 12}px)`;
    backdrop.style.top = `${topOffset}px`;
    backdrop.style.bottom = '12px';
    backdrop.style.maxHeight = maxH;
    const timelineCard = document.getElementById('timeline-modal-content');
    if (timelineCard) timelineCard.style.maxHeight = maxH;

    const cleanupResize = () => {
        if (timelineResizeTimer) {
            clearTimeout(timelineResizeTimer);
            timelineResizeTimer = null;
        }
        if (timelineResizeHandler) {
            window.removeEventListener('resize', timelineResizeHandler);
            window.removeEventListener('orientationchange', timelineResizeHandler);
            timelineResizeHandler = null;
        }
    };

    const closeModal = () => {
        cleanupResize();
        disposeTimelineChart();
        if (backdrop.open) backdrop.close();
        if (expandBtn) expandBtn.setAttribute('aria-expanded', 'false');
    };

    closeBtn.onclick = closeModal;
    backdrop.onclose = () => {
        cleanupResize();
        disposeTimelineChart();
    };
    backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal();
    };

    const getTimelineEvents = () => {
        const now = new Date();
        const windowEnd = timelineWindowMode === '30d' ? new Date(now.getTime() + 30 * 86400000) : null;
        const ongoing = [];
        const upcoming = [];

        cachedEvents.forEach(event => {
            const start = parseLocalDate(event.start);
            const end = parseLocalDate(event.end);
            if (end < now) return;
            if (windowEnd && start > windowEnd) return;
            if (start <= now && end >= now) {
                ongoing.push(event);
            } else {
                upcoming.push(event);
            }
        });

        ongoing.sort((a, b) => parseLocalDate(a.end) - parseLocalDate(b.end));
        upcoming.sort((a, b) => parseLocalDate(a.start) - parseLocalDate(b.start));

        return {
            ordered: [
                ...ongoing.map(e => ({ event: e, isUpcoming: false })),
                ...upcoming.map(e => ({ event: e, isUpcoming: true }))
            ],
            windowEnd
        };
    };

    const range30dBtn = document.getElementById('timeline-range-30d');
    const rangeAllBtn = document.getElementById('timeline-range-all');
    const chartToggleBtn = document.getElementById('timeline-view-chart');
    const listToggleBtn = document.getElementById('timeline-view-list');

    const setActivePill = (el, active) => {
        if (!el) return;
        el.classList.toggle('bg-cobalt', active);
        el.classList.toggle('fg-white', active);
        el.classList.toggle('bg-steel', !active);
        el.classList.toggle('fg-dark', !active);
    };

    const syncToggleButtons = () => {
        const isChart = timelineViewMode === 'chart';
        const is30d = timelineWindowMode === '30d';
        setActivePill(chartToggleBtn, isChart);
        setActivePill(listToggleBtn, !isChart);
        setActivePill(range30dBtn, is30d);
        setActivePill(rangeAllBtn, !is30d);
    };

    const renderActiveView = () => {
        disposeTimelineChart();
        syncToggleButtons();
        const { ordered, windowEnd } = getTimelineEvents();
        if (ordered.length === 0) {
            scrollContainer.innerHTML = '<div class="p-4"><div class="remark info">No ongoing or upcoming events in this range.</div></div>';
            return;
        }
        if (timelineViewMode === 'chart') {
            if (isTimelineLandscape()) {
                renderGanttChart(scrollContainer, ordered, eventColors, windowEnd, closeModal);
            } else {
                renderVerticalTimeline(scrollContainer, ordered, eventColors, windowEnd, closeModal);
            }
        } else {
            renderTimelineTable(scrollContainer, ordered, eventColors, closeModal);
        }
    };

    const wirePill = (btn, action) => {
        if (!btn) return;
        btn.onclick = action;
        btn.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); action(); } };
    };

    wirePill(chartToggleBtn, () => { timelineViewMode = 'chart'; renderActiveView(); });
    wirePill(listToggleBtn, () => { timelineViewMode = 'list'; renderActiveView(); });
    wirePill(range30dBtn, () => { timelineWindowMode = '30d'; renderActiveView(); });
    wirePill(rangeAllBtn, () => { timelineWindowMode = 'all'; renderActiveView(); });

    cleanupResize();
    let lastLandscape = isTimelineLandscape();
    timelineResizeHandler = () => {
        if (!backdrop.open || timelineViewMode !== 'chart') return;
        if (timelineResizeTimer) clearTimeout(timelineResizeTimer);
        timelineResizeTimer = setTimeout(() => {
            const nowLandscape = isTimelineLandscape();
            if (nowLandscape !== lastLandscape) {
                lastLandscape = nowLandscape;
                renderActiveView();
            }
        }, 200);
    };
    window.addEventListener('resize', timelineResizeHandler);
    window.addEventListener('orientationchange', timelineResizeHandler);

    backdrop.showModal();
    if (expandBtn) expandBtn.setAttribute('aria-expanded', 'true');
    renderActiveView();
}

function showEventDetailModal(event, color) {
    const modalBackdrop = document.getElementById('modal-backdrop') as HTMLDialogElement | null;
    const modalContent = document.getElementById('modal-content');
    if (!modalBackdrop || !modalContent) return;

    const appbar = document.getElementById('main-appbar');
    const topOffset = Math.ceil(appbar ? appbar.getBoundingClientRect().height : 52) + 12;
    const maxH = `calc(100vh - ${topOffset + 12}px)`;
    modalBackdrop.style.top = `${topOffset}px`;
    modalBackdrop.style.bottom = '12px';
    modalBackdrop.style.maxHeight = maxH;
    modalContent.style.maxHeight = maxH;

    const isLiteMode = localStorage.getItem('liteMode') === 'enabled';
    const now = new Date();
    const start = parseLocalDate(event.start);
    const end = parseLocalDate(event.end);

    const timerTarget = now < start ? event.start : event.end;
    const timerPrefix = now < start ? 'Starts in:' : 'Ends in:';
    const timerText = `${timerPrefix} ${getTimeRemaining(timerTarget)}`;

    const renderTile = (item, showShiny = false) => `
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${item.image && !isLiteMode ? `<img src="${item.image}" alt="${item.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">` : ''}
                <div class="text-small text-bold mt-1">${item.name}</div>
                ${(showShiny || item.canBeShiny) ? '<span class="text-small" title="Shiny Available">✨</span>' : ''}
            </div>
        </div>
    `;

    let extraDataHtml = '';
    const extra = event.extraData || {};

    if (event.eventType === 'pokemon-spotlight-hour' && extra.spotlight) {
        const sp = extra.spotlight;
        extraDataHtml = `
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${sp.image && !isLiteMode ? `<img src="${sp.image}" alt="${sp.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">` : ''}
                            <div class="text-bold mt-2">${sp.name} ${sp.canBeShiny ? '✨' : ''}</div>
                        </div>
                    </div>
                </div>
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                        <div class="card-content d-block p-3">
                            <div class="remark info m-0">🎁 ${sp.bonus || 'No Extra Bonus'}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else if ((event.eventType === 'raid-battles' || event.eventType === 'raid-hour' || event.eventType === 'raid-day') && extra.raidbattles) {
        const rb = extra.raidbattles;
        const bosses = rb.bosses || [];
        const shinies = rb.shinies || [];

        extraDataHtml = `
            ${bosses.length > 0 ? `
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${bosses.map(b => renderTile(b)).join('')}</div></div>
                </div>` : ''}
            ${shinies.length > 0 ? `
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${shinies.map(s => renderTile(s, true)).join('')}</div></div>
                </div>` : ''}
        `;
    } else if (event.eventType === 'community-day' && extra.communityday) {
        const cd = extra.communityday;
        const spawns = cd.spawns || [];
        const bonuses = cd.bonuses || [];
        const shinies = cd.shinies || [];
        const bonusDisclaimers = cd.bonusDisclaimers || [];
        const specialResearch = cd.specialresearch || [];

        extraDataHtml = `
            ${spawns.length > 0 ? `
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${spawns.map(s => renderTile(s)).join('')}</div></div>
                </div>` : ''}
            ${shinies.length > 0 ? `
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${shinies.map(s => renderTile(s, true)).join('')}</div></div>
                </div>` : ''}
            ${bonuses.length > 0 ? `
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${bonuses.map(b => `<li class="mb-1">${b.text}</li>`).join('')}
                        </ul>
                        ${bonusDisclaimers.length > 0 ? `<div class="text-small fg-gray mt-2">${bonusDisclaimers.join('<br>')}</div>` : ''}
                    </div>
                </div>` : ''}
            ${specialResearch.length > 0 ? `
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${specialResearch.map(step => `
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${step.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${step.tasks.map(t => `
                                            <tr>
                                                <td>${t.text}</td>
                                                <td class="text-right text-small text-bold">${t.reward.text}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        `).join('')}
                    </div>
                </div>` : ''}
        `;
    } else {
        const isSpawns = extra.generic?.hasSpawns;
        const isResearch = extra.generic?.hasFieldResearchTasks;
        extraDataHtml = `
            <div class="card w-100 mb-3">
                <div class="card-content d-block p-4 text-center">
                    <p class="mb-3">Standard Event details and timers are active.</p>
                    <div class="d-flex flex-justify-center flex-wrap gap-2">
                        <span class="px-3 py-1 text-small ${isSpawns ? 'bg-green fg-dark text-bold' : 'bg-gray fg-white'}" style="border-radius: 4px;">
                            ${isSpawns ? '✅ Wild Spawns Active' : '❌ No Special Spawns'}
                        </span>
                        <span class="px-3 py-1 text-small ${isResearch ? 'bg-green fg-dark text-bold' : 'bg-gray fg-white'}" style="border-radius: 4px;">
                            ${isResearch ? '✅ Field Research Available' : '❌ No Special Research Tasks'}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }

    modalContent.innerHTML = `
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${color}; flex-shrink: 0;">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${color}; border-radius: 4px;">${event.heading}</span>
                <div class="text-bold h5 m-0">${event.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 140px); overflow-y: auto;">
            <div class="remark info mb-4">📅 ${timerText}</div>
            ${extraDataHtml}
            <div class="text-right mt-4">
                <a href="${event.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
        closeBtn.onclick = (e) => {
            e.preventDefault();
            modalBackdrop.close();
        };
    }

    modalBackdrop.onclick = (e) => {
        if (e.target === modalBackdrop) {
            modalBackdrop.close();
        }
    };

    modalBackdrop.showModal();
}

document.addEventListener('DOMContentLoaded', loadEvents);
setInterval(loadEvents, 5 * 60 * 1000);
