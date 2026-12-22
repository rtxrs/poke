import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const p=document.getElementById("loading-overlay"),c=document.getElementById("rankings-grid"),o=document.getElementById("modal-backdrop"),f=document.getElementById("modal-content"),i={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let l=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{l=!!(e.detail&&e.detail.enabled)});function v(){o&&o.open&&o.close()}function u(e,t){if(!e)return;const r=document.getElementById("main-appbar"),a=r?r.getBoundingClientRect().height:52,s=Math.ceil(a)+12,n=`calc(100vh - ${s+12}px)`;e.style.top=`${s}px`,e.style.bottom="12px",e.style.maxHeight=n,t&&(t.style.maxHeight=n)}function y(e){if(!o||!f)return;u(o,f),f.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=v),o.open||o.showModal()}o&&o.addEventListener("click",e=>{e.target===o&&v()});function k(e){let t=null,r=1/0;for(const a in i){const s=Math.abs(i[a]-e);s<r&&(r=s,t=a)}return t}function h(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function B(e){const t=[],r={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},a=(s,n,b)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${s}" style="border-radius: 4px;" title="${n}">${b}</span>`;return e.isShiny&&t.push(a("bg-amber fg-dark","Shiny",r.shiny)),e.isLucky?t.push(a("bg-yellow fg-dark","Lucky",r.lucky)):e.isTraded&&t.push(a("bg-cyan fg-white","Traded",r.traded)),e.isPerfect?t.push(a("bg-red fg-white","Hundo",r.perfect)):e.isZeroIv&&t.push(a("bg-gray fg-white","Nundo",r.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(a("bg-violet fg-white","Shadow",r.shadow)),e.pokemonDisplay?.alignment===2&&t.push(a("bg-lightCyan fg-dark","Purified",r.purified)),e.isLegendary&&t.push(a("bg-orange fg-white","Legendary",r.legendary)),e.isMythical&&t.push(a("bg-pink fg-white","Mythical",r.mythical)),t.join(" ")}function I(e){const t=(r,a)=>{if(!a||!a.value||a.value<=1)return"";const s=a.text?` <span class="fg-gray">(${a.text})</span>`:"";return`<tr><td>${r}${s}</td><td class="text-right text-bold">1 in ${Math.round(a.value).toLocaleString()}</td></tr>`};y(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${l?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${B(e)}</div>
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
        `)}function $(e){const t=e.iv.attack,r=e.iv.defense,a=e.iv.stamina,s=k(e.cpm),n=(b,E)=>{const C=Math.round(E/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${b}</span>
                        <span class="text-bold">${E}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${E===15?"bg-red":"bg-amber"}" style="width: ${C}%;"></div>
                        </div>
                    </div>
                </div>
            `};y(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${l?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${B(e)}</div>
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
                        <div class="text-bold h5 m-0">${s}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${n("Attack",t)}
                ${n("Defense",r)}
                ${n("Stamina",a)}
            </div>
        `)}async function L(e){y(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const t=await fetch(`/api/player-detail/${e}`);if(!t.ok)throw new Error("Could not fetch player details.");const r=await t.json();y(`
                <div class="card-header d-flex flex-justify-between flex-align-center" style="flex-shrink: 0;">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({userId:r.userId,publicId:r.publicId})}</div>
                    <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 110px); overflow-y: auto;">
                    <div class="row mb-4">
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Total XP</div>
                                <div class="text-bold">${r.totalXp.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Caught</div>
                                <div class="text-bold">${r.pokemonCaught.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Walked</div>
                                <div class="text-bold">${r.kmWalked.toFixed(1)} km</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">PokéStops</div>
                                <div class="text-bold">${r.pokestopsVisited.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <h6 class="text-bold mb-3">Highlights</h6>
                    <div class="row" id="modal-pokemon-container">
                        ${r.highlights.map(a=>`
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${h(a.typeColors)}">
                                    ${a.sprite&&!l?`<img src="${a.sprite}" alt="${a.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${a.name}</div>
                                    <div class="text-small">CP ${a.cp}</div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `)}catch(t){console.error("Failed to open player modal:",t),y(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${t.message}</div>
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
        `)}function m(e){const t=e?.closest(".ranking-column");if(!t)return;const r=e.querySelectorAll("tr"),a=t.querySelector(".show-more-btn"),s=t.querySelector(".show-less-btn");r.length<=10?(a&&a.classList.add("d-none"),s&&s.classList.add("d-none")):(a&&a.classList.remove("d-none"),s&&s.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),a=await(await fetch("/api/check-auth-status")).json(),s=document.getElementById("main-title");a.loggedIn&&a.userId?(document.title=`Pokemon GO | #${a.userId}`,s&&(s.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:a.userId,publicId:a.publicId})}`)):(document.title="Pokemon GO | Dashboard",s&&(s.textContent="Pokémon GO Player Dashboard"));const n=document.getElementById("recent-players-body");n.innerHTML=t.recentPlayers.map((g,w)=>`
            <tr class="clickable-row c-pointer ${w>=10?"d-none":""}" data-player-id="${g.publicId}">
                <td>${renderPlayerBadge(g)}</td>
                <td>
                    ${g.buddy?`
                        <img src="${g.buddy.sprite}" alt="${g.buddy.name}" title="${g.buddy.name}" class="${l?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${l?`<span class="px-2 py-1 text-small" style="${h(g.buddy.typeColors)}">${g.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${g.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${g.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),m(n);const b=document.getElementById("strongest-pokemon-body"),E=t.strongestPokemon;b.innerHTML=E.map((g,w)=>`
            <tr class="clickable-pokemon-row c-pointer ${w>=10?"d-none":""}" data-index="${w}">
                <td>${w+1}</td>
                <td>
                    <img src="${g.sprite}" alt="${g.name}" title="${g.name}" class="${l?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${l?`<span class="px-2 py-1 text-small" style="${h(g.typeColors)}">${g.name}</span>`:""}
                </td>
                <td><strong>${g.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:g.userId,publicId:g.ownerPublicId})}</td>
            </tr>
        `).join(""),m(b);const C=document.getElementById("rarest-pokemon-body"),M=t.rarestPokemon;C.innerHTML=M.map((g,w)=>`
            <tr class="clickable-rarity-row c-pointer ${w>=10?"d-none":""}" data-index="${w}">
                <td><strong>${w+1}</strong></td>
                <td>
                    <img src="${g.sprite}" alt="${g.name}" title="${g.name}" class="${l?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${l?`<span class="px-2 py-1 text-small" style="${h(g.typeColors)}">${g.name}</span>`:""}
                </td>
                <td>${B(g)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:g.userId,publicId:g.ownerPublicId})}</td>
            </tr>
        `).join(""),m(C),c.addEventListener("click",g=>{const w=g.target.closest(".clickable-row");if(w){const T=w.dataset.playerId;T&&L(T);return}const z=g.target.closest(".clickable-pokemon-row");if(z){const T=E[z.dataset.index];T&&$(T);return}const X=g.target.closest(".clickable-rarity-row");if(X){const T=M[X.dataset.index];T&&I(T)}}),p.classList.add("d-none"),c.classList.remove("d-none");const S=()=>{const g=document.getElementById("events-card"),w=document.getElementById("recent-card");window.innerWidth>=992?(c.style.height="calc(100vh - 96px)",c.style.minHeight="680px",g&&(g.style.flex="7 1 0"),w&&(w.style.flex="3 1 0")):(c.style.height="",c.style.minHeight="",g&&(g.style.flex=""),w&&(w.style.flex=""))};S(),window.addEventListener("resize",S);const D=document.querySelector(".info-btn");D&&D.addEventListener("click",g=>{g.stopPropagation(),d()})}catch(e){console.error("Failed to initialize public dashboard:",e),p.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let H=[],O=!1,A=null,R="chart";function j(){if(A){try{A.dispose()}catch{}A=null}}function W(p,c,o,f){const i=l=>x(l).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});p.innerHTML=`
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
                ${c.map(({event:l,isUpcoming:v})=>{const u=o[l.eventType]||o.default,y=x(l.end)<new Date,k=y?'<span class="px-2 py-1 text-small bg-gray fg-white" style="border-radius: 4px;">Ended</span>':v?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',h=F(v?l.start:l.end),B=y?"Ended":v?`Starts in ${h}`:`Ends in ${h}`;return`
                        <tr class="c-pointer timeline-event-row" data-event-id="${l.eventID}">
                            <td>${k}</td>
                            <td class="text-bold">${l.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${u}; border-radius: 4px;">${l.heading||l.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${i(l.start)} → ${i(l.end)}</td>
                            <td class="text-small text-bold">${B}</td>
                        </tr>
                    `}).join("")}
            </tbody>
        </table>
    `,p.querySelectorAll(".timeline-event-row").forEach(l=>{l.addEventListener("click",()=>{const v=l.getAttribute("data-event-id"),u=H.find(y=>y.eventID===v);u&&(f(),V(u,o[u.eventType]||o.default))})})}function _(p,c,o,f){j();const i=window.am4core,l=window.am4charts,v=window.am4plugins_timeline;if(!i||!l||!v||typeof v.SerpentineChart!="function"){p.innerHTML='<div class="p-3"><div class="remark warning mb-3">Interactive timeline chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';const h=document.getElementById("timeline-fallback-table");h&&W(h,c,o,f);return}const u=window.innerWidth<768,y=u?"min-height: 460px; height: 64vh;":"min-height: 500px; height: 62vh;";p.innerHTML=`
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Tap or click any event bar for details. Drag the scrollbar to zoom.</span>
            <span>${c.length} events</span>
        </div>
        <div id="serpentine-chart-container" class="w-100" style="${y}"></div>
    `;const k=document.getElementById("serpentine-chart-container");k&&i.ready(()=>{if(!document.body.contains(k))return;j(),window.am4themes_dark&&i.useTheme(window.am4themes_dark),window.am4themes_animated&&i.useTheme(window.am4themes_animated);const h=i.create(k,v.SerpentineChart);A=h,h.curveContainer.padding(u?36:50,u?16:20,u?36:50,u?16:20),h.levelCount=u?2:4,h.yAxisRadius=i.percent(25),h.yAxisInnerRadius=i.percent(-25),h.maskBullets=!1,h.fontSize=u?10:11;const B=new Date,I=new Date(B.getTime()-5*864e5),$=new Date(B.getTime()+30*864e5),L=c.map(({event:n,isUpcoming:b})=>{const E=x(n.start),C=x(n.end),M=E<I?new Date(I):E;let S=C>$?new Date($):C;S.getTime()<=M.getTime()+36e5&&(S=new Date(Math.min($.getTime(),M.getTime()+36e5*6)));const D=C<B,g=F(b?n.start:n.end),w=o[n.eventType]||o.default;return{track:n.heading||n.eventType||"Event",name:n.name,start:M,end:S,color:w,statusLabel:D?"Ended":b?"Upcoming":"Ongoing",timerLabel:D?"Ended":b?`Starts in ${g}`:`Ends in ${g}`,rawEvent:n}});L.push({track:""}),h.data=L;const d=h.yAxes.push(new l.CategoryAxis);d.dataFields.category="track",d.renderer.grid.template.disabled=!0,d.renderer.labels.template.disabled=u,d.renderer.labels.template.paddingRight=u?8:25,d.renderer.labels.template.fill=i.color("#dbdfe7"),d.renderer.minGridDistance=10,d.renderer.innerRadius=u?-36:-60,d.renderer.radius=u?36:60,d.cursorTooltipEnabled=!1;const m=h.xAxes.push(new l.DateAxis);m.min=I.getTime(),m.max=$.getTime(),m.strictMinMax=!0,m.renderer.minGridDistance=u?60:70,m.baseInterval={count:1,timeUnit:"hour"},m.renderer.tooltipLocation=0,m.renderer.tooltipLocation2=0,m.startLocation=-.5,m.renderer.line.strokeDasharray="1,4",m.renderer.line.strokeOpacity=.6,m.tooltip.background.fillOpacity=.85,m.tooltip.background.cornerRadius=5,m.tooltip.label.fill=new i.InterfaceColorSet().getFor("alternativeBackground"),m.tooltip.label.paddingTop=7;const e=m.renderer.labels.template;e.verticalCenter="middle",e.fill=i.color("#dbdfe7"),e.fillOpacity=.85,e.background.fill=i.color("#1e1f22"),e.background.fillOpacity=1,e.padding(6,6,6,6),m.dateFormats.setKey("day","MMM d"),m.periodChangeDateFormats.setKey("day","MMM d");const t=h.series.push(new v.CurveColumnSeries);t.columns.template.height=i.percent(u?28:20),t.columns.template.tooltipText=`[bold]{name}[/]
{statusLabel} • {timerLabel}
[opacity:0.85]{track}[/]`,t.dataFields.openDateX="start",t.dataFields.dateX="end",t.dataFields.categoryY="track",t.columns.template.propertyFields.fill="color",t.columns.template.propertyFields.stroke="color",t.columns.template.strokeOpacity=0,t.columns.template.cursorOverStyle=i.MouseCursorStyle.pointer,t.tooltip.pointerOrientation="vertical",t.tooltip.label.wrap=!0,t.tooltip.label.maxWidth=u?220:300;const r=t.bullets.push(new l.CircleBullet);r.circle.radius=3,r.circle.strokeOpacity=0,r.propertyFields.fill="color",r.locationX=0;const a=t.bullets.push(new l.CircleBullet);if(a.circle.radius=3,a.circle.strokeOpacity=0,a.propertyFields.fill="color",a.locationX=1,t.columns.template.events.on("hit",n=>{const b=n.target.dataItem&&n.target.dataItem.dataContext;b&&b.rawEvent&&(f(),V(b.rawEvent,b.color))}),window.am4plugins_bullets&&typeof window.am4plugins_bullets.FlagBullet=="function"){const n=h.series.push(new v.CurveLineSeries);n.dataFields.dateX="eventDate",n.dataFields.categoryY="track",n.data=[{track:"",eventDate:B,letter:"NOW",description:"Current Time"}],n.strokeOpacity=0;const b=n.bullets.push(new window.am4plugins_bullets.FlagBullet);b.label.propertyFields.text="letter",b.label.fill=i.color("#1d1d1d"),b.label.fontWeight="bold",b.label.fontSize=u?9:10,b.background.fill=i.color("#ffc929"),b.background.stroke=i.color("#ffc929"),b.pole.stroke=i.color("#ffc929"),b.locationX=0,b.tooltipHTML="<b>{description}</b>"}const s=new v.CurveCursor;h.cursor=s,s.xAxis=m,s.yAxis=d,s.lineY.disabled=!0,s.lineX.strokeDasharray="1,4",s.lineX.strokeOpacity=1,h.scrollbarX=new i.Scrollbar,h.scrollbarX.align="center",h.scrollbarX.width=i.percent(85)})}function x(p){if(!p)return new Date;const c=p.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return c?new Date(parseInt(c[1],10),parseInt(c[2],10)-1,parseInt(c[3],10),parseInt(c[4],10),parseInt(c[5],10),parseInt(c[6],10)):new Date(p)}const P={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function F(p){const c=x(p).getTime()-new Date().getTime();if(c<=0)return"Soon";const o=Math.floor(c/(1e3*60*60*24)),f=Math.floor(c/(1e3*60*60)%24),i=Math.floor(c/1e3/60%60);return o>0?`${o}d ${f}h`:f>0?`${f}h ${i}m`:`${i}m`}async function q(){const p=document.getElementById("events-container");if(!p)return;const c="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const o=await fetch(c);if(!o.ok)throw new Error("Failed to fetch events");H=await o.json();const f=new Date,i=[],l=[];if(H.forEach(d=>{const m=x(d.start),e=x(d.end);f>=m&&f<=e?i.push(d):f<m&&l.push(d)}),l.sort((d,m)=>x(d.start)-x(m.start)),i.sort((d,m)=>x(d.end)-x(m.end)),i.length===0&&l.length===0){p.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let v=i,u=l;const y=5,k=i.length+l.length,h=k>y;!O&&h&&(i.length>=y?(v=i.slice(0,y),u=[]):(v=i,u=l.slice(0,y-i.length)));const B=(d,m)=>{const e=m?"Starts in":"Ends in",t=F(m?d.start:d.end),r=P[d.eventType]||P.default,a=m?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${d.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${r}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${d.name}">${d.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${a}" style="border-radius: 4px; white-space: nowrap;">${e} ${t}</span>
                </div>
            `};let I="";v.length>0&&(I+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',I+=v.map(d=>B(d,!1)).join("")),u.length>0&&(I+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',I+=u.map(d=>B(d,!0)).join("")),h&&(I+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${O?"Show Less":`Show All (${k})`}
                </button>
            `),p.innerHTML=I,p.querySelectorAll(".event-item").forEach(d=>{d.addEventListener("click",()=>{const m=d.getAttribute("data-event-id"),e=H.find(t=>t.eventID===m);e&&V(e,P[e.eventType]||P.default)})});const $=document.getElementById("toggle-events-btn");$&&($.onclick=()=>{O=!O,q()});const L=document.getElementById("expand-events-btn");L&&(L.onclick=()=>{G(P)})}catch(o){console.error("Error loading events:",o),p.innerHTML='<div class="remark alert">Error loading events.</div>'}}function G(p){const c=document.getElementById("timeline-modal-backdrop"),o=document.getElementById("timeline-scroll-container"),f=document.getElementById("timeline-modal-close-btn"),i=document.getElementById("expand-events-btn");if(!c||!o||!f)return;const l=document.getElementById("main-appbar"),v=Math.ceil(l?l.getBoundingClientRect().height:52)+12,u=`calc(100vh - ${v+12}px)`;c.style.top=`${v}px`,c.style.bottom="12px",c.style.maxHeight=u;const y=document.getElementById("timeline-modal-content");y&&(y.style.maxHeight=u);const k=()=>{j(),c.open&&c.close(),i&&i.setAttribute("aria-expanded","false")};f.onclick=k,c.onclose=()=>j(),c.onclick=s=>{s.target===c&&k()};const h=new Date,B=new Date(h.getTime()-5*864e5),I=new Date(h.getTime()+30*864e5),$=[],L=[],d=[];H.forEach(s=>{const n=x(s.start),b=x(s.end);b<B||n>I||(b<h?$.push(s):n<=h&&b>=h?L.push(s):d.push(s))}),$.sort((s,n)=>x(s.start)-x(n.start)),L.sort((s,n)=>x(s.end)-x(n.end)),d.sort((s,n)=>x(s.start)-x(n.start));const m=[...$.map(s=>({event:s,isUpcoming:!1})),...L.map(s=>({event:s,isUpcoming:!1})),...d.map(s=>({event:s,isUpcoming:!0}))],e=document.getElementById("timeline-view-chart"),t=document.getElementById("timeline-view-list"),r=()=>{const s=R==="chart";e&&(e.classList.toggle("bg-cobalt",s),e.classList.toggle("fg-white",s),e.classList.toggle("bg-steel",!s),e.classList.toggle("fg-dark",!s)),t&&(t.classList.toggle("bg-cobalt",!s),t.classList.toggle("fg-white",!s),t.classList.toggle("bg-steel",s),t.classList.toggle("fg-dark",s))},a=()=>{if(j(),r(),m.length===0){o.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';return}R==="chart"?_(o,m,p,k):W(o,m,p,k)};if(e){const s=()=>{R="chart",a()};e.onclick=s,e.onkeydown=n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),s())}}if(t){const s=()=>{R="list",a()};t.onclick=s,t.onkeydown=n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),s())}}c.showModal(),i&&i.setAttribute("aria-expanded","true"),a()}function V(p,c){const o=document.getElementById("modal-backdrop"),f=document.getElementById("modal-content");if(!o||!f)return;const i=document.getElementById("main-appbar"),l=Math.ceil(i?i.getBoundingClientRect().height:52)+12,v=`calc(100vh - ${l+12}px)`;o.style.top=`${l}px`,o.style.bottom="12px",o.style.maxHeight=v,f.style.maxHeight=v;const u=localStorage.getItem("liteMode")==="enabled",y=new Date,k=x(p.start);x(p.end);const h=y<k?p.start:p.end,I=`${y<k?"Starts in:":"Ends in:"} ${F(h)}`,$=(e,t=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${e.image&&!u?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${e.name}</div>
                ${t||e.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let L="";const d=p.extraData||{};if(p.eventType==="pokemon-spotlight-hour"&&d.spotlight){const e=d.spotlight;L=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${e.image&&!u?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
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
        `}else if((p.eventType==="raid-battles"||p.eventType==="raid-hour"||p.eventType==="raid-day")&&d.raidbattles){const e=d.raidbattles,t=e.bosses||[],r=e.shinies||[];L=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(a=>$(a)).join("")}</div></div>
                </div>`:""}
            ${r.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${r.map(a=>$(a,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(p.eventType==="community-day"&&d.communityday){const e=d.communityday,t=e.spawns||[],r=e.bonuses||[],a=e.shinies||[],s=e.bonusDisclaimers||[],n=e.specialresearch||[];L=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(b=>$(b)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(b=>$(b,!0)).join("")}</div></div>
                </div>`:""}
            ${r.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${r.map(b=>`<li class="mb-1">${b.text}</li>`).join("")}
                        </ul>
                        ${s.length>0?`<div class="text-small fg-gray mt-2">${s.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${n.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${n.map(b=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${b.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${b.tasks.map(E=>`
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
        `}else{const e=d.generic?.hasSpawns,t=d.generic?.hasFieldResearchTasks;L=`
            <div class="card w-100 mb-3">
                <div class="card-content d-block p-4 text-center">
                    <p class="mb-3">Standard Event details and timers are active.</p>
                    <div class="d-flex flex-justify-center flex-wrap gap-2">
                        <span class="px-3 py-1 text-small ${e?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${e?"✅ Wild Spawns Active":"❌ No Special Spawns"}
                        </span>
                        <span class="px-3 py-1 text-small ${t?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${t?"✅ Field Research Available":"❌ No Special Research Tasks"}
                        </span>
                    </div>
                </div>
            </div>
        `}f.innerHTML=`
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${c}; flex-shrink: 0;">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${c}; border-radius: 4px;">${p.heading}</span>
                <div class="text-bold h5 m-0">${p.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 140px); overflow-y: auto;">
            <div class="remark info mb-4">📅 ${I}</div>
            ${L}
            <div class="text-right mt-4">
                <a href="${p.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const m=document.getElementById("modal-close-btn");m&&(m.onclick=e=>{e.preventDefault(),o.close()}),o.onclick=e=>{e.target===o&&o.close()},o.showModal()}document.addEventListener("DOMContentLoaded",q);setInterval(q,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const p=document.getElementById("rankings-grid");p&&p.addEventListener("click",c=>{const o=c.target,f=o.closest(".ranking-column");if(!f)return;const i=f.querySelectorAll("tbody tr"),l=f.querySelector(".show-more-btn"),v=f.querySelector(".show-less-btn");o.closest(".show-more-btn")&&(i.forEach(u=>u.classList.remove("d-none")),l&&l.classList.add("d-none"),v&&v.classList.remove("d-none")),o.closest(".show-less-btn")&&(i.forEach((u,y)=>{y>=10&&u.classList.add("d-none")}),l&&l.classList.remove("d-none"),v&&v.classList.add("d-none"))})});
