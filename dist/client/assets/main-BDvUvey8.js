import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const c=document.getElementById("loading-overlay"),o=document.getElementById("rankings-grid"),i=document.getElementById("modal-backdrop"),f=document.getElementById("modal-content"),l={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let n=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{n=!!(e.detail&&e.detail.enabled)});function b(){i&&i.open&&i.close()}function g(e,a){if(!e)return;const t=document.getElementById("main-appbar"),s=t?t.getBoundingClientRect().height:52,h=Math.ceil(s)+12,x=`calc(100vh - ${h+12}px)`;e.style.top=`${h}px`,e.style.bottom="12px",e.style.maxHeight=x,a&&(a.style.maxHeight=x)}function y(e){if(!i||!f)return;g(i,f),f.innerHTML=e;const a=document.getElementById("modal-close-btn");a&&(a.onclick=b),i.open||i.showModal()}i&&i.addEventListener("click",e=>{e.target===i&&b()});function k(e){let a=null,t=1/0;for(const s in l){const h=Math.abs(l[s]-e);h<t&&(t=h,a=s)}return a}function p(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function E(e){const a=[],t={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},s=(h,x,u)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${h}" style="border-radius: 4px;" title="${x}">${u}</span>`;return e.isShiny&&a.push(s("bg-amber fg-dark","Shiny",t.shiny)),e.isLucky?a.push(s("bg-yellow fg-dark","Lucky",t.lucky)):e.isTraded&&a.push(s("bg-cyan fg-white","Traded",t.traded)),e.isPerfect?a.push(s("bg-red fg-white","Hundo",t.perfect)):e.isZeroIv&&a.push(s("bg-gray fg-white","Nundo",t.zeroIv)),e.pokemonDisplay?.alignment===1&&a.push(s("bg-violet fg-white","Shadow",t.shadow)),e.pokemonDisplay?.alignment===2&&a.push(s("bg-lightCyan fg-dark","Purified",t.purified)),e.isLegendary&&a.push(s("bg-orange fg-white","Legendary",t.legendary)),e.isMythical&&a.push(s("bg-pink fg-white","Mythical",t.mythical)),a.join(" ")}function $(e){const a=(t,s)=>{if(!s||!s.value||s.value<=1)return"";const h=s.text?` <span class="fg-gray">(${s.text})</span>`:"";return`<tr><td>${t}${h}</td><td class="text-right text-bold">1 in ${Math.round(s.value).toLocaleString()}</td></tr>`};y(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${n?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${E(e)}</div>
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
                        ${a("Perfect IVs",e.rarity.breakdown.iv)}
                        ${a("Shiny",e.rarity.breakdown.shiny)}
                        ${a("Lucky",e.rarity.breakdown.lucky)}
                        ${a("Origin",e.rarity.breakdown.origin)}
                    </tbody>
                </table>
            </div>
        `)}function B(e){const a=e.iv.attack,t=e.iv.defense,s=e.iv.stamina,h=k(e.cpm),x=(u,v)=>{const C=Math.round(v/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${u}</span>
                        <span class="text-bold">${v}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${v===15?"bg-red":"bg-amber"}" style="width: ${C}%;"></div>
                        </div>
                    </div>
                </div>
            `};y(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${n?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${E(e)}</div>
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
                        <div class="text-bold h5 m-0">${h}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${x("Attack",a)}
                ${x("Defense",t)}
                ${x("Stamina",s)}
            </div>
        `)}async function I(e){y(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const a=await fetch(`/api/player-detail/${e}`);if(!a.ok)throw new Error("Could not fetch player details.");const t=await a.json();y(`
                <div class="card-header d-flex flex-justify-between flex-align-center" style="flex-shrink: 0;">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({userId:t.userId,publicId:t.publicId})}</div>
                    <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 110px); overflow-y: auto;">
                    <div class="row mb-4">
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Total XP</div>
                                <div class="text-bold">${t.totalXp.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Caught</div>
                                <div class="text-bold">${t.pokemonCaught.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Walked</div>
                                <div class="text-bold">${t.kmWalked.toFixed(1)} km</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">PokéStops</div>
                                <div class="text-bold">${t.pokestopsVisited.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <h6 class="text-bold mb-3">Highlights</h6>
                    <div class="row" id="modal-pokemon-container">
                        ${t.highlights.map(s=>`
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${p(s.typeColors)}">
                                    ${s.sprite&&!n?`<img src="${s.sprite}" alt="${s.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${s.name}</div>
                                    <div class="text-small">CP ${s.cp}</div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `)}catch(a){console.error("Failed to open player modal:",a),y(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${a.message}</div>
                </div>
            `)}}function d(){y(`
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
        `)}function m(e){const a=e?.closest(".ranking-column");if(!a)return;const t=e.querySelectorAll("tr"),s=a.querySelector(".show-more-btn"),h=a.querySelector(".show-less-btn");t.length<=10?(s&&s.classList.add("d-none"),h&&h.classList.add("d-none")):(s&&s.classList.remove("d-none"),h&&h.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const a=await e.json(),s=await(await fetch("/api/check-auth-status")).json(),h=document.getElementById("main-title");s.loggedIn&&s.userId?(document.title=`Pokemon GO | #${s.userId}`,h&&(h.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:s.userId,publicId:s.publicId})}`)):(document.title="Pokemon GO | Dashboard",h&&(h.textContent="Pokémon GO Player Dashboard"));const x=document.getElementById("recent-players-body");x.innerHTML=a.recentPlayers.map((r,w)=>`
            <tr class="clickable-row c-pointer ${w>=10?"d-none":""}" data-player-id="${r.publicId}">
                <td>${renderPlayerBadge(r)}</td>
                <td>
                    ${r.buddy?`
                        <img src="${r.buddy.sprite}" alt="${r.buddy.name}" title="${r.buddy.name}" class="${n?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${n?`<span class="px-2 py-1 text-small" style="${p(r.buddy.typeColors)}">${r.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${r.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${r.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),m(x);const u=document.getElementById("strongest-pokemon-body"),v=a.strongestPokemon;u.innerHTML=v.map((r,w)=>`
            <tr class="clickable-pokemon-row c-pointer ${w>=10?"d-none":""}" data-index="${w}">
                <td>${w+1}</td>
                <td>
                    <img src="${r.sprite}" alt="${r.name}" title="${r.name}" class="${n?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${n?`<span class="px-2 py-1 text-small" style="${p(r.typeColors)}">${r.name}</span>`:""}
                </td>
                <td><strong>${r.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:r.userId,publicId:r.ownerPublicId})}</td>
            </tr>
        `).join(""),m(u);const C=document.getElementById("rarest-pokemon-body"),T=a.rarestPokemon;C.innerHTML=T.map((r,w)=>`
            <tr class="clickable-rarity-row c-pointer ${w>=10?"d-none":""}" data-index="${w}">
                <td><strong>${w+1}</strong></td>
                <td>
                    <img src="${r.sprite}" alt="${r.name}" title="${r.name}" class="${n?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${n?`<span class="px-2 py-1 text-small" style="${p(r.typeColors)}">${r.name}</span>`:""}
                </td>
                <td>${E(r)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:r.userId,publicId:r.ownerPublicId})}</td>
            </tr>
        `).join(""),m(C),o.addEventListener("click",r=>{const w=r.target.closest(".clickable-row");if(w){const M=w.dataset.playerId;M&&I(M);return}const H=r.target.closest(".clickable-pokemon-row");if(H){const M=v[H.dataset.index];M&&B(M);return}const X=r.target.closest(".clickable-rarity-row");if(X){const M=T[X.dataset.index];M&&$(M)}}),c.classList.add("d-none"),o.classList.remove("d-none");const S=()=>{const r=document.getElementById("events-card"),w=document.getElementById("recent-card");window.innerWidth>=992?(o.style.height="calc(100vh - 96px)",o.style.minHeight="680px",r&&(r.style.flex="7 1 0"),w&&(w.style.flex="3 1 0")):(o.style.height="",o.style.minHeight="",r&&(r.style.flex=""),w&&(w.style.flex=""))};S(),window.addEventListener("resize",S);const D=document.querySelector(".info-btn");D&&D.addEventListener("click",r=>{r.stopPropagation(),d()})}catch(e){console.error("Failed to initialize public dashboard:",e),c.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let P=[],A=!1,F=null,R="chart";function O(){if(F){try{F.dispose()}catch{}F=null}}function W(c,o,i,f){const l=n=>L(n).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});c.innerHTML=`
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
                ${o.map(({event:n,isUpcoming:b})=>{const g=i[n.eventType]||i.default,y=b?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',k=z(b?n.start:n.end),p=b?`Starts in ${k}`:`Ends in ${k}`;return`
                        <tr class="c-pointer timeline-event-row" data-event-id="${n.eventID}">
                            <td>${y}</td>
                            <td class="text-bold">${n.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${g}; border-radius: 4px;">${n.heading||n.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${l(n.start)} → ${l(n.end)}</td>
                            <td class="text-small text-bold">${p}</td>
                        </tr>
                    `}).join("")}
            </tbody>
        </table>
    `,c.querySelectorAll(".timeline-event-row").forEach(n=>{n.addEventListener("click",()=>{const b=n.getAttribute("data-event-id"),g=P.find(y=>y.eventID===b);g&&(f(),V(g,i[g.eventType]||i.default))})})}function _(c,o,i,f){O();const l=window.am4core,n=window.am4charts,b=window.am4plugins_timeline;if(!l||!n||!b||typeof b.SerpentineChart!="function"){c.innerHTML='<div class="p-3"><div class="remark warning mb-3">Interactive timeline chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';const p=document.getElementById("timeline-fallback-table");p&&W(p,o,i,f);return}const g=window.innerWidth<768,y=g?"min-height: 460px; height: 64vh;":"min-height: 500px; height: 62vh;";c.innerHTML=`
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Tap or click any event bar for details. Drag the scrollbar to zoom.</span>
            <span>${o.length} events</span>
        </div>
        <div id="serpentine-chart-container" class="w-100" style="${y}"></div>
        <div id="serpentine-legend" class="d-flex flex-wrap gap-2 px-3 pt-1 pb-3"></div>
    `;const k=document.getElementById("serpentine-chart-container");k&&l.ready(()=>{if(!document.body.contains(k))return;O(),window.am4themes_dark&&l.useTheme(window.am4themes_dark),window.am4themes_animated&&l.useTheme(window.am4themes_animated);const p=l.create(k,b.SerpentineChart);F=p,p.curveContainer.padding(g?36:50,g?16:20,g?36:50,g?16:20),p.levelCount=g?2:4,p.yAxisRadius=l.percent(25),p.yAxisInnerRadius=l.percent(-25),p.maskBullets=!1,p.fontSize=g?10:11;const E=new Date,$=new Date(E.getTime()+30*864e5),B=new Map,I=o.map(({event:u,isUpcoming:v})=>{const C=L(u.start),T=L(u.end),S=C<E?new Date(E):C;let D=T>$?new Date($):T;D.getTime()<=S.getTime()+36e5&&(D=new Date(Math.min($.getTime(),S.getTime()+36e5*6)));const r=z(v?u.start:u.end),w=i[u.eventType]||i.default,H=u.heading||u.eventType||"Event";return B.has(H)||B.set(H,w),{track:H,name:u.name,start:S,end:D,color:w,statusLabel:v?"Upcoming":"Ongoing",timerLabel:v?`Starts in ${r}`:`Ends in ${r}`,rawEvent:u}});I.push({track:""}),p.data=I;const d=document.getElementById("serpentine-legend");d&&(d.innerHTML=Array.from(B.entries()).map(([u,v])=>`<span class="d-inline-flex flex-align-center px-2 py-1 text-small border-radius-4" style="background: rgba(255,255,255,0.06);">
                    <span class="d-inline-block mr-1" style="width: 8px; height: 8px; border-radius: 50%; background-color: ${v}; flex-shrink: 0;"></span>
                    <span>${u}</span>
                </span>`).join(""));const m=p.yAxes.push(new n.CategoryAxis);m.dataFields.category="track",m.renderer.grid.template.disabled=!0,m.renderer.labels.template.disabled=g,m.renderer.labels.template.paddingRight=g?8:25,m.renderer.labels.template.fill=l.color("#dbdfe7"),m.renderer.minGridDistance=1,m.renderer.innerRadius=g?-36:-60,m.renderer.radius=g?36:60,m.cursorTooltipEnabled=!1;const e=p.xAxes.push(new n.DateAxis);e.min=E.getTime(),e.max=$.getTime(),e.strictMinMax=!0,e.renderer.minGridDistance=g?60:70,e.baseInterval={count:1,timeUnit:"hour"},e.renderer.tooltipLocation=0,e.renderer.tooltipLocation2=0,e.startLocation=-.5,e.renderer.line.strokeDasharray="1,4",e.renderer.line.strokeOpacity=.6,e.tooltip.background.fillOpacity=.85,e.tooltip.background.cornerRadius=5,e.tooltip.label.fill=new l.InterfaceColorSet().getFor("alternativeBackground"),e.tooltip.label.paddingTop=7;const a=e.renderer.labels.template;a.verticalCenter="middle",a.fill=l.color("#dbdfe7"),a.fillOpacity=.85,a.background.fill=l.color("#1e1f22"),a.background.fillOpacity=1,a.padding(6,6,6,6),e.dateFormats.setKey("day","MMM d"),e.periodChangeDateFormats.setKey("day","MMM d");const t=p.series.push(new b.CurveColumnSeries);t.columns.template.height=l.percent(g?28:20),t.columns.template.tooltipText=`[bold]{name}[/]
{statusLabel} • {timerLabel}
[opacity:0.85]{track}[/]`,t.dataFields.openDateX="start",t.dataFields.dateX="end",t.dataFields.categoryY="track",t.columns.template.propertyFields.fill="color",t.columns.template.propertyFields.stroke="color",t.columns.template.strokeOpacity=0,t.columns.template.cursorOverStyle=l.MouseCursorStyle.pointer,t.tooltip.pointerOrientation="vertical",t.tooltip.label.wrap=!0,t.tooltip.label.maxWidth=g?220:300;const s=t.bullets.push(new n.CircleBullet);s.circle.radius=3,s.circle.strokeOpacity=0,s.propertyFields.fill="color",s.locationX=0;const h=t.bullets.push(new n.CircleBullet);if(h.circle.radius=3,h.circle.strokeOpacity=0,h.propertyFields.fill="color",h.locationX=1,t.columns.template.events.on("hit",u=>{const v=u.target.dataItem&&u.target.dataItem.dataContext;v&&v.rawEvent&&(f(),V(v.rawEvent,v.color))}),window.am4plugins_bullets&&typeof window.am4plugins_bullets.FlagBullet=="function"){const u=p.series.push(new b.CurveLineSeries);u.dataFields.dateX="eventDate",u.dataFields.categoryY="track",u.data=[{track:"",eventDate:E,letter:"NOW",description:"Current Time"}],u.strokeOpacity=0;const v=u.bullets.push(new window.am4plugins_bullets.FlagBullet);v.label.propertyFields.text="letter",v.label.fill=l.color("#1d1d1d"),v.label.fontWeight="bold",v.label.fontSize=g?9:10,v.background.fill=l.color("#ffc929"),v.background.stroke=l.color("#ffc929"),v.pole.stroke=l.color("#ffc929"),v.locationX=0,v.tooltipHTML="<b>{description}</b>"}const x=new b.CurveCursor;p.cursor=x,x.xAxis=e,x.yAxis=m,x.lineY.disabled=!0,x.lineX.strokeDasharray="1,4",x.lineX.strokeOpacity=1,p.scrollbarX=new l.Scrollbar,p.scrollbarX.align="center",p.scrollbarX.width=l.percent(85)})}function L(c){if(!c)return new Date;const o=c.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return o?new Date(parseInt(o[1],10),parseInt(o[2],10)-1,parseInt(o[3],10),parseInt(o[4],10),parseInt(o[5],10),parseInt(o[6],10)):new Date(c)}const j={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function z(c){const o=L(c).getTime()-new Date().getTime();if(o<=0)return"Soon";const i=Math.floor(o/(1e3*60*60*24)),f=Math.floor(o/(1e3*60*60)%24),l=Math.floor(o/1e3/60%60);return i>0?`${i}d ${f}h`:f>0?`${f}h ${l}m`:`${l}m`}async function q(){const c=document.getElementById("events-container");if(!c)return;const o="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const i=await fetch(o);if(!i.ok)throw new Error("Failed to fetch events");P=await i.json();const f=new Date,l=[],n=[];if(P.forEach(d=>{const m=L(d.start),e=L(d.end);f>=m&&f<=e?l.push(d):f<m&&n.push(d)}),n.sort((d,m)=>L(d.start)-L(m.start)),l.sort((d,m)=>L(d.end)-L(m.end)),l.length===0&&n.length===0){c.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let b=l,g=n;const y=5,k=l.length+n.length,p=k>y;!A&&p&&(l.length>=y?(b=l.slice(0,y),g=[]):(b=l,g=n.slice(0,y-l.length)));const E=(d,m)=>{const e=m?"Starts in":"Ends in",a=z(m?d.start:d.end),t=j[d.eventType]||j.default,s=m?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${d.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${t}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${d.name}">${d.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${s}" style="border-radius: 4px; white-space: nowrap;">${e} ${a}</span>
                </div>
            `};let $="";b.length>0&&($+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',$+=b.map(d=>E(d,!1)).join("")),g.length>0&&($+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',$+=g.map(d=>E(d,!0)).join("")),p&&($+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${A?"Show Less":`Show All (${k})`}
                </button>
            `),c.innerHTML=$,c.querySelectorAll(".event-item").forEach(d=>{d.addEventListener("click",()=>{const m=d.getAttribute("data-event-id"),e=P.find(a=>a.eventID===m);e&&V(e,j[e.eventType]||j.default)})});const B=document.getElementById("toggle-events-btn");B&&(B.onclick=()=>{A=!A,q()});const I=document.getElementById("expand-events-btn");I&&(I.onclick=()=>{G(j)})}catch(i){console.error("Error loading events:",i),c.innerHTML='<div class="remark alert">Error loading events.</div>'}}function G(c){const o=document.getElementById("timeline-modal-backdrop"),i=document.getElementById("timeline-scroll-container"),f=document.getElementById("timeline-modal-close-btn"),l=document.getElementById("expand-events-btn");if(!o||!i||!f)return;const n=document.getElementById("main-appbar"),b=Math.ceil(n?n.getBoundingClientRect().height:52)+12,g=`calc(100vh - ${b+12}px)`;o.style.top=`${b}px`,o.style.bottom="12px",o.style.maxHeight=g;const y=document.getElementById("timeline-modal-content");y&&(y.style.maxHeight=g);const k=()=>{O(),o.open&&o.close(),l&&l.setAttribute("aria-expanded","false")};f.onclick=k,o.onclose=()=>O(),o.onclick=t=>{t.target===o&&k()};const p=new Date,E=new Date(p.getTime()+30*864e5),$=[],B=[];P.forEach(t=>{const s=L(t.start),h=L(t.end);h<p||s>E||(s<=p&&h>=p?$.push(t):B.push(t))}),$.sort((t,s)=>L(t.end)-L(s.end)),B.sort((t,s)=>L(t.start)-L(s.start));const I=[...$.map(t=>({event:t,isUpcoming:!1})),...B.map(t=>({event:t,isUpcoming:!0}))],d=document.getElementById("timeline-view-chart"),m=document.getElementById("timeline-view-list"),e=()=>{const t=R==="chart";d&&(d.classList.toggle("bg-cobalt",t),d.classList.toggle("fg-white",t),d.classList.toggle("bg-steel",!t),d.classList.toggle("fg-dark",!t)),m&&(m.classList.toggle("bg-cobalt",!t),m.classList.toggle("fg-white",!t),m.classList.toggle("bg-steel",t),m.classList.toggle("fg-dark",t))},a=()=>{if(O(),e(),I.length===0){i.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';return}R==="chart"?_(i,I,c,k):W(i,I,c,k)};if(d){const t=()=>{R="chart",a()};d.onclick=t,d.onkeydown=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),t())}}if(m){const t=()=>{R="list",a()};m.onclick=t,m.onkeydown=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),t())}}o.showModal(),l&&l.setAttribute("aria-expanded","true"),a()}function V(c,o){const i=document.getElementById("modal-backdrop"),f=document.getElementById("modal-content");if(!i||!f)return;const l=document.getElementById("main-appbar"),n=Math.ceil(l?l.getBoundingClientRect().height:52)+12,b=`calc(100vh - ${n+12}px)`;i.style.top=`${n}px`,i.style.bottom="12px",i.style.maxHeight=b,f.style.maxHeight=b;const g=localStorage.getItem("liteMode")==="enabled",y=new Date,k=L(c.start);L(c.end);const p=y<k?c.start:c.end,$=`${y<k?"Starts in:":"Ends in:"} ${z(p)}`,B=(e,a=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${e.image&&!g?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${e.name}</div>
                ${a||e.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let I="";const d=c.extraData||{};if(c.eventType==="pokemon-spotlight-hour"&&d.spotlight){const e=d.spotlight;I=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${e.image&&!g?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
                            <div class="text-bold mt-2">${e.name} ${e.canBeShiny?"✨":""}</div>
                        </div>
                    </div>
                </div>
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                        <div class="card-content d-block p-3">
                            <div class="remark info m-0">🎁 ${e.bonus||"No Extra Bonus"}</div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if((c.eventType==="raid-battles"||c.eventType==="raid-hour"||c.eventType==="raid-day")&&d.raidbattles){const e=d.raidbattles,a=e.bosses||[],t=e.shinies||[];I=`
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(s=>B(s)).join("")}</div></div>
                </div>`:""}
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(s=>B(s,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(c.eventType==="community-day"&&d.communityday){const e=d.communityday,a=e.spawns||[],t=e.bonuses||[],s=e.shinies||[],h=e.bonusDisclaimers||[],x=e.specialresearch||[];I=`
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(u=>B(u)).join("")}</div></div>
                </div>`:""}
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(u=>B(u,!0)).join("")}</div></div>
                </div>`:""}
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${t.map(u=>`<li class="mb-1">${u.text}</li>`).join("")}
                        </ul>
                        ${h.length>0?`<div class="text-small fg-gray mt-2">${h.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${x.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${x.map(u=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${u.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${u.tasks.map(v=>`
                                            <tr>
                                                <td>${v.text}</td>
                                                <td class="text-right text-small text-bold">${v.reward.text}</td>
                                            </tr>
                                        `).join("")}
                                    </tbody>
                                </table>
                            </div>
                        `).join("")}
                    </div>
                </div>`:""}
        `}else{const e=d.generic?.hasSpawns,a=d.generic?.hasFieldResearchTasks;I=`
            <div class="card w-100 mb-3">
                <div class="card-content d-block p-4 text-center">
                    <p class="mb-3">Standard Event details and timers are active.</p>
                    <div class="d-flex flex-justify-center flex-wrap gap-2">
                        <span class="px-3 py-1 text-small ${e?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${e?"✅ Wild Spawns Active":"❌ No Special Spawns"}
                        </span>
                        <span class="px-3 py-1 text-small ${a?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${a?"✅ Field Research Available":"❌ No Special Research Tasks"}
                        </span>
                    </div>
                </div>
            </div>
        `}f.innerHTML=`
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${o}; flex-shrink: 0;">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${o}; border-radius: 4px;">${c.heading}</span>
                <div class="text-bold h5 m-0">${c.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 140px); overflow-y: auto;">
            <div class="remark info mb-4">📅 ${$}</div>
            ${I}
            <div class="text-right mt-4">
                <a href="${c.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const m=document.getElementById("modal-close-btn");m&&(m.onclick=e=>{e.preventDefault(),i.close()}),i.onclick=e=>{e.target===i&&i.close()},i.showModal()}document.addEventListener("DOMContentLoaded",q);setInterval(q,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const c=document.getElementById("rankings-grid");c&&c.addEventListener("click",o=>{const i=o.target,f=i.closest(".ranking-column");if(!f)return;const l=f.querySelectorAll("tbody tr"),n=f.querySelector(".show-more-btn"),b=f.querySelector(".show-less-btn");i.closest(".show-more-btn")&&(l.forEach(g=>g.classList.remove("d-none")),n&&n.classList.add("d-none"),b&&b.classList.remove("d-none")),i.closest(".show-less-btn")&&(l.forEach((g,y)=>{y>=10&&g.classList.add("d-none")}),n&&n.classList.remove("d-none"),b&&b.classList.add("d-none"))})});
