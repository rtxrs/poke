import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const g=document.getElementById("loading-overlay"),c=document.getElementById("rankings-grid"),d=document.getElementById("modal-backdrop"),v=document.getElementById("modal-content"),l={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let i=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{i=!!(e.detail&&e.detail.enabled)});function u(){d&&d.open&&d.close()}function o(e,s){if(!e)return;const t=document.getElementById("main-appbar"),a=t?t.getBoundingClientRect().height:52,b=Math.ceil(a)+12,E=`calc(100vh - ${b+12}px)`;e.style.top=`${b}px`,e.style.bottom="12px",e.style.maxHeight=E,s&&(s.style.maxHeight=E)}function x(e){if(!d||!v)return;o(d,v),v.innerHTML=e;const s=document.getElementById("modal-close-btn");s&&(s.onclick=u),d.open||d.showModal()}d&&d.addEventListener("click",e=>{e.target===d&&u()});function k(e){let s=null,t=1/0;for(const a in l){const b=Math.abs(l[a]-e);b<t&&(t=b,s=a)}return s}function m(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function C(e){const s=[],t={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},a=(b,E,y)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${b}" style="border-radius: 4px;" title="${E}">${y}</span>`;return e.isShiny&&s.push(a("bg-amber fg-dark","Shiny",t.shiny)),e.isLucky?s.push(a("bg-yellow fg-dark","Lucky",t.lucky)):e.isTraded&&s.push(a("bg-cyan fg-white","Traded",t.traded)),e.isPerfect?s.push(a("bg-red fg-white","Hundo",t.perfect)):e.isZeroIv&&s.push(a("bg-gray fg-white","Nundo",t.zeroIv)),e.pokemonDisplay?.alignment===1&&s.push(a("bg-violet fg-white","Shadow",t.shadow)),e.pokemonDisplay?.alignment===2&&s.push(a("bg-lightCyan fg-dark","Purified",t.purified)),e.isLegendary&&s.push(a("bg-orange fg-white","Legendary",t.legendary)),e.isMythical&&s.push(a("bg-pink fg-white","Mythical",t.mythical)),s.join(" ")}function $(e){const s=(t,a)=>{if(!a||!a.value||a.value<=1)return"";const b=a.text?` <span class="fg-gray">(${a.text})</span>`:"";return`<tr><td>${t}${b}</td><td class="text-right text-bold">1 in ${Math.round(a.value).toLocaleString()}</td></tr>`};x(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${i?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${C(e)}</div>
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
                        ${s("Perfect IVs",e.rarity.breakdown.iv)}
                        ${s("Shiny",e.rarity.breakdown.shiny)}
                        ${s("Lucky",e.rarity.breakdown.lucky)}
                        ${s("Origin",e.rarity.breakdown.origin)}
                    </tbody>
                </table>
            </div>
        `)}function I(e){const s=e.iv.attack,t=e.iv.defense,a=e.iv.stamina,b=k(e.cpm),E=(y,f)=>{const T=Math.round(f/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${y}</span>
                        <span class="text-bold">${f}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${f===15?"bg-red":"bg-amber"}" style="width: ${T}%;"></div>
                        </div>
                    </div>
                </div>
            `};x(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${i?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${C(e)}</div>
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
                        <div class="text-bold h5 m-0">${b}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${E("Attack",s)}
                ${E("Defense",t)}
                ${E("Stamina",a)}
            </div>
        `)}async function M(e){x(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const s=await fetch(`/api/player-detail/${e}`);if(!s.ok)throw new Error("Could not fetch player details.");const t=await s.json();x(`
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
                        ${t.highlights.map(a=>`
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${m(a.typeColors)}">
                                    ${a.sprite&&!i?`<img src="${a.sprite}" alt="${a.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${a.name}</div>
                                    <div class="text-small">CP ${a.cp}</div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `)}catch(s){console.error("Failed to open player modal:",s),x(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${s.message}</div>
                </div>
            `)}}function n(){x(`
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
        `)}function h(e){const s=e?.closest(".ranking-column");if(!s)return;const t=e.querySelectorAll("tr"),a=s.querySelector(".show-more-btn"),b=s.querySelector(".show-less-btn");t.length<=10?(a&&a.classList.add("d-none"),b&&b.classList.add("d-none")):(a&&a.classList.remove("d-none"),b&&b.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const s=await e.json(),a=await(await fetch("/api/check-auth-status")).json(),b=document.getElementById("main-title");a.loggedIn&&a.userId?(document.title=`Pokemon GO | #${a.userId}`,b&&(b.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:a.userId,publicId:a.publicId})}`)):(document.title="Pokemon GO | Dashboard",b&&(b.textContent="Pokémon GO Player Dashboard"));const E=document.getElementById("recent-players-body");E.innerHTML=s.recentPlayers.map((r,p)=>`
            <tr class="clickable-row c-pointer ${p>=10?"d-none":""}" data-player-id="${r.publicId}">
                <td>${renderPlayerBadge(r)}</td>
                <td>
                    ${r.buddy?`
                        <img src="${r.buddy.sprite}" alt="${r.buddy.name}" title="${r.buddy.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${i?`<span class="px-2 py-1 text-small" style="${m(r.buddy.typeColors)}">${r.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${r.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${r.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),h(E);const y=document.getElementById("strongest-pokemon-body"),f=s.strongestPokemon;y.innerHTML=f.map((r,p)=>`
            <tr class="clickable-pokemon-row c-pointer ${p>=10?"d-none":""}" data-index="${p}">
                <td>${p+1}</td>
                <td>
                    <img src="${r.sprite}" alt="${r.name}" title="${r.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${i?`<span class="px-2 py-1 text-small" style="${m(r.typeColors)}">${r.name}</span>`:""}
                </td>
                <td><strong>${r.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:r.userId,publicId:r.ownerPublicId})}</td>
            </tr>
        `).join(""),h(y);const T=document.getElementById("rarest-pokemon-body"),L=s.rarestPokemon;T.innerHTML=L.map((r,p)=>`
            <tr class="clickable-rarity-row c-pointer ${p>=10?"d-none":""}" data-index="${p}">
                <td><strong>${p+1}</strong></td>
                <td>
                    <img src="${r.sprite}" alt="${r.name}" title="${r.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${i?`<span class="px-2 py-1 text-small" style="${m(r.typeColors)}">${r.name}</span>`:""}
                </td>
                <td>${C(r)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:r.userId,publicId:r.ownerPublicId})}</td>
            </tr>
        `).join(""),h(T),c.addEventListener("click",r=>{const p=r.target.closest(".clickable-row");if(p){const S=p.dataset.playerId;S&&M(S);return}const w=r.target.closest(".clickable-pokemon-row");if(w){const S=f[w.dataset.index];S&&I(S);return}const P=r.target.closest(".clickable-rarity-row");if(P){const S=L[P.dataset.index];S&&$(S)}}),g.classList.add("d-none"),c.classList.remove("d-none");const D=()=>{const r=document.getElementById("events-card"),p=document.getElementById("recent-card");window.innerWidth>=992?(c.style.height="calc(100vh - 96px)",c.style.minHeight="680px",r&&(r.style.flex="7 1 0"),p&&(p.style.flex="3 1 0")):(c.style.height="",c.style.minHeight="",r&&(r.style.flex=""),p&&(p.style.flex=""))};D(),window.addEventListener("resize",D);const H=document.querySelector(".info-btn");H&&H.addEventListener("click",r=>{r.stopPropagation(),n()})}catch(e){console.error("Failed to initialize public dashboard:",e),g.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let R=[],O=!1,z=null,F="chart";function A(){if(z){try{z.dispose()}catch{}z=null}}function Z(g,c,d,v){const l=i=>B(i).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});g.innerHTML=`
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
                ${c.map(({event:i,isUpcoming:u})=>{const o=d[i.eventType]||d.default,x=u?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',k=q(u?i.start:i.end),m=u?`Starts in ${k}`:`Ends in ${k}`;return`
                        <tr class="c-pointer timeline-event-row" data-event-id="${i.eventID}">
                            <td>${x}</td>
                            <td class="text-bold">${i.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${o}; border-radius: 4px;">${i.heading||i.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${l(i.start)} → ${l(i.end)}</td>
                            <td class="text-small text-bold">${m}</td>
                        </tr>
                    `}).join("")}
            </tbody>
        </table>
    `,g.querySelectorAll(".timeline-event-row").forEach(i=>{i.addEventListener("click",()=>{const u=i.getAttribute("data-event-id"),o=R.find(x=>x.eventID===u);o&&(v(),G(o,d[o.eventType]||d.default))})})}function K(g,c,d,v){A();const l=window.am4core,i=window.am4charts,u=window.am4plugins_timeline;if(!l||!i||!u||typeof u.SerpentineChart!="function"){g.innerHTML='<div class="p-3"><div class="remark warning mb-3">Interactive timeline chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';const m=document.getElementById("timeline-fallback-table");m&&Z(m,c,d,v);return}const o=window.innerWidth<768,x=o?"min-height: 460px; height: 64vh;":"min-height: 500px; height: 62vh;";g.innerHTML=`
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Tap or click any event bar for details. Drag the scrollbar to zoom.</span>
            <span>${c.length} events</span>
        </div>
        <div id="serpentine-chart-container" class="w-100" style="${x}"></div>
        <div id="serpentine-legend" class="d-flex flex-wrap gap-2 px-3 pt-1 pb-3"></div>
    `;const k=document.getElementById("serpentine-chart-container");k&&l.ready(()=>{if(!document.body.contains(k))return;A(),window.am4themes_dark&&l.useTheme(window.am4themes_dark),window.am4themes_animated&&l.useTheme(window.am4themes_animated);const m=l.create(k,u.SerpentineChart);z=m,m.curveContainer.padding(o?36:50,o?16:20,o?36:50,o?16:20),m.levelCount=o?2:4,m.yAxisRadius=l.percent(25),m.yAxisInnerRadius=l.percent(-25),m.maskBullets=!1,m.fontSize=o?10:11;const C=new Date,$=new Date(C.getTime()+30*864e5),I=new Map,M=c.map(({event:p,isUpcoming:w})=>{const P=B(p.start),S=B(p.end),V=P<C?new Date(C):P;let X=S>$?new Date($):S;X.getTime()<=V.getTime()+36e5&&(X=new Date(Math.min($.getTime(),V.getTime()+36e5*6)));const N=q(w?p.start:p.end),Y=d[p.eventType]||d.default,W=p.heading||p.eventType||"Event";return I.has(W)||I.set(W,Y),{track:W,name:p.name,start:V,end:X,color:Y,statusLabel:w?"Upcoming":"Ongoing",timerLabel:w?`Starts in ${N}`:`Ends in ${N}`,rawEvent:p}}),n=Math.max(1,I.size),h=o?2:n>8?3:4,e=Math.min(38,Math.max(24,Math.round(18+n*1.4))),t=Math.min(o?1100:1300,Math.max(o?480:520,h*(n*(o?26:22)+64))),a=Math.max(35,Math.min(72,Math.round(420/Math.max(6,n)))),b=n>10?2:3;k.style.height=`${t}px`,m.levelCount=h,m.yAxisRadius=l.percent(e),m.yAxisInnerRadius=l.percent(-e),m.curveContainer.padding(o?36:48,o?16:24,o?36:48,o?16:24),m.fontSize=o||n>8?10:11,M.push({track:""}),m.data=M;const E=document.getElementById("serpentine-legend");E&&(E.innerHTML=Array.from(I.entries()).map(([p,w])=>`<span class="d-inline-flex flex-align-center px-2 py-1 text-small border-radius-4" style="background: rgba(255,255,255,0.06);">
                    <span class="d-inline-block mr-1" style="width: 8px; height: 8px; border-radius: 50%; background-color: ${w}; flex-shrink: 0;"></span>
                    <span>${p}</span>
                </span>`).join(""));const y=m.yAxes.push(new i.CategoryAxis);y.dataFields.category="track",y.renderer.grid.template.disabled=!0,y.renderer.labels.template.disabled=o||n>6,y.renderer.labels.template.paddingRight=o?8:20,y.renderer.labels.template.fill=l.color("#dbdfe7"),y.renderer.labels.template.fontSize=10,y.renderer.minGridDistance=1,y.renderer.innerRadius=o?-36:-Math.max(48,n*5),y.renderer.radius=o?36:Math.max(48,n*5),y.cursorTooltipEnabled=!1;const f=m.xAxes.push(new i.DateAxis);f.min=C.getTime(),f.max=$.getTime(),f.strictMinMax=!0,f.renderer.minGridDistance=o?60:70,f.baseInterval={count:1,timeUnit:"hour"},f.renderer.tooltipLocation=0,f.renderer.tooltipLocation2=0,f.startLocation=-.5,f.renderer.line.strokeDasharray="1,4",f.renderer.line.strokeOpacity=.6,f.tooltip.background.fillOpacity=.85,f.tooltip.background.cornerRadius=5,f.tooltip.label.fill=new l.InterfaceColorSet().getFor("alternativeBackground"),f.tooltip.label.paddingTop=7;const T=f.renderer.labels.template;T.verticalCenter="middle",T.fill=l.color("#dbdfe7"),T.fillOpacity=.85,T.background.fill=l.color("#1e1f22"),T.background.fillOpacity=1,T.padding(6,6,6,6),f.dateFormats.setKey("day","MMM d"),f.periodChangeDateFormats.setKey("day","MMM d");const L=m.series.push(new u.CurveColumnSeries);L.columns.template.height=l.percent(a),L.columns.template.tooltipText=`[bold]{name}[/]
{statusLabel} • {timerLabel}
[opacity:0.85]{track}[/]`,L.dataFields.openDateX="start",L.dataFields.dateX="end",L.dataFields.categoryY="track",L.columns.template.propertyFields.fill="color",L.columns.template.propertyFields.stroke="color",L.columns.template.strokeOpacity=0,L.columns.template.cursorOverStyle=l.MouseCursorStyle.pointer,L.tooltip.pointerOrientation="vertical",L.tooltip.label.wrap=!0,L.tooltip.label.maxWidth=o?220:300;const D=L.bullets.push(new i.CircleBullet);D.circle.radius=b,D.circle.strokeOpacity=0,D.propertyFields.fill="color",D.locationX=0;const H=L.bullets.push(new i.CircleBullet);if(H.circle.radius=b,H.circle.strokeOpacity=0,H.propertyFields.fill="color",H.locationX=1,L.columns.template.events.on("hit",p=>{const w=p.target.dataItem&&p.target.dataItem.dataContext;w&&w.rawEvent&&(v(),G(w.rawEvent,w.color))}),window.am4plugins_bullets&&typeof window.am4plugins_bullets.FlagBullet=="function"){const p=m.series.push(new u.CurveLineSeries);p.dataFields.dateX="eventDate",p.dataFields.categoryY="track",p.data=[{track:"",eventDate:C,letter:"NOW",description:"Current Time"}],p.strokeOpacity=0;const w=p.bullets.push(new window.am4plugins_bullets.FlagBullet);w.label.propertyFields.text="letter",w.label.fill=l.color("#1d1d1d"),w.label.fontWeight="bold",w.label.fontSize=o?9:10,w.background.fill=l.color("#ffc929"),w.background.stroke=l.color("#ffc929"),w.pole.stroke=l.color("#ffc929"),w.locationX=0,w.tooltipHTML="<b>{description}</b>"}const r=new u.CurveCursor;m.cursor=r,r.xAxis=f,r.yAxis=y,r.lineY.disabled=!0,r.lineX.strokeDasharray="1,4",r.lineX.strokeOpacity=1,m.scrollbarX=new l.Scrollbar,m.scrollbarX.align="center",m.scrollbarX.width=l.percent(85)})}function B(g){if(!g)return new Date;const c=g.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return c?new Date(parseInt(c[1],10),parseInt(c[2],10)-1,parseInt(c[3],10),parseInt(c[4],10),parseInt(c[5],10),parseInt(c[6],10)):new Date(g)}const j={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function q(g){const c=B(g).getTime()-new Date().getTime();if(c<=0)return"Soon";const d=Math.floor(c/(1e3*60*60*24)),v=Math.floor(c/(1e3*60*60)%24),l=Math.floor(c/1e3/60%60);return d>0?`${d}d ${v}h`:v>0?`${v}h ${l}m`:`${l}m`}async function _(){const g=document.getElementById("events-container");if(!g)return;const c="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const d=await fetch(c);if(!d.ok)throw new Error("Failed to fetch events");R=await d.json();const v=new Date,l=[],i=[];if(R.forEach(n=>{const h=B(n.start),e=B(n.end);v>=h&&v<=e?l.push(n):v<h&&i.push(n)}),i.sort((n,h)=>B(n.start)-B(h.start)),l.sort((n,h)=>B(n.end)-B(h.end)),l.length===0&&i.length===0){g.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let u=l,o=i;const x=5,k=l.length+i.length,m=k>x;!O&&m&&(l.length>=x?(u=l.slice(0,x),o=[]):(u=l,o=i.slice(0,x-l.length)));const C=(n,h)=>{const e=h?"Starts in":"Ends in",s=q(h?n.start:n.end),t=j[n.eventType]||j.default,a=h?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${n.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${t}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${n.name}">${n.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${a}" style="border-radius: 4px; white-space: nowrap;">${e} ${s}</span>
                </div>
            `};let $="";u.length>0&&($+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',$+=u.map(n=>C(n,!1)).join("")),o.length>0&&($+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',$+=o.map(n=>C(n,!0)).join("")),m&&($+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${O?"Show Less":`Show All (${k})`}
                </button>
            `),g.innerHTML=$,g.querySelectorAll(".event-item").forEach(n=>{n.addEventListener("click",()=>{const h=n.getAttribute("data-event-id"),e=R.find(s=>s.eventID===h);e&&G(e,j[e.eventType]||j.default)})});const I=document.getElementById("toggle-events-btn");I&&(I.onclick=()=>{O=!O,_()});const M=document.getElementById("expand-events-btn");M&&(M.onclick=()=>{U(j)})}catch(d){console.error("Error loading events:",d),g.innerHTML='<div class="remark alert">Error loading events.</div>'}}function U(g){const c=document.getElementById("timeline-modal-backdrop"),d=document.getElementById("timeline-scroll-container"),v=document.getElementById("timeline-modal-close-btn"),l=document.getElementById("expand-events-btn");if(!c||!d||!v)return;const i=document.getElementById("main-appbar"),u=Math.ceil(i?i.getBoundingClientRect().height:52)+12,o=`calc(100vh - ${u+12}px)`;c.style.top=`${u}px`,c.style.bottom="12px",c.style.maxHeight=o;const x=document.getElementById("timeline-modal-content");x&&(x.style.maxHeight=o);const k=()=>{A(),c.open&&c.close(),l&&l.setAttribute("aria-expanded","false")};v.onclick=k,c.onclose=()=>A(),c.onclick=t=>{t.target===c&&k()};const m=new Date,C=new Date(m.getTime()+30*864e5),$=[],I=[];R.forEach(t=>{const a=B(t.start),b=B(t.end);b<m||a>C||(a<=m&&b>=m?$.push(t):I.push(t))}),$.sort((t,a)=>B(t.end)-B(a.end)),I.sort((t,a)=>B(t.start)-B(a.start));const M=[...$.map(t=>({event:t,isUpcoming:!1})),...I.map(t=>({event:t,isUpcoming:!0}))],n=document.getElementById("timeline-view-chart"),h=document.getElementById("timeline-view-list"),e=()=>{const t=F==="chart";n&&(n.classList.toggle("bg-cobalt",t),n.classList.toggle("fg-white",t),n.classList.toggle("bg-steel",!t),n.classList.toggle("fg-dark",!t)),h&&(h.classList.toggle("bg-cobalt",!t),h.classList.toggle("fg-white",!t),h.classList.toggle("bg-steel",t),h.classList.toggle("fg-dark",t))},s=()=>{if(A(),e(),M.length===0){d.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';return}F==="chart"?K(d,M,g,k):Z(d,M,g,k)};if(n){const t=()=>{F="chart",s()};n.onclick=t,n.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}}if(h){const t=()=>{F="list",s()};h.onclick=t,h.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}}c.showModal(),l&&l.setAttribute("aria-expanded","true"),s()}function G(g,c){const d=document.getElementById("modal-backdrop"),v=document.getElementById("modal-content");if(!d||!v)return;const l=document.getElementById("main-appbar"),i=Math.ceil(l?l.getBoundingClientRect().height:52)+12,u=`calc(100vh - ${i+12}px)`;d.style.top=`${i}px`,d.style.bottom="12px",d.style.maxHeight=u,v.style.maxHeight=u;const o=localStorage.getItem("liteMode")==="enabled",x=new Date,k=B(g.start);B(g.end);const m=x<k?g.start:g.end,$=`${x<k?"Starts in:":"Ends in:"} ${q(m)}`,I=(e,s=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${e.image&&!o?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${e.name}</div>
                ${s||e.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let M="";const n=g.extraData||{};if(g.eventType==="pokemon-spotlight-hour"&&n.spotlight){const e=n.spotlight;M=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${e.image&&!o?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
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
        `}else if((g.eventType==="raid-battles"||g.eventType==="raid-hour"||g.eventType==="raid-day")&&n.raidbattles){const e=n.raidbattles,s=e.bosses||[],t=e.shinies||[];M=`
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(a=>I(a)).join("")}</div></div>
                </div>`:""}
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(a=>I(a,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(g.eventType==="community-day"&&n.communityday){const e=n.communityday,s=e.spawns||[],t=e.bonuses||[],a=e.shinies||[],b=e.bonusDisclaimers||[],E=e.specialresearch||[];M=`
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(y=>I(y)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(y=>I(y,!0)).join("")}</div></div>
                </div>`:""}
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${t.map(y=>`<li class="mb-1">${y.text}</li>`).join("")}
                        </ul>
                        ${b.length>0?`<div class="text-small fg-gray mt-2">${b.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${E.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${E.map(y=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${y.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${y.tasks.map(f=>`
                                            <tr>
                                                <td>${f.text}</td>
                                                <td class="text-right text-small text-bold">${f.reward.text}</td>
                                            </tr>
                                        `).join("")}
                                    </tbody>
                                </table>
                            </div>
                        `).join("")}
                    </div>
                </div>`:""}
        `}else{const e=n.generic?.hasSpawns,s=n.generic?.hasFieldResearchTasks;M=`
            <div class="card w-100 mb-3">
                <div class="card-content d-block p-4 text-center">
                    <p class="mb-3">Standard Event details and timers are active.</p>
                    <div class="d-flex flex-justify-center flex-wrap gap-2">
                        <span class="px-3 py-1 text-small ${e?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${e?"✅ Wild Spawns Active":"❌ No Special Spawns"}
                        </span>
                        <span class="px-3 py-1 text-small ${s?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${s?"✅ Field Research Available":"❌ No Special Research Tasks"}
                        </span>
                    </div>
                </div>
            </div>
        `}v.innerHTML=`
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${c}; flex-shrink: 0;">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${c}; border-radius: 4px;">${g.heading}</span>
                <div class="text-bold h5 m-0">${g.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 140px); overflow-y: auto;">
            <div class="remark info mb-4">📅 ${$}</div>
            ${M}
            <div class="text-right mt-4">
                <a href="${g.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const h=document.getElementById("modal-close-btn");h&&(h.onclick=e=>{e.preventDefault(),d.close()}),d.onclick=e=>{e.target===d&&d.close()},d.showModal()}document.addEventListener("DOMContentLoaded",_);setInterval(_,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const g=document.getElementById("rankings-grid");g&&g.addEventListener("click",c=>{const d=c.target,v=d.closest(".ranking-column");if(!v)return;const l=v.querySelectorAll("tbody tr"),i=v.querySelector(".show-more-btn"),u=v.querySelector(".show-less-btn");d.closest(".show-more-btn")&&(l.forEach(o=>o.classList.remove("d-none")),i&&i.classList.add("d-none"),u&&u.classList.remove("d-none")),d.closest(".show-less-btn")&&(l.forEach((o,x)=>{x>=10&&o.classList.add("d-none")}),i&&i.classList.remove("d-none"),u&&u.classList.add("d-none"))})});
