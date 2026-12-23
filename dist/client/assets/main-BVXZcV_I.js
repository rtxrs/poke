import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const r=document.getElementById("loading-overlay"),d=document.getElementById("rankings-grid"),i=document.getElementById("modal-backdrop"),g=document.getElementById("modal-content"),h={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let n=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{n=!!(e.detail&&e.detail.enabled)});function b(){i&&i.open&&i.close()}function y(e,t){if(!e)return;const s=document.getElementById("main-appbar"),a=s?s.getBoundingClientRect().height:52,l=Math.ceil(a)+12,o=`calc(100vh - ${l+12}px)`;e.style.top=`${l}px`,e.style.bottom="12px",e.style.maxHeight=o,t&&(t.style.maxHeight=o)}function f(e){if(!i||!g)return;y(i,g),g.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=b),i.open||i.showModal()}i&&i.addEventListener("click",e=>{e.target===i&&b()});function B(e){let t=null,s=1/0;for(const a in h){const l=Math.abs(h[a]-e);l<s&&(s=l,t=a)}return t}function $(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function T(e){const t=[],s={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},a=(l,o,v)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${l}" style="border-radius: 4px;" title="${o}">${v}</span>`;return e.isShiny&&t.push(a("bg-amber fg-dark","Shiny",s.shiny)),e.isLucky?t.push(a("bg-yellow fg-dark","Lucky",s.lucky)):e.isTraded&&t.push(a("bg-cyan fg-white","Traded",s.traded)),e.isPerfect?t.push(a("bg-red fg-white","Hundo",s.perfect)):e.isZeroIv&&t.push(a("bg-gray fg-white","Nundo",s.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(a("bg-violet fg-white","Shadow",s.shadow)),e.pokemonDisplay?.alignment===2&&t.push(a("bg-lightCyan fg-dark","Purified",s.purified)),e.isLegendary&&t.push(a("bg-orange fg-white","Legendary",s.legendary)),e.isMythical&&t.push(a("bg-pink fg-white","Mythical",s.mythical)),t.join(" ")}function c(e){const t=(s,a)=>{if(!a||!a.value||a.value<=1)return"";const l=a.text?` <span class="fg-gray">(${a.text})</span>`:"";return`<tr><td>${s}${l}</td><td class="text-right text-bold">1 in ${Math.round(a.value).toLocaleString()}</td></tr>`};f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${n?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${T(e)}</div>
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
        `)}function w(e){const t=e.iv.attack,s=e.iv.defense,a=e.iv.stamina,l=B(e.cpm),o=(v,E)=>{const L=Math.round(E/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${v}</span>
                        <span class="text-bold">${E}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${E===15?"bg-red":"bg-amber"}" style="width: ${L}%;"></div>
                        </div>
                    </div>
                </div>
            `};f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${n?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${T(e)}</div>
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
                        <div class="text-bold h5 m-0">${l}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${o("Attack",t)}
                ${o("Defense",s)}
                ${o("Stamina",a)}
            </div>
        `)}async function x(e){f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const t=await fetch(`/api/player-detail/${e}`);if(!t.ok)throw new Error("Could not fetch player details.");const s=await t.json();f(`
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
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${$(a.typeColors)}">
                                    ${a.sprite&&!n?`<img src="${a.sprite}" alt="${a.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${a.name}</div>
                                    <div class="text-small">CP ${a.cp}</div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `)}catch(t){console.error("Failed to open player modal:",t),f(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${t.message}</div>
                </div>
            `)}}function m(){f(`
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
        `)}function p(e){const t=e?.closest(".ranking-column");if(!t)return;const s=e.querySelectorAll("tr"),a=t.querySelector(".show-more-btn"),l=t.querySelector(".show-less-btn");s.length<=10?(a&&a.classList.add("d-none"),l&&l.classList.add("d-none")):(a&&a.classList.remove("d-none"),l&&l.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),a=await(await fetch("/api/check-auth-status")).json(),l=document.getElementById("main-title");a.loggedIn&&a.userId?(document.title=`Pokemon GO | #${a.userId}`,l&&(l.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:a.userId,publicId:a.publicId})}`)):(document.title="Pokemon GO | Dashboard",l&&(l.textContent="Pokémon GO Player Dashboard"));const o=document.getElementById("recent-players-body");o.innerHTML=t.recentPlayers.map((u,I)=>`
            <tr class="clickable-row c-pointer ${I>=10?"d-none":""}" data-player-id="${u.publicId}">
                <td>${renderPlayerBadge(u)}</td>
                <td>
                    ${u.buddy?`
                        <img src="${u.buddy.sprite}" alt="${u.buddy.name}" title="${u.buddy.name}" class="${n?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${n?`<span class="px-2 py-1 text-small" style="${$(u.buddy.typeColors)}">${u.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${u.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${u.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),p(o);const v=document.getElementById("strongest-pokemon-body"),E=t.strongestPokemon;v.innerHTML=E.map((u,I)=>`
            <tr class="clickable-pokemon-row c-pointer ${I>=10?"d-none":""}" data-index="${I}">
                <td>${I+1}</td>
                <td>
                    <img src="${u.sprite}" alt="${u.name}" title="${u.name}" class="${n?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${n?`<span class="px-2 py-1 text-small" style="${$(u.typeColors)}">${u.name}</span>`:""}
                </td>
                <td><strong>${u.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:u.userId,publicId:u.ownerPublicId})}</td>
            </tr>
        `).join(""),p(v);const L=document.getElementById("rarest-pokemon-body"),M=t.rarestPokemon;L.innerHTML=M.map((u,I)=>`
            <tr class="clickable-rarity-row c-pointer ${I>=10?"d-none":""}" data-index="${I}">
                <td><strong>${I+1}</strong></td>
                <td>
                    <img src="${u.sprite}" alt="${u.name}" title="${u.name}" class="${n?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${n?`<span class="px-2 py-1 text-small" style="${$(u.typeColors)}">${u.name}</span>`:""}
                </td>
                <td>${T(u)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:u.userId,publicId:u.ownerPublicId})}</td>
            </tr>
        `).join(""),p(L),d.addEventListener("click",u=>{const I=u.target.closest(".clickable-row");if(I){const S=I.dataset.playerId;S&&x(S);return}const q=u.target.closest(".clickable-pokemon-row");if(q){const S=E[q.dataset.index];S&&w(S);return}const A=u.target.closest(".clickable-rarity-row");if(A){const S=M[A.dataset.index];S&&c(S)}}),r.classList.add("d-none"),d.classList.remove("d-none");const C=()=>{const u=document.getElementById("events-card"),I=document.getElementById("recent-card");window.innerWidth>=992?(d.style.height="calc(100vh - 96px)",d.style.minHeight="680px",u&&(u.style.flex="7 1 0"),I&&(I.style.flex="3 1 0")):(d.style.height="",d.style.minHeight="",u&&(u.style.flex=""),I&&(I.style.flex=""))};C(),window.addEventListener("resize",C);const H=document.querySelector(".info-btn");H&&H.addEventListener("click",u=>{u.stopPropagation(),m()})}catch(e){console.error("Failed to initialize public dashboard:",e),r.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let P=[],W=!1,G=null,O="chart",V="30d",D=null,j=null;function X(){return window.innerWidth>=768&&window.innerWidth>=window.innerHeight}function R(){if(G){try{G.dispose()}catch{}G=null}}function K(r,d){r&&(r.innerHTML=Array.from(d.entries()).map(([i,g])=>`<span class="d-inline-flex flex-align-center px-2 py-1 text-small border-radius-4" style="background: rgba(255,255,255,0.06);">
            <span class="d-inline-block mr-1" style="width: 8px; height: 8px; border-radius: 50%; background-color: ${g}; flex-shrink: 0;"></span>
            <span>${i}</span>
        </span>`).join(""))}function Y(r,d){const i=new Map;return r.forEach(({event:g})=>{const h=g.heading||g.eventType||"Event",n=d[g.eventType]||d.default;i.has(h)||i.set(h,n)}),i}function Z(r,d,i,g){const h=n=>k(n).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});r.innerHTML=`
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
                ${d.map(({event:n,isUpcoming:b})=>{const y=i[n.eventType]||i.default,f=b?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',B=F(b?n.start:n.end),$=b?`Starts in ${B}`:`Ends in ${B}`;return`
                        <tr class="c-pointer timeline-event-row" data-event-id="${n.eventID}">
                            <td>${f}</td>
                            <td class="text-bold">${n.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${y}; border-radius: 4px;">${n.heading||n.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${h(n.start)} → ${h(n.end)}</td>
                            <td class="text-small text-bold">${$}</td>
                        </tr>
                    `}).join("")}
            </tbody>
        </table>
    `,r.querySelectorAll(".timeline-event-row").forEach(n=>{n.addEventListener("click",()=>{const b=n.getAttribute("data-event-id"),y=P.find(f=>f.eventID===b);y&&(g(),N(y,i[y.eventType]||i.default))})})}function U(r,d,i,g,h){R();const n=window.am4core,b=window.am4charts;if(!n||!b||typeof b.XYChart!="function"){r.innerHTML='<div class="p-3"><div class="remark warning mb-3">Interactive Gantt chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';const c=document.getElementById("timeline-fallback-table");c&&Z(c,d,i,h);return}const f=Math.max(360,d.length*38+96),B=g?"Next 30 days":"All upcoming events";r.innerHTML=`
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Click any bar for event details. Drag the scrollbar or chart to zoom dates.</span>
            <span>${d.length} events • ${B}</span>
        </div>
        <div id="gantt-chart-container" class="w-100" style="height: ${f}px;"></div>
        <div id="timeline-legend" class="d-flex flex-wrap gap-2 px-3 pt-1 pb-3"></div>
    `;const $=document.getElementById("gantt-chart-container");if(!$)return;const T=Y(d,i);K(document.getElementById("timeline-legend"),T),n.ready(()=>{if(!document.body.contains($))return;R(),window.am4themes_dark&&n.useTheme(window.am4themes_dark),window.am4themes_animated&&n.useTheme(window.am4themes_animated);const c=n.create($,b.XYChart);G=c,c.padding(10,20,12,8),c.fontSize=11;const w=new Date,x={},m=d.map(({event:o,isUpcoming:v},E)=>{const L=k(o.start),M=k(o.end),C=L<w?new Date(w):L;let H=g&&M>g?new Date(g):M;if(H.getTime()<=C.getTime()+36e5){const S=C.getTime()+216e5;H=new Date(g?Math.min(g.getTime(),S):S)}const u=F(v?o.start:o.end),I=i[o.eventType]||i.default,q=o.heading||o.eventType||"Event",A=`${o.eventID||"ev"}__${E}`;return x[A]=o.name,{rowKey:A,name:o.name,track:q,start:C,end:H,color:I,statusLabel:v?"Upcoming":"Ongoing",timerLabel:v?`Starts in ${u}`:`Ends in ${u}`,rawEvent:o}});c.data=m;const p=c.yAxes.push(new b.CategoryAxis);p.dataFields.category="rowKey",p.renderer.inversed=!0,p.renderer.minGridDistance=1,p.renderer.grid.template.location=0,p.renderer.grid.template.strokeOpacity=.12,p.renderer.labels.template.fill=n.color("#dbdfe7"),p.renderer.labels.template.fontSize=11,p.renderer.labels.template.truncate=!0,p.renderer.labels.template.maxWidth=220,p.renderer.labels.template.adapter.add("textOutput",o=>o&&x[o]?x[o]:o),p.tooltip.disabled=!0;const e=c.xAxes.push(new b.DateAxis);e.min=w.getTime(),g&&(e.max=g.getTime(),e.strictMinMax=!0),e.baseInterval={count:1,timeUnit:"hour"},e.renderer.minGridDistance=65,e.renderer.grid.template.strokeOpacity=.15,e.renderer.labels.template.fill=n.color("#dbdfe7"),e.dateFormats.setKey("day","MMM d"),e.periodChangeDateFormats.setKey("day","MMM d"),e.tooltip.background.fillOpacity=.9;const t=e.axisRanges.create();t.date=w,t.grid.stroke=n.color("#ffc929"),t.grid.strokeWidth=2,t.grid.strokeOpacity=.95,t.grid.strokeDasharray="4,3",t.label.text="NOW",t.label.fill=n.color("#ffc929"),t.label.fontWeight="bold",t.label.fontSize=10,t.label.verticalCenter="bottom",t.label.horizontalCenter="left";const s=c.series.push(new b.ColumnSeries);s.dataFields.categoryY="rowKey",s.dataFields.openDateX="start",s.dataFields.dateX="end",s.columns.template.height=n.percent(62),s.columns.template.propertyFields.fill="color",s.columns.template.propertyFields.stroke="color",s.columns.template.fillOpacity=.9,s.columns.template.strokeOpacity=1,s.columns.template.cornerRadiusTopLeft=4,s.columns.template.cornerRadiusBottomLeft=4,s.columns.template.cornerRadiusTopRight=4,s.columns.template.cornerRadiusBottomRight=4,s.columns.template.cursorOverStyle=n.MouseCursorStyle.pointer,s.columns.template.tooltipText=`[bold]{name}[/]
{statusLabel} • {timerLabel}
[opacity:0.85]{track}[/]`,s.tooltip.label.wrap=!0,s.tooltip.label.maxWidth=300;const a=s.bullets.push(new b.LabelBullet);a.label.text="{timerLabel}",a.label.fill=n.color("#dbdfe7"),a.label.fontSize=10,a.label.horizontalCenter="left",a.label.dx=6,a.label.hideOversized=!1,a.label.truncate=!1,a.locationX=1,s.columns.template.events.on("hit",o=>{const v=o.target.dataItem&&o.target.dataItem.dataContext;v&&v.rawEvent&&(h(),N(v.rawEvent,v.color))});const l=new b.XYCursor;l.behavior="zoomX",l.lineY.disabled=!0,l.xAxis=e,l.yAxis=p,c.cursor=l,c.scrollbarX=new n.Scrollbar,c.scrollbarX.marginBottom=8})}function J(r,d,i,g,h){R();const n=c=>k(c).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),b=Date.now(),y=d.filter(c=>!c.isUpcoming),f=d.filter(c=>c.isUpcoming),B=Y(d,i),$=g?"Next 30 days":"All upcoming events",T=({event:c,isUpcoming:w})=>{const x=i[c.eventType]||i.default,m=c.heading||c.eventType||"Event",p=F(w?c.start:c.end),e=w?`Starts in ${p}`:`Ends in ${p}`,t=w?"bg-blue fg-white":"bg-green fg-dark text-bold";let s="";if(!w){const a=k(c.start).getTime(),l=k(c.end).getTime(),o=l>a?Math.max(2,Math.min(100,Math.round((b-a)/(l-a)*100))):100;s=`
                <div class="progress-component w-100 mt-2" style="height: 6px;">
                    <div class="progress" data-role="progress" data-value="${o}">
                        <div class="bar" style="width: ${o}%; background-color: ${x};"></div>
                    </div>
                </div>
            `}return`
            <div class="vertical-timeline-card card w-100 m-0 mb-2 p-3 c-pointer border-radius-6"
                 role="button" tabindex="0"
                 data-event-id="${c.eventID}"
                 style="border-left: 4px solid ${x};">
                <div class="d-flex flex-justify-between flex-align-start gap-2 mb-1">
                    <div class="text-bold" style="line-height: 1.25;">${c.name}</div>
                    <span class="px-2 py-1 text-small ${t}" style="border-radius: 4px; white-space: nowrap; flex-shrink: 0;">${e}</span>
                </div>
                <div class="d-flex flex-wrap flex-align-center gap-2 text-small fg-gray">
                    <span class="px-2 py-0 text-small fg-white border-radius-4" style="background-color: ${x};">${m}</span>
                    <span>${n(c.start)} → ${n(c.end)}</span>
                </div>
                ${s}
            </div>
        `};r.innerHTML=`
        <div class="p-3">
            <div class="d-flex flex-justify-between flex-align-center text-small fg-gray mb-2">
                <span>Tap any event card for full details</span>
                <span>${d.length} events • ${$}</span>
            </div>
            <div id="timeline-legend" class="d-flex flex-wrap gap-2 mb-3"></div>
            ${y.length>0?`<div class="text-bold text-upper text-small fg-gray mb-2">Ongoing (${y.length})</div>${y.map(T).join("")}`:""}
            ${f.length>0?`<div class="text-bold text-upper text-small fg-gray mt-3 mb-2">Upcoming (${f.length})</div>${f.map(T).join("")}`:""}
        </div>
    `,K(document.getElementById("timeline-legend"),B),r.querySelectorAll(".vertical-timeline-card").forEach(c=>{const w=()=>{const x=c.getAttribute("data-event-id"),m=P.find(p=>p.eventID===x);m&&(h(),N(m,i[m.eventType]||i.default))};c.addEventListener("click",w),c.addEventListener("keydown",x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),w())})})}function k(r){if(!r)return new Date;const d=r.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return d?new Date(parseInt(d[1],10),parseInt(d[2],10)-1,parseInt(d[3],10),parseInt(d[4],10),parseInt(d[5],10),parseInt(d[6],10)):new Date(r)}const z={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function F(r){const d=k(r).getTime()-new Date().getTime();if(d<=0)return"Soon";const i=Math.floor(d/(1e3*60*60*24)),g=Math.floor(d/(1e3*60*60)%24),h=Math.floor(d/1e3/60%60);return i>0?`${i}d ${g}h`:g>0?`${g}h ${h}m`:`${h}m`}async function _(){const r=document.getElementById("events-container");if(!r)return;const d="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const i=await fetch(d);if(!i.ok)throw new Error("Failed to fetch events");P=await i.json();const g=new Date,h=[],n=[];if(P.forEach(m=>{const p=k(m.start),e=k(m.end);g>=p&&g<=e?h.push(m):g<p&&n.push(m)}),n.sort((m,p)=>k(m.start)-k(p.start)),h.sort((m,p)=>k(m.end)-k(p.end)),h.length===0&&n.length===0){r.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let b=h,y=n;const f=5,B=h.length+n.length,$=B>f;!W&&$&&(h.length>=f?(b=h.slice(0,f),y=[]):(b=h,y=n.slice(0,f-h.length)));const T=(m,p)=>{const e=p?"Starts in":"Ends in",t=F(p?m.start:m.end),s=z[m.eventType]||z.default,a=p?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${m.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${s}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${m.name}">${m.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${a}" style="border-radius: 4px; white-space: nowrap;">${e} ${t}</span>
                </div>
            `};let c="";b.length>0&&(c+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',c+=b.map(m=>T(m,!1)).join("")),y.length>0&&(c+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',c+=y.map(m=>T(m,!0)).join("")),$&&(c+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${W?"Show Less":`Show All (${B})`}
                </button>
            `),r.innerHTML=c,r.querySelectorAll(".event-item").forEach(m=>{m.addEventListener("click",()=>{const p=m.getAttribute("data-event-id"),e=P.find(t=>t.eventID===p);e&&N(e,z[e.eventType]||z.default)})});const w=document.getElementById("toggle-events-btn");w&&(w.onclick=()=>{W=!W,_()});const x=document.getElementById("expand-events-btn");x&&(x.onclick=()=>{Q(z)})}catch(i){console.error("Error loading events:",i),r.innerHTML='<div class="remark alert">Error loading events.</div>'}}function Q(r){const d=document.getElementById("timeline-modal-backdrop"),i=document.getElementById("timeline-scroll-container"),g=document.getElementById("timeline-modal-close-btn"),h=document.getElementById("expand-events-btn");if(!d||!i||!g)return;const n=document.getElementById("main-appbar"),b=Math.ceil(n?n.getBoundingClientRect().height:52)+12,y=`calc(100vh - ${b+12}px)`;d.style.top=`${b}px`,d.style.bottom="12px",d.style.maxHeight=y;const f=document.getElementById("timeline-modal-content");f&&(f.style.maxHeight=y);const B=()=>{j&&(clearTimeout(j),j=null),D&&(window.removeEventListener("resize",D),window.removeEventListener("orientationchange",D),D=null)},$=()=>{B(),R(),d.open&&d.close(),h&&h.setAttribute("aria-expanded","false")};g.onclick=$,d.onclose=()=>{B(),R()},d.onclick=l=>{l.target===d&&$()};const T=()=>{const l=new Date,o=V==="30d"?new Date(l.getTime()+30*864e5):null,v=[],E=[];return P.forEach(L=>{const M=k(L.start),C=k(L.end);C<l||o&&M>o||(M<=l&&C>=l?v.push(L):E.push(L))}),v.sort((L,M)=>k(L.end)-k(M.end)),E.sort((L,M)=>k(L.start)-k(M.start)),{ordered:[...v.map(L=>({event:L,isUpcoming:!1})),...E.map(L=>({event:L,isUpcoming:!0}))],windowEnd:o}},c=document.getElementById("timeline-range-30d"),w=document.getElementById("timeline-range-all"),x=document.getElementById("timeline-view-chart"),m=document.getElementById("timeline-view-list"),p=(l,o)=>{l&&(l.classList.toggle("bg-cobalt",o),l.classList.toggle("fg-white",o),l.classList.toggle("bg-steel",!o),l.classList.toggle("fg-dark",!o))},e=()=>{const l=O==="chart",o=V==="30d";p(x,l),p(m,!l),p(c,o),p(w,!o)},t=()=>{R(),e();const{ordered:l,windowEnd:o}=T();if(l.length===0){i.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events in this range.</div></div>';return}O==="chart"?X()?U(i,l,r,o,$):J(i,l,r,o,$):Z(i,l,r,$)},s=(l,o)=>{l&&(l.onclick=o,l.onkeydown=v=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),o())})};s(x,()=>{O="chart",t()}),s(m,()=>{O="list",t()}),s(c,()=>{V="30d",t()}),s(w,()=>{V="all",t()}),B();let a=X();D=()=>{!d.open||O!=="chart"||(j&&clearTimeout(j),j=setTimeout(()=>{const l=X();l!==a&&(a=l,t())},200))},window.addEventListener("resize",D),window.addEventListener("orientationchange",D),d.showModal(),h&&h.setAttribute("aria-expanded","true"),t()}function N(r,d){const i=document.getElementById("modal-backdrop"),g=document.getElementById("modal-content");if(!i||!g)return;const h=document.getElementById("main-appbar"),n=Math.ceil(h?h.getBoundingClientRect().height:52)+12,b=`calc(100vh - ${n+12}px)`;i.style.top=`${n}px`,i.style.bottom="12px",i.style.maxHeight=b,g.style.maxHeight=b;const y=localStorage.getItem("liteMode")==="enabled",f=new Date,B=k(r.start);k(r.end);const $=f<B?r.start:r.end,c=`${f<B?"Starts in:":"Ends in:"} ${F($)}`,w=(e,t=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${e.image&&!y?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${e.name}</div>
                ${t||e.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let x="";const m=r.extraData||{};if(r.eventType==="pokemon-spotlight-hour"&&m.spotlight){const e=m.spotlight;x=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${e.image&&!y?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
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
        `}else if((r.eventType==="raid-battles"||r.eventType==="raid-hour"||r.eventType==="raid-day")&&m.raidbattles){const e=m.raidbattles,t=e.bosses||[],s=e.shinies||[];x=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(a=>w(a)).join("")}</div></div>
                </div>`:""}
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(a=>w(a,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(r.eventType==="community-day"&&m.communityday){const e=m.communityday,t=e.spawns||[],s=e.bonuses||[],a=e.shinies||[],l=e.bonusDisclaimers||[],o=e.specialresearch||[];x=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(v=>w(v)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(v=>w(v,!0)).join("")}</div></div>
                </div>`:""}
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${s.map(v=>`<li class="mb-1">${v.text}</li>`).join("")}
                        </ul>
                        ${l.length>0?`<div class="text-small fg-gray mt-2">${l.join("<br>")}</div>`:""}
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
        `}else{const e=m.generic?.hasSpawns,t=m.generic?.hasFieldResearchTasks;x=`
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
        `}g.innerHTML=`
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${d}; flex-shrink: 0;">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${d}; border-radius: 4px;">${r.heading}</span>
                <div class="text-bold h5 m-0">${r.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 140px); overflow-y: auto;">
            <div class="remark info mb-4">📅 ${c}</div>
            ${x}
            <div class="text-right mt-4">
                <a href="${r.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const p=document.getElementById("modal-close-btn");p&&(p.onclick=e=>{e.preventDefault(),i.close()}),i.onclick=e=>{e.target===i&&i.close()},i.showModal()}document.addEventListener("DOMContentLoaded",_);setInterval(_,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const r=document.getElementById("rankings-grid");r&&r.addEventListener("click",d=>{const i=d.target,g=i.closest(".ranking-column");if(!g)return;const h=g.querySelectorAll("tbody tr"),n=g.querySelector(".show-more-btn"),b=g.querySelector(".show-less-btn");i.closest(".show-more-btn")&&(h.forEach(y=>y.classList.remove("d-none")),n&&n.classList.add("d-none"),b&&b.classList.remove("d-none")),i.closest(".show-less-btn")&&(h.forEach((y,f)=>{f>=10&&y.classList.add("d-none")}),n&&n.classList.remove("d-none"),b&&b.classList.add("d-none"))})});
