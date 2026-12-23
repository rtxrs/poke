import"./loadHeader-CzB3jqfe.js";document.addEventListener("DOMContentLoaded",async()=>{const r=document.getElementById("loading-overlay"),l=document.getElementById("rankings-grid"),n=document.getElementById("modal-backdrop"),h=document.getElementById("modal-content"),b=window.getLevelFromCpm,i=window.createBackgroundStyle;let g=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{g=!!(e.detail&&e.detail.enabled)});function f(){n&&n.open&&n.close()}function w(e,t){if(!e)return;const s=document.getElementById("main-appbar"),a=s?s.getBoundingClientRect().height:52,p=Math.ceil(a)+12,d=`calc(100vh - ${p+12}px)`;e.style.top=`${p}px`,e.style.bottom="12px",e.style.maxHeight=d,t&&(t.style.maxHeight=d)}function $(e){if(!n||!h)return;w(n,h),h.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=f),n.open||n.showModal()}n&&n.addEventListener("click",e=>{e.target===n&&f()});function k(e){const t=[],s={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},a=(p,d,o)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${p}" style="border-radius: 4px;" title="${d}">${o}</span>`;return e.isShiny&&t.push(a("bg-amber fg-dark","Shiny",s.shiny)),e.isLucky?t.push(a("bg-yellow fg-dark","Lucky",s.lucky)):e.isTraded&&t.push(a("bg-cyan fg-white","Traded",s.traded)),e.isPerfect?t.push(a("bg-red fg-white","Hundo",s.perfect)):e.isZeroIv&&t.push(a("bg-gray fg-white","Nundo",s.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(a("bg-violet fg-white","Shadow",s.shadow)),e.pokemonDisplay?.alignment===2&&t.push(a("bg-lightCyan fg-dark","Purified",s.purified)),e.isLegendary&&t.push(a("bg-orange fg-white","Legendary",s.legendary)),e.isMythical&&t.push(a("bg-pink fg-white","Mythical",s.mythical)),t.join(" ")}function T(e){const t=(s,a)=>{if(!a||!a.value||a.value<=1)return"";const p=a.text?` <span class="fg-gray">(${a.text})</span>`:"";return`<tr><td>${s}${p}</td><td class="text-right text-bold">1 in ${Math.round(a.value).toLocaleString()}</td></tr>`};$(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${g?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${k(e)}</div>
                    </div>
                </div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-4">
                <div class="row mb-4">
                    <div class="cell-6">
                        <div class="text-small fg-gray">Owner</div>
                        <div>${renderPlayerBadge({userId:e.userId,publicId:e.ownerPublicId})}</div>
                    </div>
                    <div class="cell-6">
                        <div class="text-small fg-gray">Rarity Score</div>
                        <div class="text-bold h5 m-0">1 in ${Math.round(e.rarity.score).toLocaleString()}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-2">Rarity Factors</h6>
                <table class="table striped row-border m-0">
                    <tbody>
                        ${t("Perfect IVs",e.rarity.breakdown.iv)}
                        ${t("Shiny",e.rarity.breakdown.shiny)}
                        ${t("Lucky",e.rarity.breakdown.lucky)}
                        ${t("Origin",e.rarity.breakdown.origin)}
                    </tbody>
                </table>
            </div>
        `)}function c(e){const t=e.iv.attack,s=e.iv.defense,a=e.iv.stamina,p=b(e.cpm),d=(o,v)=>{const E=Math.round(v/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${o}</span>
                        <span class="text-bold">${v}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${v===15?"bg-red":"bg-amber"}" style="width: ${E}%;"></div>
                        </div>
                    </div>
                </div>
            `};$(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${g?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${k(e)}</div>
                    </div>
                </div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-4">
                <div class="row mb-4">
                    <div class="cell-4">
                        <div class="text-small fg-gray">Owner</div>
                        <div>${renderPlayerBadge({userId:e.userId,publicId:e.ownerPublicId})}</div>
                    </div>
                    <div class="cell-4">
                        <div class="text-small fg-gray">CP</div>
                        <div class="text-bold h5 m-0">${e.cp}</div>
                    </div>
                    <div class="cell-4">
                        <div class="text-small fg-gray">Level</div>
                        <div class="text-bold h5 m-0">${p}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${d("Attack",t)}
                ${d("Defense",s)}
                ${d("Stamina",a)}
            </div>
        `)}async function x(e){$(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const t=await fetch(`/api/player-detail/${e}`);if(!t.ok)throw new Error("Could not fetch player details.");const s=await t.json();$(`
                <div class="card-header d-flex flex-justify-between flex-align-center" style="flex-shrink: 0;">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({userId:s.userId,publicId:s.publicId})}</div>
                    <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 110px); overflow-y: auto;">
                    <div class="row mb-4">
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Total XP</div>
                                <div class="text-bold">${s.totalXp.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Caught</div>
                                <div class="text-bold">${s.pokemonCaught.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Walked</div>
                                <div class="text-bold">${s.kmWalked.toFixed(1)} km</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">PokéStops</div>
                                <div class="text-bold">${s.pokestopsVisited.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <h6 class="text-bold mb-3">Highlights</h6>
                    <div class="row" id="modal-pokemon-container">
                        ${s.highlights.map(a=>`
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${i(a.typeColors)}">
                                    ${a.sprite&&!g?`<img src="${a.sprite}" alt="${a.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${a.name}</div>
                                    <div class="text-small">CP ${a.cp}</div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `)}catch(t){console.error("Failed to open player modal:",t),$(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${t.message}</div>
                </div>
            `)}}function y(){$(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Rarity Calculation</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-4">
                <p class="mb-3">Rarity is calculated by multiplying the odds of a Pokémon's rarest traits.</p>
                <ul class="mb-3">
                    <li><strong>Lucky Trade Odds:</strong> 1 in 20.</li>
                    <li><strong>Shiny Odds:</strong> ~1 in 20 to ~1 in 500.</li>
                </ul>
                <p class="text-bold mb-2">Perfect IV Odds depend on how it was acquired:</p>
                <ul>
                    <li>1 in 64 (Lucky Trade)</li>
                    <li>1 in 216 (Raid/Egg/Research)</li>
                    <li>1 in 1,331 (Best Friend Trade)</li>
                    <li>1 in 1,728 (Weather Boost)</li>
                    <li>1 in 4,096 (Wild Catch)</li>
                </ul>
            </div>
        `)}function m(e){const t=e?.closest(".ranking-column");if(!t)return;const s=e.querySelectorAll("tr"),a=t.querySelector(".show-more-btn"),p=t.querySelector(".show-less-btn");s.length<=10?(a&&a.classList.add("d-none"),p&&p.classList.add("d-none")):(a&&a.classList.remove("d-none"),p&&p.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),a=await(await fetch("/api/check-auth-status")).json(),p=document.getElementById("main-title");a.loggedIn&&a.userId?(document.title=`Pokemon GO | #${a.userId}`,p&&(p.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:a.userId,publicId:a.publicId})}`)):(document.title="Pokemon GO | Dashboard",p&&(p.textContent="Pokémon GO Player Dashboard"));const d=document.getElementById("recent-players-body");d.innerHTML=t.recentPlayers.map((u,I)=>`
            <tr class="clickable-row c-pointer ${I>=10?"d-none":""}" data-player-id="${u.publicId}">
                <td>${renderPlayerBadge(u)}</td>
                <td>
                    ${u.buddy?`
                        <img src="${u.buddy.sprite}" alt="${u.buddy.name}" title="${u.buddy.name}" class="${g?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${g?`<span class="px-2 py-1 text-small" style="${i(u.buddy.typeColors)}">${u.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${u.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${u.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),m(d);const o=document.getElementById("strongest-pokemon-body"),v=t.strongestPokemon;o.innerHTML=v.map((u,I)=>`
            <tr class="clickable-pokemon-row c-pointer ${I>=10?"d-none":""}" data-index="${I}">
                <td>${I+1}</td>
                <td>
                    <img src="${u.sprite}" alt="${u.name}" title="${u.name}" class="${g?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${g?`<span class="px-2 py-1 text-small" style="${i(u.typeColors)}">${u.name}</span>`:""}
                </td>
                <td><strong>${u.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:u.userId,publicId:u.ownerPublicId})}</td>
            </tr>
        `).join(""),m(o);const E=document.getElementById("rarest-pokemon-body"),B=t.rarestPokemon;E.innerHTML=B.map((u,I)=>`
            <tr class="clickable-rarity-row c-pointer ${I>=10?"d-none":""}" data-index="${I}">
                <td><strong>${I+1}</strong></td>
                <td>
                    <img src="${u.sprite}" alt="${u.name}" title="${u.name}" class="${g?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${g?`<span class="px-2 py-1 text-small" style="${i(u.typeColors)}">${u.name}</span>`:""}
                </td>
                <td>${k(u)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:u.userId,publicId:u.ownerPublicId})}</td>
            </tr>
        `).join(""),m(E),l.addEventListener("click",u=>{const I=u.target.closest(".clickable-row");if(I){const S=I.dataset.playerId;S&&x(S);return}const z=u.target.closest(".clickable-pokemon-row");if(z){const S=v[z.dataset.index];S&&c(S);return}const F=u.target.closest(".clickable-rarity-row");if(F){const S=B[F.dataset.index];S&&T(S)}}),r.classList.add("d-none"),l.classList.remove("d-none");const M=()=>{const u=document.getElementById("events-card"),I=document.getElementById("recent-card");window.innerWidth>=992?(l.style.height="calc(100vh - 96px)",l.style.minHeight="680px",u&&(u.style.flex="7 1 0"),I&&(I.style.flex="3 1 0")):(l.style.height="",l.style.minHeight="",u&&(u.style.flex=""),I&&(I.style.flex=""))};M(),window.addEventListener("resize",M);const C=document.querySelector(".info-btn");C&&C.addEventListener("click",u=>{u.stopPropagation(),y()})}catch(e){console.error("Failed to initialize public dashboard:",e),r.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let j=[],q=!1,V=null,R="chart",W="30d",D=null,H=null;function N(){return window.innerWidth>=768&&window.innerWidth>=window.innerHeight}function P(){if(V){try{V.dispose()}catch{}V=null}}function K(r,l){r&&(r.innerHTML=Array.from(l.entries()).map(([n,h])=>`<span class="d-inline-flex flex-align-center px-2 py-1 text-small border-radius-4" style="background: rgba(255,255,255,0.06);">
            <span class="d-inline-block mr-1" style="width: 8px; height: 8px; border-radius: 50%; background-color: ${h}; flex-shrink: 0;"></span>
            <span>${n}</span>
        </span>`).join(""))}function Y(r,l){const n=new Map;return r.forEach(({event:h})=>{const b=h.heading||h.eventType||"Event",i=l[h.eventType]||l.default;n.has(b)||n.set(b,i)}),n}function Z(r,l,n,h){const b=i=>L(i).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});r.innerHTML=`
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
                ${l.map(({event:i,isUpcoming:g})=>{const f=n[i.eventType]||n.default,w=g?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',$=O(g?i.start:i.end),k=g?`Starts in ${$}`:`Ends in ${$}`;return`
                        <tr class="c-pointer timeline-event-row" data-event-id="${i.eventID}">
                            <td>${w}</td>
                            <td class="text-bold">${i.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${f}; border-radius: 4px;">${i.heading||i.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${b(i.start)} → ${b(i.end)}</td>
                            <td class="text-small text-bold">${k}</td>
                        </tr>
                    `}).join("")}
            </tbody>
        </table>
    `,r.querySelectorAll(".timeline-event-row").forEach(i=>{i.addEventListener("click",()=>{const g=i.getAttribute("data-event-id"),f=j.find(w=>w.eventID===g);f&&(h(),G(f,n[f.eventType]||n.default))})})}function U(r,l,n,h,b){P();const i=window.am4core,g=window.am4charts;if(!i||!g||typeof g.XYChart!="function"){r.innerHTML='<div class="p-3"><div class="remark warning mb-3">Interactive Gantt chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';const c=document.getElementById("timeline-fallback-table");c&&Z(c,l,n,b);return}const w=Math.max(360,l.length*38+96),$=h?"Next 30 days":"All upcoming events";r.innerHTML=`
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Click any bar for event details. Drag the scrollbar or chart to zoom dates.</span>
            <span>${l.length} events • ${$}</span>
        </div>
        <div id="gantt-chart-container" class="w-100" style="height: ${w}px;"></div>
        <div id="timeline-legend" class="d-flex flex-wrap gap-2 px-3 pt-1 pb-3"></div>
    `;const k=document.getElementById("gantt-chart-container");if(!k)return;const T=Y(l,n);K(document.getElementById("timeline-legend"),T),i.ready(()=>{if(!document.body.contains(k))return;P(),window.am4themes_dark&&i.useTheme(window.am4themes_dark),window.am4themes_animated&&i.useTheme(window.am4themes_animated);const c=i.create(k,g.XYChart);V=c,c.padding(10,20,12,8),c.fontSize=11;const x=new Date,y={},m=l.map(({event:o,isUpcoming:v},E)=>{const B=L(o.start),M=L(o.end),C=B<x?new Date(x):B;let u=h&&M>h?new Date(h):M;if(u.getTime()<=C.getTime()+36e5){const _=C.getTime()+216e5;u=new Date(h?Math.min(h.getTime(),_):_)}const I=O(v?o.start:o.end),z=n[o.eventType]||n.default,F=o.heading||o.eventType||"Event",S=`${o.eventID||"ev"}__${E}`;return y[S]=o.name,{rowKey:S,name:o.name,track:F,start:C,end:u,color:z,statusLabel:v?"Upcoming":"Ongoing",timerLabel:v?`Starts in ${I}`:`Ends in ${I}`,rawEvent:o}});c.data=m;const e=c.yAxes.push(new g.CategoryAxis);e.dataFields.category="rowKey",e.renderer.inversed=!0,e.renderer.minGridDistance=1,e.renderer.grid.template.location=0,e.renderer.grid.template.strokeOpacity=.12,e.renderer.labels.template.fill=i.color("#dbdfe7"),e.renderer.labels.template.fontSize=11,e.renderer.labels.template.truncate=!0,e.renderer.labels.template.maxWidth=220,e.renderer.labels.template.adapter.add("textOutput",o=>o&&y[o]?y[o]:o),e.tooltip.disabled=!0;const t=c.xAxes.push(new g.DateAxis);t.min=x.getTime(),h&&(t.max=h.getTime(),t.strictMinMax=!0),t.baseInterval={count:1,timeUnit:"hour"},t.renderer.minGridDistance=65,t.renderer.grid.template.strokeOpacity=.15,t.renderer.labels.template.fill=i.color("#dbdfe7"),t.dateFormats.setKey("day","MMM d"),t.periodChangeDateFormats.setKey("day","MMM d"),t.tooltip.background.fillOpacity=.9;const s=t.axisRanges.create();s.date=x,s.grid.stroke=i.color("#ffc929"),s.grid.strokeWidth=2,s.grid.strokeOpacity=.95,s.grid.strokeDasharray="4,3",s.label.text="NOW",s.label.fill=i.color("#ffc929"),s.label.fontWeight="bold",s.label.fontSize=10,s.label.verticalCenter="bottom",s.label.horizontalCenter="left";const a=c.series.push(new g.ColumnSeries);a.dataFields.categoryY="rowKey",a.dataFields.openDateX="start",a.dataFields.dateX="end",a.columns.template.height=i.percent(62),a.columns.template.propertyFields.fill="color",a.columns.template.propertyFields.stroke="color",a.columns.template.fillOpacity=.9,a.columns.template.strokeOpacity=1,a.columns.template.cornerRadiusTopLeft=4,a.columns.template.cornerRadiusBottomLeft=4,a.columns.template.cornerRadiusTopRight=4,a.columns.template.cornerRadiusBottomRight=4,a.columns.template.cursorOverStyle=i.MouseCursorStyle.pointer,a.columns.template.tooltipText=`[bold]{name}[/]
{statusLabel} • {timerLabel}
[opacity:0.85]{track}[/]`,a.tooltip.label.wrap=!0,a.tooltip.label.maxWidth=300;const p=a.bullets.push(new g.LabelBullet);p.label.text="{timerLabel}",p.label.fill=i.color("#dbdfe7"),p.label.fontSize=10,p.label.horizontalCenter="left",p.label.dx=6,p.label.hideOversized=!1,p.label.truncate=!1,p.locationX=1,a.columns.template.events.on("hit",o=>{const v=o.target.dataItem&&o.target.dataItem.dataContext;v&&v.rawEvent&&(b(),G(v.rawEvent,v.color))});const d=new g.XYCursor;d.behavior="zoomX",d.lineY.disabled=!0,d.xAxis=t,d.yAxis=e,c.cursor=d,c.scrollbarX=new i.Scrollbar,c.scrollbarX.marginBottom=8})}function J(r,l,n,h,b){P();const i=c=>L(c).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),g=Date.now(),f=l.filter(c=>!c.isUpcoming),w=l.filter(c=>c.isUpcoming),$=Y(l,n),k=h?"Next 30 days":"All upcoming events",T=({event:c,isUpcoming:x})=>{const y=n[c.eventType]||n.default,m=c.heading||c.eventType||"Event",e=O(x?c.start:c.end),t=x?`Starts in ${e}`:`Ends in ${e}`,s=x?"bg-blue fg-white":"bg-green fg-dark text-bold";let a="";if(!x){const p=L(c.start).getTime(),d=L(c.end).getTime(),o=d>p?Math.max(2,Math.min(100,Math.round((g-p)/(d-p)*100))):100;a=`
                <div class="progress-component w-100 mt-2" style="height: 6px;">
                    <div class="progress" data-role="progress" data-value="${o}">
                        <div class="bar" style="width: ${o}%; background-color: ${y};"></div>
                    </div>
                </div>
            `}return`
            <div class="vertical-timeline-card card w-100 m-0 mb-2 p-3 c-pointer border-radius-6"
                 role="button" tabindex="0"
                 data-event-id="${c.eventID}"
                 style="border-left: 4px solid ${y};">
                <div class="d-flex flex-justify-between flex-align-start gap-2 mb-1">
                    <div class="text-bold" style="line-height: 1.25;">${c.name}</div>
                    <span class="px-2 py-1 text-small ${s}" style="border-radius: 4px; white-space: nowrap; flex-shrink: 0;">${t}</span>
                </div>
                <div class="d-flex flex-wrap flex-align-center gap-2 text-small fg-gray">
                    <span class="px-2 py-0 text-small fg-white border-radius-4" style="background-color: ${y};">${m}</span>
                    <span>${i(c.start)} → ${i(c.end)}</span>
                </div>
                ${a}
            </div>
        `};r.innerHTML=`
        <div class="p-3">
            <div class="d-flex flex-justify-between flex-align-center text-small fg-gray mb-2">
                <span>Tap any event card for full details</span>
                <span>${l.length} events • ${k}</span>
            </div>
            <div id="timeline-legend" class="d-flex flex-wrap gap-2 mb-3"></div>
            ${f.length>0?`<div class="text-bold text-upper text-small fg-gray mb-2">Ongoing (${f.length})</div>${f.map(T).join("")}`:""}
            ${w.length>0?`<div class="text-bold text-upper text-small fg-gray mt-3 mb-2">Upcoming (${w.length})</div>${w.map(T).join("")}`:""}
        </div>
    `,K(document.getElementById("timeline-legend"),$),r.querySelectorAll(".vertical-timeline-card").forEach(c=>{const x=()=>{const y=c.getAttribute("data-event-id"),m=j.find(e=>e.eventID===y);m&&(b(),G(m,n[m.eventType]||n.default))};c.addEventListener("click",x),c.addEventListener("keydown",y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),x())})})}function L(r){if(!r)return new Date;const l=r.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return l?new Date(parseInt(l[1],10),parseInt(l[2],10)-1,parseInt(l[3],10),parseInt(l[4],10),parseInt(l[5],10),parseInt(l[6],10)):new Date(r)}const A={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function O(r){const l=L(r).getTime()-new Date().getTime();if(l<=0)return"Soon";const n=Math.floor(l/(1e3*60*60*24)),h=Math.floor(l/(1e3*60*60)%24),b=Math.floor(l/1e3/60%60);return n>0?`${n}d ${h}h`:h>0?`${h}h ${b}m`:`${b}m`}async function X(){const r=document.getElementById("events-container");if(!r)return;const l="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const n=await fetch(l);if(!n.ok)throw new Error("Failed to fetch events");j=await n.json();const h=new Date,b=[],i=[];if(j.forEach(m=>{const e=L(m.start),t=L(m.end);h>=e&&h<=t?b.push(m):h<e&&i.push(m)}),i.sort((m,e)=>L(m.start)-L(e.start)),b.sort((m,e)=>L(m.end)-L(e.end)),b.length===0&&i.length===0){r.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let g=b,f=i;const w=5,$=b.length+i.length,k=$>w;!q&&k&&(b.length>=w?(g=b.slice(0,w),f=[]):(g=b,f=i.slice(0,w-b.length)));const T=(m,e)=>{const t=e?"Starts in":"Ends in",s=O(e?m.start:m.end),a=A[m.eventType]||A.default,p=e?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${m.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${a}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${m.name}">${m.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${p}" style="border-radius: 4px; white-space: nowrap;">${t} ${s}</span>
                </div>
            `};let c="";g.length>0&&(c+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',c+=g.map(m=>T(m,!1)).join("")),f.length>0&&(c+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',c+=f.map(m=>T(m,!0)).join("")),k&&(c+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${q?"Show Less":`Show All (${$})`}
                </button>
            `),r.innerHTML=c,r.querySelectorAll(".event-item").forEach(m=>{m.addEventListener("click",()=>{const e=m.getAttribute("data-event-id"),t=j.find(s=>s.eventID===e);t&&G(t,A[t.eventType]||A.default)})});const x=document.getElementById("toggle-events-btn");x&&(x.onclick=()=>{q=!q,X()});const y=document.getElementById("expand-events-btn");y&&(y.onclick=()=>{Q(A)})}catch(n){console.error("Error loading events:",n),r.innerHTML='<div class="remark alert">Error loading events.</div>'}}function Q(r){const l=document.getElementById("timeline-modal-backdrop"),n=document.getElementById("timeline-scroll-container"),h=document.getElementById("timeline-modal-close-btn"),b=document.getElementById("expand-events-btn");if(!l||!n||!h)return;const i=document.getElementById("main-appbar"),g=Math.ceil(i?i.getBoundingClientRect().height:52)+12,f=`calc(100vh - ${g+12}px)`;l.style.top=`${g}px`,l.style.bottom="12px",l.style.maxHeight=f;const w=document.getElementById("timeline-modal-content");w&&(w.style.maxHeight=f);const $=()=>{H&&(clearTimeout(H),H=null),D&&(window.removeEventListener("resize",D),window.removeEventListener("orientationchange",D),D=null)},k=()=>{$(),P(),l.open&&l.close(),b&&b.setAttribute("aria-expanded","false")};h.onclick=k,l.onclose=()=>{$(),P()},l.onclick=d=>{d.target===l&&k()};const T=()=>{const d=new Date,o=W==="30d"?new Date(d.getTime()+30*864e5):null,v=[],E=[];return j.forEach(B=>{const M=L(B.start),C=L(B.end);C<d||o&&M>o||(M<=d&&C>=d?v.push(B):E.push(B))}),v.sort((B,M)=>L(B.end)-L(M.end)),E.sort((B,M)=>L(B.start)-L(M.start)),{ordered:[...v.map(B=>({event:B,isUpcoming:!1})),...E.map(B=>({event:B,isUpcoming:!0}))],windowEnd:o}},c=document.getElementById("timeline-range-30d"),x=document.getElementById("timeline-range-all"),y=document.getElementById("timeline-view-chart"),m=document.getElementById("timeline-view-list"),e=(d,o)=>{d&&(d.classList.toggle("bg-cobalt",o),d.classList.toggle("fg-white",o),d.classList.toggle("bg-steel",!o),d.classList.toggle("fg-dark",!o))},t=()=>{const d=R==="chart",o=W==="30d";e(y,d),e(m,!d),e(c,o),e(x,!o)},s=()=>{P(),t();const{ordered:d,windowEnd:o}=T();if(d.length===0){n.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events in this range.</div></div>';return}R==="chart"?N()?U(n,d,r,o,k):J(n,d,r,o,k):Z(n,d,r,k)},a=(d,o)=>{d&&(d.onclick=o,d.onkeydown=v=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),o())})};a(y,()=>{R="chart",s()}),a(m,()=>{R="list",s()}),a(c,()=>{W="30d",s()}),a(x,()=>{W="all",s()}),$();let p=N();D=()=>{!l.open||R!=="chart"||(H&&clearTimeout(H),H=setTimeout(()=>{const d=N();d!==p&&(p=d,s())},200))},window.addEventListener("resize",D),window.addEventListener("orientationchange",D),l.showModal(),b&&b.setAttribute("aria-expanded","true"),s()}function G(r,l){const n=document.getElementById("modal-backdrop"),h=document.getElementById("modal-content");if(!n||!h)return;const b=document.getElementById("main-appbar"),i=Math.ceil(b?b.getBoundingClientRect().height:52)+12,g=`calc(100vh - ${i+12}px)`;n.style.top=`${i}px`,n.style.bottom="12px",n.style.maxHeight=g,h.style.maxHeight=g;const f=localStorage.getItem("liteMode")==="enabled",w=new Date,$=L(r.start);L(r.end);const k=w<$?r.start:r.end,c=`${w<$?"Starts in:":"Ends in:"} ${O(k)}`,x=(t,s=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${t.image&&!f?`<img src="${t.image}" alt="${t.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${t.name}</div>
                ${s||t.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let y="";const m=r.extraData||{};if(r.eventType==="pokemon-spotlight-hour"&&m.spotlight){const t=m.spotlight;y=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${t.image&&!f?`<img src="${t.image}" alt="${t.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
                            <div class="text-bold mt-2">${t.name} ${t.canBeShiny?"✨":""}</div>
                        </div>
                    </div>
                </div>
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                        <div class="card-content d-block p-3">
                            <div class="remark info m-0">🎁 ${t.bonus||"No Extra Bonus"}</div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if((r.eventType==="raid-battles"||r.eventType==="raid-hour"||r.eventType==="raid-day")&&m.raidbattles){const t=m.raidbattles,s=t.bosses||[],a=t.shinies||[];y=`
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(p=>x(p)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(p=>x(p,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(r.eventType==="community-day"&&m.communityday){const t=m.communityday,s=t.spawns||[],a=t.bonuses||[],p=t.shinies||[],d=t.bonusDisclaimers||[],o=t.specialresearch||[];y=`
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(v=>x(v)).join("")}</div></div>
                </div>`:""}
            ${p.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${p.map(v=>x(v,!0)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${a.map(v=>`<li class="mb-1">${v.text}</li>`).join("")}
                        </ul>
                        ${d.length>0?`<div class="text-small fg-gray mt-2">${d.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${o.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${o.map(v=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${v.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${v.tasks.map(E=>`
                                            <tr>
                                                <td>${E.text}</td>
                                                <td class="text-right text-small text-bold">${E.reward.text}</td>
                                            </tr>
                                        `).join("")}
                                    </tbody>
                                </table>
                            </div>
                        `).join("")}
                    </div>
                </div>`:""}
        `}else{const t=m.generic?.hasSpawns,s=m.generic?.hasFieldResearchTasks;y=`
            <div class="card w-100 mb-3">
                <div class="card-content d-block p-4 text-center">
                    <p class="mb-3">Standard Event details and timers are active.</p>
                    <div class="d-flex flex-justify-center flex-wrap gap-2">
                        <span class="px-3 py-1 text-small ${t?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${t?"✅ Wild Spawns Active":"❌ No Special Spawns"}
                        </span>
                        <span class="px-3 py-1 text-small ${s?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${s?"✅ Field Research Available":"❌ No Special Research Tasks"}
                        </span>
                    </div>
                </div>
            </div>
        `}h.innerHTML=`
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${l}; flex-shrink: 0;">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${l}; border-radius: 4px;">${r.heading}</span>
                <div class="text-bold h5 m-0">${r.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 140px); overflow-y: auto;">
            <div class="remark info mb-4">📅 ${c}</div>
            ${y}
            <div class="text-right mt-4">
                <a href="${r.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const e=document.getElementById("modal-close-btn");e&&(e.onclick=t=>{t.preventDefault(),n.close()}),n.onclick=t=>{t.target===n&&n.close()},n.showModal()}document.addEventListener("DOMContentLoaded",X);setInterval(X,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const r=document.getElementById("rankings-grid");r&&r.addEventListener("click",l=>{const n=l.target,h=n.closest(".ranking-column");if(!h)return;const b=h.querySelectorAll("tbody tr"),i=h.querySelector(".show-more-btn"),g=h.querySelector(".show-less-btn");n.closest(".show-more-btn")&&(b.forEach(f=>f.classList.remove("d-none")),i&&i.classList.add("d-none"),g&&g.classList.remove("d-none")),n.closest(".show-less-btn")&&(b.forEach((f,w)=>{w>=10&&f.classList.add("d-none")}),i&&i.classList.remove("d-none"),g&&g.classList.add("d-none"))})});
