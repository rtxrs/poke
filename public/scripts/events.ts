// @ts-nocheck
/**
 * This script fetches and displays Pokemon GO events in the public dashboard.
 */
let cachedEvents = [];
let showAllEvents = false;
let activeTimelineChart = null;
let timelineViewMode = 'chart';

function disposeTimelineChart() {
    if (activeTimelineChart) {
        try {
            activeTimelineChart.dispose();
        } catch {}
        activeTimelineChart = null;
    }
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

function renderSerpentineChart(scrollContainer, ordered, eventColors, closeModal) {
    disposeTimelineChart();

    const am4core = window.am4core;
    const am4charts = window.am4charts;
    const am4plugins_timeline = window.am4plugins_timeline;

    if (!am4core || !am4charts || !am4plugins_timeline || typeof am4plugins_timeline.SerpentineChart !== 'function') {
        scrollContainer.innerHTML = '<div class="p-3"><div class="remark warning mb-3">Interactive timeline chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';
        const fallback = document.getElementById('timeline-fallback-table');
        if (fallback) renderTimelineTable(fallback, ordered, eventColors, closeModal);
        return;
    }

    const isMobile = window.innerWidth < 768;
    const chartHeight = isMobile ? 'min-height: 460px; height: 64vh;' : 'min-height: 500px; height: 62vh;';
    scrollContainer.innerHTML = `
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Tap or click any event bar for details. Drag the scrollbar to zoom.</span>
            <span>${ordered.length} events</span>
        </div>
        <div id="serpentine-chart-container" class="w-100" style="${chartHeight}"></div>
        <div id="serpentine-legend" class="d-flex flex-wrap gap-2 px-3 pt-1 pb-3"></div>
    `;

    const chartDiv = document.getElementById('serpentine-chart-container');
    if (!chartDiv) return;

    am4core.ready(() => {
        if (!document.body.contains(chartDiv)) return;
        disposeTimelineChart();

        if (window.am4themes_dark) am4core.useTheme(window.am4themes_dark);
        if (window.am4themes_animated) am4core.useTheme(window.am4themes_animated);

        const chart = am4core.create(chartDiv, am4plugins_timeline.SerpentineChart);
        activeTimelineChart = chart;

        chart.curveContainer.padding(isMobile ? 36 : 50, isMobile ? 16 : 20, isMobile ? 36 : 50, isMobile ? 16 : 20);
        chart.levelCount = isMobile ? 2 : 4;
        chart.yAxisRadius = am4core.percent(25);
        chart.yAxisInnerRadius = am4core.percent(-25);
        chart.maskBullets = false;
        chart.fontSize = isMobile ? 10 : 11;

        const now = new Date();
        const windowEnd = new Date(now.getTime() + 30 * 86400000);
        const trackMap = new Map();
        const chartData = ordered.map(({ event, isUpcoming }) => {
            const rawStart = parseLocalDate(event.start);
            const rawEnd = parseLocalDate(event.end);
            const start = rawStart < now ? new Date(now) : rawStart;
            let end = rawEnd > windowEnd ? new Date(windowEnd) : rawEnd;
            // Guarantee a visible minimum duration for point/short events
            if (end.getTime() <= start.getTime() + 3600000) {
                end = new Date(Math.min(windowEnd.getTime(), start.getTime() + 3600000 * 6));
            }
            const timer = getTimeRemaining(isUpcoming ? event.start : event.end);
            const color = eventColors[event.eventType] || eventColors['default'];
            const track = event.heading || event.eventType || 'Event';
            if (!trackMap.has(track)) trackMap.set(track, color);
            return {
                track,
                name: event.name,
                start,
                end,
                color,
                statusLabel: isUpcoming ? 'Upcoming' : 'Ongoing',
                timerLabel: isUpcoming ? `Starts in ${timer}` : `Ends in ${timer}`,
                rawEvent: event
            };
        });

        const trackCount = Math.max(1, trackMap.size);
        // Scale levels, radial band, container height, and bar thickness to track count so lanes & labels never overlap
        const levelCount = isMobile ? 2 : (trackCount > 8 ? 3 : 4);
        const bandPercent = Math.min(38, Math.max(24, Math.round(18 + trackCount * 1.4)));
        const perTrackPx = isMobile ? 26 : 22;
        const dynamicHeight = Math.min(isMobile ? 1100 : 1300, Math.max(isMobile ? 480 : 520, levelCount * (trackCount * perTrackPx + 64)));
        const barThicknessPercent = Math.max(35, Math.min(72, Math.round(420 / Math.max(6, trackCount))));
        const bulletRadius = trackCount > 10 ? 2 : 3;

        chartDiv.style.height = `${dynamicHeight}px`;
        chart.levelCount = levelCount;
        chart.yAxisRadius = am4core.percent(bandPercent);
        chart.yAxisInnerRadius = am4core.percent(-bandPercent);
        chart.curveContainer.padding(isMobile ? 36 : 48, isMobile ? 16 : 24, isMobile ? 36 : 48, isMobile ? 16 : 24);
        chart.fontSize = isMobile ? 10 : (trackCount > 8 ? 10 : 11);

        // Empty lane so the "NOW" FlagBullet floats cleanly like the amCharts sample
        chartData.push({ track: '' });
        chart.data = chartData;

        // Render uncapped legend pills for all distinct event categories
        const legendHost = document.getElementById('serpentine-legend');
        if (legendHost) {
            legendHost.innerHTML = Array.from(trackMap.entries()).map(([label, color]) =>
                `<span class="d-inline-flex flex-align-center px-2 py-1 text-small border-radius-4" style="background: rgba(255,255,255,0.06);">
                    <span class="d-inline-block mr-1" style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color}; flex-shrink: 0;"></span>
                    <span>${label}</span>
                </span>`
            ).join('');
        }

        const categoryAxis = chart.yAxes.push(new am4charts.CategoryAxis());
        categoryAxis.dataFields.category = 'track';
        categoryAxis.renderer.grid.template.disabled = true;
        // Hide curved inline labels when crowded; full uncapped #serpentine-legend below stays readable
        categoryAxis.renderer.labels.template.disabled = isMobile || trackCount > 6;
        categoryAxis.renderer.labels.template.paddingRight = isMobile ? 8 : 20;
        categoryAxis.renderer.labels.template.fill = am4core.color('#dbdfe7');
        categoryAxis.renderer.labels.template.fontSize = 10;
        categoryAxis.renderer.minGridDistance = 1;
        categoryAxis.renderer.innerRadius = isMobile ? -36 : -Math.max(48, trackCount * 5);
        categoryAxis.renderer.radius = isMobile ? 36 : Math.max(48, trackCount * 5);
        categoryAxis.cursorTooltipEnabled = false;

        const dateAxis = chart.xAxes.push(new am4charts.DateAxis());
        dateAxis.min = now.getTime();
        dateAxis.max = windowEnd.getTime();
        dateAxis.strictMinMax = true;
        dateAxis.renderer.minGridDistance = isMobile ? 60 : 70;
        dateAxis.baseInterval = { count: 1, timeUnit: 'hour' };
        dateAxis.renderer.tooltipLocation = 0;
        dateAxis.renderer.tooltipLocation2 = 0;
        dateAxis.startLocation = -0.5;
        dateAxis.renderer.line.strokeDasharray = '1,4';
        dateAxis.renderer.line.strokeOpacity = 0.6;
        dateAxis.tooltip.background.fillOpacity = 0.85;
        dateAxis.tooltip.background.cornerRadius = 5;
        dateAxis.tooltip.label.fill = new am4core.InterfaceColorSet().getFor('alternativeBackground');
        dateAxis.tooltip.label.paddingTop = 7;

        const labelTemplate = dateAxis.renderer.labels.template;
        labelTemplate.verticalCenter = 'middle';
        labelTemplate.fill = am4core.color('#dbdfe7');
        labelTemplate.fillOpacity = 0.85;
        labelTemplate.background.fill = am4core.color('#1e1f22');
        labelTemplate.background.fillOpacity = 1;
        labelTemplate.padding(6, 6, 6, 6);
        dateAxis.dateFormats.setKey('day', 'MMM d');
        dateAxis.periodChangeDateFormats.setKey('day', 'MMM d');

        const series = chart.series.push(new am4plugins_timeline.CurveColumnSeries());
        series.columns.template.height = am4core.percent(barThicknessPercent);
        series.columns.template.tooltipText = '[bold]{name}[/]\n{statusLabel} • {timerLabel}\n[opacity:0.85]{track}[/]';

        series.dataFields.openDateX = 'start';
        series.dataFields.dateX = 'end';
        series.dataFields.categoryY = 'track';
        series.columns.template.propertyFields.fill = 'color';
        series.columns.template.propertyFields.stroke = 'color';
        series.columns.template.strokeOpacity = 0;
        series.columns.template.cursorOverStyle = am4core.MouseCursorStyle.pointer;
        series.tooltip.pointerOrientation = 'vertical';
        series.tooltip.label.wrap = true;
        series.tooltip.label.maxWidth = isMobile ? 220 : 300;

        const startBullet = series.bullets.push(new am4charts.CircleBullet());
        startBullet.circle.radius = bulletRadius;
        startBullet.circle.strokeOpacity = 0;
        startBullet.propertyFields.fill = 'color';
        startBullet.locationX = 0;

        const endBullet = series.bullets.push(new am4charts.CircleBullet());
        endBullet.circle.radius = bulletRadius;
        endBullet.circle.strokeOpacity = 0;
        endBullet.propertyFields.fill = 'color';
        endBullet.locationX = 1;

        series.columns.template.events.on('hit', (ev) => {
            const item = ev.target.dataItem && ev.target.dataItem.dataContext;
            if (item && item.rawEvent) {
                closeModal();
                showEventDetailModal(item.rawEvent, item.color);
            }
        });

        // "NOW" FlagBullet on dedicated CurveLineSeries (per amCharts 4 Serpentine sample)
        if (window.am4plugins_bullets && typeof window.am4plugins_bullets.FlagBullet === 'function') {
            const eventSeries = chart.series.push(new am4plugins_timeline.CurveLineSeries());
            eventSeries.dataFields.dateX = 'eventDate';
            eventSeries.dataFields.categoryY = 'track';
            eventSeries.data = [
                { track: '', eventDate: now, letter: 'NOW', description: 'Current Time' }
            ];
            eventSeries.strokeOpacity = 0;

            const flagBullet = eventSeries.bullets.push(new window.am4plugins_bullets.FlagBullet());
            flagBullet.label.propertyFields.text = 'letter';
            flagBullet.label.fill = am4core.color('#1d1d1d');
            flagBullet.label.fontWeight = 'bold';
            flagBullet.label.fontSize = isMobile ? 9 : 10;
            flagBullet.background.fill = am4core.color('#ffc929');
            flagBullet.background.stroke = am4core.color('#ffc929');
            flagBullet.pole.stroke = am4core.color('#ffc929');
            flagBullet.locationX = 0;
            flagBullet.tooltipHTML = '<b>{description}</b>';
        }

        const cursor = new am4plugins_timeline.CurveCursor();
        chart.cursor = cursor;
        cursor.xAxis = dateAxis;
        cursor.yAxis = categoryAxis;
        cursor.lineY.disabled = true;
        cursor.lineX.strokeDasharray = '1,4';
        cursor.lineX.strokeOpacity = 1;

        chart.scrollbarX = new am4core.Scrollbar();
        chart.scrollbarX.align = 'center';
        chart.scrollbarX.width = am4core.percent(85);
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

    const closeModal = () => {
        disposeTimelineChart();
        if (backdrop.open) backdrop.close();
        if (expandBtn) expandBtn.setAttribute('aria-expanded', 'false');
    };

    closeBtn.onclick = closeModal;
    backdrop.onclose = () => disposeTimelineChart();
    backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal();
    };

    const now = new Date();
    const windowEnd = new Date(now.getTime() + 30 * 86400000);
    const ongoing = [];
    const upcoming = [];

    cachedEvents.forEach(event => {
        const start = parseLocalDate(event.start);
        const end = parseLocalDate(event.end);
        // Only show events overlapping [now, now + 30 days]
        if (end < now || start > windowEnd) return;
        if (start <= now && end >= now) {
            ongoing.push(event);
        } else {
            upcoming.push(event);
        }
    });

    ongoing.sort((a, b) => parseLocalDate(a.end) - parseLocalDate(b.end));
    upcoming.sort((a, b) => parseLocalDate(a.start) - parseLocalDate(b.start));

    const ordered = [
        ...ongoing.map(e => ({ event: e, isUpcoming: false })),
        ...upcoming.map(e => ({ event: e, isUpcoming: true }))
    ];

    const chartToggleBtn = document.getElementById('timeline-view-chart');
    const listToggleBtn = document.getElementById('timeline-view-list');

    const syncToggleButtons = () => {
        const isChart = timelineViewMode === 'chart';
        if (chartToggleBtn) {
            chartToggleBtn.classList.toggle('bg-cobalt', isChart);
            chartToggleBtn.classList.toggle('fg-white', isChart);
            chartToggleBtn.classList.toggle('bg-steel', !isChart);
            chartToggleBtn.classList.toggle('fg-dark', !isChart);
        }
        if (listToggleBtn) {
            listToggleBtn.classList.toggle('bg-cobalt', !isChart);
            listToggleBtn.classList.toggle('fg-white', !isChart);
            listToggleBtn.classList.toggle('bg-steel', isChart);
            listToggleBtn.classList.toggle('fg-dark', isChart);
        }
    };

    const renderActiveView = () => {
        disposeTimelineChart();
        syncToggleButtons();
        if (ordered.length === 0) {
            scrollContainer.innerHTML = '<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';
            return;
        }
        if (timelineViewMode === 'chart') {
            renderSerpentineChart(scrollContainer, ordered, eventColors, closeModal);
        } else {
            renderTimelineTable(scrollContainer, ordered, eventColors, closeModal);
        }
    };

    if (chartToggleBtn) {
        const toChart = () => { timelineViewMode = 'chart'; renderActiveView(); };
        chartToggleBtn.onclick = toChart;
        chartToggleBtn.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toChart(); } };
    }
    if (listToggleBtn) {
        const toList = () => { timelineViewMode = 'list'; renderActiveView(); };
        listToggleBtn.onclick = toList;
        listToggleBtn.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toList(); } };
    }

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
