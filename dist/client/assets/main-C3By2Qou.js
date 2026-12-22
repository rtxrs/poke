import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const r=document.getElementById("loading-overlay"),d=document.getElementById("rankings-grid"),n=document.getElementById("modal-backdrop"),u=document.getElementById("modal-content"),o={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let i=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{i=!!(e.detail&&e.detail.enabled)});function p(){n&&n.open&&n.close()}function g(e,t){if(!e)return;const a=document.getElementById("main-appbar"),s=a?a.getBoundingClientRect().height:52,v=Math.ceil(s)+12,L=`calc(100vh - ${v+12}px)`;e.style.top=`${v}px`,e.style.bottom="12px",e.style.maxHeight=L,t&&(t.style.maxHeight=L)}function f(e){if(!n||!u)return;g(n,u),u.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=p),n.open||n.showModal()}n&&n.addEventListener("click",e=>{e.target===n&&p()});function x(e){let t=null,a=1/0;for(const s in o){const v=Math.abs(o[s]-e);v<a&&(a=v,t=s)}return t}function h(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function B(e){const t=[],a={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},s=(v,L,I)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${v}" style="border-radius: 4px;" title="${L}">${I}</span>`;return e.isShiny&&t.push(s("bg-amber fg-dark","Shiny",a.shiny)),e.isLucky?t.push(s("bg-yellow fg-dark","Lucky",a.lucky)):e.isTraded&&t.push(s("bg-cyan fg-white","Traded",a.traded)),e.isPerfect?t.push(s("bg-red fg-white","Hundo",a.perfect)):e.isZeroIv&&t.push(s("bg-gray fg-white","Nundo",a.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(s("bg-violet fg-white","Shadow",a.shadow)),e.pokemonDisplay?.alignment===2&&t.push(s("bg-lightCyan fg-dark","Purified",a.purified)),e.isLegendary&&t.push(s("bg-orange fg-white","Legendary",a.legendary)),e.isMythical&&t.push(s("bg-pink fg-white","Mythical",a.mythical)),t.join(" ")}function k(e){const t=(a,s)=>{if(!s||!s.value||s.value<=1)return"";const v=s.text?` <span class="fg-gray">(${s.text})</span>`:"";return`<tr><td>${a}${v}</td><td class="text-right text-bold">1 in ${Math.round(s.value).toLocaleString()}</td></tr>`};f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${i?"d-none":""}">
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
        `)}function y(e){const t=e.iv.attack,a=e.iv.defense,s=e.iv.stamina,v=x(e.cpm),L=(I,E)=>{const D=Math.round(E/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${I}</span>
                        <span class="text-bold">${E}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${E===15?"bg-red":"bg-amber"}" style="width: ${D}%;"></div>
                        </div>
                    </div>
                </div>
            `};f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${i?"d-none":""}">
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
                        <div class="text-bold h5 m-0">${v}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${L("Attack",t)}
                ${L("Defense",a)}
                ${L("Stamina",s)}
            </div>
        `)}async function b(e){f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const t=await fetch(`/api/player-detail/${e}`);if(!t.ok)throw new Error("Could not fetch player details.");const a=await t.json();f(`
                <div class="card-header d-flex flex-justify-between flex-align-center" style="flex-shrink: 0;">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({userId:a.userId,publicId:a.publicId})}</div>
                    <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 110px); overflow-y: auto;">
                    <div class="row mb-4">
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Total XP</div>
                                <div class="text-bold">${a.totalXp.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Caught</div>
                                <div class="text-bold">${a.pokemonCaught.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Walked</div>
                                <div class="text-bold">${a.kmWalked.toFixed(1)} km</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">PokéStops</div>
                                <div class="text-bold">${a.pokestopsVisited.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <h6 class="text-bold mb-3">Highlights</h6>
                    <div class="row" id="modal-pokemon-container">
                        ${a.highlights.map(s=>`
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${h(s.typeColors)}">
                                    ${s.sprite&&!i?`<img src="${s.sprite}" alt="${s.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${s.name}</div>
                                    <div class="text-small">CP ${s.cp}</div>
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
            `)}}function l(){f(`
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
        `)}function m(e){const t=e?.closest(".ranking-column");if(!t)return;const a=e.querySelectorAll("tr"),s=t.querySelector(".show-more-btn"),v=t.querySelector(".show-less-btn");a.length<=10?(s&&s.classList.add("d-none"),v&&v.classList.add("d-none")):(s&&s.classList.remove("d-none"),v&&v.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),s=await(await fetch("/api/check-auth-status")).json(),v=document.getElementById("main-title");s.loggedIn&&s.userId?(document.title=`Pokemon GO | #${s.userId}`,v&&(v.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:s.userId,publicId:s.publicId})}`)):(document.title="Pokemon GO | Dashboard",v&&(v.textContent="Pokémon GO Player Dashboard"));const L=document.getElementById("recent-players-body");L.innerHTML=t.recentPlayers.map((c,$)=>`
            <tr class="clickable-row c-pointer ${$>=10?"d-none":""}" data-player-id="${c.publicId}">
                <td>${renderPlayerBadge(c)}</td>
                <td>
                    ${c.buddy?`
                        <img src="${c.buddy.sprite}" alt="${c.buddy.name}" title="${c.buddy.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${i?`<span class="px-2 py-1 text-small" style="${h(c.buddy.typeColors)}">${c.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${c.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${c.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),m(L);const I=document.getElementById("strongest-pokemon-body"),E=t.strongestPokemon;I.innerHTML=E.map((c,$)=>`
            <tr class="clickable-pokemon-row c-pointer ${$>=10?"d-none":""}" data-index="${$}">
                <td>${$+1}</td>
                <td>
                    <img src="${c.sprite}" alt="${c.name}" title="${c.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${i?`<span class="px-2 py-1 text-small" style="${h(c.typeColors)}">${c.name}</span>`:""}
                </td>
                <td><strong>${c.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:c.userId,publicId:c.ownerPublicId})}</td>
            </tr>
        `).join(""),m(I);const D=document.getElementById("rarest-pokemon-body"),O=t.rarestPokemon;D.innerHTML=O.map((c,$)=>`
            <tr class="clickable-rarity-row c-pointer ${$>=10?"d-none":""}" data-index="${$}">
                <td><strong>${$+1}</strong></td>
                <td>
                    <img src="${c.sprite}" alt="${c.name}" title="${c.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${i?`<span class="px-2 py-1 text-small" style="${h(c.typeColors)}">${c.name}</span>`:""}
                </td>
                <td>${B(c)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:c.userId,publicId:c.ownerPublicId})}</td>
            </tr>
        `).join(""),m(D),d.addEventListener("click",c=>{const $=c.target.closest(".clickable-row");if($){const C=$.dataset.playerId;C&&b(C);return}const V=c.target.closest(".clickable-pokemon-row");if(V){const C=E[V.dataset.index];C&&y(C);return}const W=c.target.closest(".clickable-rarity-row");if(W){const C=O[W.dataset.index];C&&k(C)}}),r.classList.add("d-none"),d.classList.remove("d-none");const F=()=>{const c=document.getElementById("events-card"),$=document.getElementById("recent-card");window.innerWidth>=992?(d.style.height="calc(100vh - 96px)",d.style.minHeight="680px",c&&(c.style.flex="7 1 0"),$&&($.style.flex="3 1 0")):(d.style.height="",d.style.minHeight="",c&&(c.style.flex=""),$&&($.style.flex=""))};F(),window.addEventListener("resize",F);const q=document.querySelector(".info-btn");q&&q.addEventListener("click",c=>{c.stopPropagation(),l()})}catch(e){console.error("Failed to initialize public dashboard:",e),r.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let S=[],j=!1,P=null,H="chart";function T(){if(P){try{P.dispose()}catch{}P=null}}function G(r,d,n,u){const o=i=>w(i).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});r.innerHTML=`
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
                ${d.map(({event:i,isUpcoming:p})=>{const g=n[i.eventType]||n.default,f=p?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',x=A(p?i.start:i.end),h=p?`Starts in ${x}`:`Ends in ${x}`;return`
                        <tr class="c-pointer timeline-event-row" data-event-id="${i.eventID}">
                            <td>${f}</td>
                            <td class="text-bold">${i.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${g}; border-radius: 4px;">${i.heading||i.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${o(i.start)} → ${o(i.end)}</td>
                            <td class="text-small text-bold">${h}</td>
                        </tr>
                    `}).join("")}
            </tbody>
        </table>
    `,r.querySelectorAll(".timeline-event-row").forEach(i=>{i.addEventListener("click",()=>{const p=i.getAttribute("data-event-id"),g=S.find(f=>f.eventID===p);g&&(u(),z(g,n[g.eventType]||n.default))})})}function N(r,d,n,u){T();const o=window.am4core,i=window.am4charts,p=window.am4plugins_timeline;if(!o||!i||!p||typeof p.SerpentineChart!="function"){r.innerHTML='<div class="p-3"><div class="remark warning mb-3">Interactive timeline chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';const h=document.getElementById("timeline-fallback-table");h&&G(h,d,n,u);return}const g=window.innerWidth<768,f=g?"min-height: 460px; height: 64vh;":"min-height: 500px; height: 62vh;";r.innerHTML=`
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Tap or click any event bar for details. Drag the scrollbar to zoom.</span>
            <span>${d.length} events</span>
        </div>
        <div id="serpentine-chart-container" class="w-100" style="${f}"></div>
    `;const x=document.getElementById("serpentine-chart-container");x&&o.ready(()=>{if(!document.body.contains(x))return;T(),window.am4themes_dark&&o.useTheme(window.am4themes_dark),window.am4themes_animated&&o.useTheme(window.am4themes_animated);const h=o.create(x,p.SerpentineChart);P=h,h.levelCount=g?2:3,h.curveContainer.padding(g?28:42,g?16:24,g?28:42,g?16:24),h.fontSize=g?10:12;const B=new Date,k=d.map(({event:e,isUpcoming:t})=>{const a=w(e.start);let s=w(e.end);s.getTime()<=a.getTime()+36e5&&(s=new Date(a.getTime()+36e5*6));const v=A(t?e.start:e.end),L=n[e.eventType]||n.default;return{track:e.heading||e.eventType||"Event",name:e.name,start:a,end:s,color:L,statusLabel:t?"Upcoming":"Ongoing",timerLabel:t?`Starts in ${v}`:`Ends in ${v}`,rawEvent:e}});h.data=k;const y=h.yAxes.push(new i.CategoryAxis);y.dataFields.category="track",y.renderer.grid.template.strokeOpacity=.15,y.renderer.labels.template.disabled=g,y.renderer.minGridDistance=16,y.renderer.tooltipLocation=.5,y.tooltip.disabled=!0;const b=h.xAxes.push(new i.DateAxis);b.renderer.minGridDistance=g?60:75,b.renderer.grid.template.strokeOpacity=.15,b.renderer.labels.template.fill=o.color("#dbdfe7"),b.renderer.labels.template.fontSize=g?10:11,b.renderer.labels.template.paddingTop=6,b.dateFormats.setKey("day","MMM d"),b.periodChangeDateFormats.setKey("day","MMM d"),b.tooltip.disabled=!0;const l=b.axisRanges.create();l.date=B,l.grid.stroke=o.color("#ffc929"),l.grid.strokeWidth=2,l.grid.strokeOpacity=.9,l.grid.strokeDasharray="4,3",l.label.text="Now",l.label.fill=o.color("#ffc929"),l.label.fontWeight="bold",l.label.fontSize=g?10:11,l.label.inside=!0,l.label.verticalCenter="bottom";const m=h.series.push(new p.CurveColumnSeries);m.dataFields.categoryY="track",m.dataFields.openDateX="start",m.dataFields.dateX="end",m.columns.template.propertyFields.fill="color",m.columns.template.propertyFields.stroke="color",m.columns.template.fillOpacity=.88,m.columns.template.strokeOpacity=1,m.columns.template.strokeWidth=1,m.columns.template.height=o.percent(g?80:70),m.columns.template.cursorOverStyle=o.MouseCursorStyle.pointer,m.columns.template.tooltipText=`[bold]{name}[/]
{statusLabel} • {timerLabel}
[opacity:0.85]{track}[/]`,m.tooltip.pointerOrientation="vertical",m.tooltip.label.wrap=!0,m.tooltip.label.maxWidth=g?220:300,m.columns.template.events.on("hit",e=>{const t=e.target.dataItem&&e.target.dataItem.dataContext;t&&t.rawEvent&&(u(),z(t.rawEvent,t.color))}),h.cursor=new p.CurveCursor,h.cursor.lineY.disabled=!0,h.cursor.xAxis=b,h.cursor.yAxis=y,h.scrollbarX=new o.Scrollbar,h.scrollbarX.padding(0,12,0,12)})}function w(r){if(!r)return new Date;const d=r.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return d?new Date(parseInt(d[1],10),parseInt(d[2],10)-1,parseInt(d[3],10),parseInt(d[4],10),parseInt(d[5],10),parseInt(d[6],10)):new Date(r)}const M={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function A(r){const d=w(r).getTime()-new Date().getTime();if(d<=0)return"Soon";const n=Math.floor(d/(1e3*60*60*24)),u=Math.floor(d/(1e3*60*60)%24),o=Math.floor(d/1e3/60%60);return n>0?`${n}d ${u}h`:u>0?`${u}h ${o}m`:`${o}m`}async function R(){const r=document.getElementById("events-container");if(!r)return;const d="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const n=await fetch(d);if(!n.ok)throw new Error("Failed to fetch events");S=await n.json();const u=new Date,o=[],i=[];if(S.forEach(l=>{const m=w(l.start),e=w(l.end);u>=m&&u<=e?o.push(l):u<m&&i.push(l)}),i.sort((l,m)=>w(l.start)-w(m.start)),o.sort((l,m)=>w(l.end)-w(m.end)),o.length===0&&i.length===0){r.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let p=o,g=i;const f=5,x=o.length+i.length,h=x>f;!j&&h&&(o.length>=f?(p=o.slice(0,f),g=[]):(p=o,g=i.slice(0,f-o.length)));const B=(l,m)=>{const e=m?"Starts in":"Ends in",t=A(m?l.start:l.end),a=M[l.eventType]||M.default,s=m?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${l.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${a}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${l.name}">${l.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${s}" style="border-radius: 4px; white-space: nowrap;">${e} ${t}</span>
                </div>
            `};let k="";p.length>0&&(k+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',k+=p.map(l=>B(l,!1)).join("")),g.length>0&&(k+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',k+=g.map(l=>B(l,!0)).join("")),h&&(k+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${j?"Show Less":`Show All (${x})`}
                </button>
            `),r.innerHTML=k,r.querySelectorAll(".event-item").forEach(l=>{l.addEventListener("click",()=>{const m=l.getAttribute("data-event-id"),e=S.find(t=>t.eventID===m);e&&z(e,M[e.eventType]||M.default)})});const y=document.getElementById("toggle-events-btn");y&&(y.onclick=()=>{j=!j,R()});const b=document.getElementById("expand-events-btn");b&&(b.onclick=()=>{_(M)})}catch(n){console.error("Error loading events:",n),r.innerHTML='<div class="remark alert">Error loading events.</div>'}}function _(r){const d=document.getElementById("timeline-modal-backdrop"),n=document.getElementById("timeline-scroll-container"),u=document.getElementById("timeline-modal-close-btn"),o=document.getElementById("expand-events-btn");if(!d||!n||!u)return;const i=document.getElementById("main-appbar"),p=Math.ceil(i?i.getBoundingClientRect().height:52)+12,g=`calc(100vh - ${p+12}px)`;d.style.top=`${p}px`,d.style.bottom="12px",d.style.maxHeight=g;const f=document.getElementById("timeline-modal-content");f&&(f.style.maxHeight=g);const x=()=>{T(),d.open&&d.close(),o&&o.setAttribute("aria-expanded","false")};u.onclick=x,d.onclose=()=>T(),d.onclick=t=>{t.target===d&&x()};const h=new Date,B=[],k=[];S.forEach(t=>{const a=w(t.start),s=w(t.end);s<h||(a<=h&&s>=h?B.push(t):k.push(t))}),B.sort((t,a)=>w(t.end)-w(a.end)),k.sort((t,a)=>w(t.start)-w(a.start));const y=[...B.map(t=>({event:t,isUpcoming:!1})),...k.map(t=>({event:t,isUpcoming:!0}))],b=document.getElementById("timeline-view-chart"),l=document.getElementById("timeline-view-list"),m=()=>{const t=H==="chart";b&&(b.classList.toggle("bg-cobalt",t),b.classList.toggle("fg-white",t),b.classList.toggle("bg-steel",!t),b.classList.toggle("fg-dark",!t)),l&&(l.classList.toggle("bg-cobalt",!t),l.classList.toggle("fg-white",!t),l.classList.toggle("bg-steel",t),l.classList.toggle("fg-dark",t))},e=()=>{if(T(),m(),y.length===0){n.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';return}H==="chart"?N(n,y,r,x):G(n,y,r,x)};if(b){const t=()=>{H="chart",e()};b.onclick=t,b.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}}if(l){const t=()=>{H="list",e()};l.onclick=t,l.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}}d.showModal(),o&&o.setAttribute("aria-expanded","true"),e()}function z(r,d){const n=document.getElementById("modal-backdrop"),u=document.getElementById("modal-content");if(!n||!u)return;const o=document.getElementById("main-appbar"),i=Math.ceil(o?o.getBoundingClientRect().height:52)+12,p=`calc(100vh - ${i+12}px)`;n.style.top=`${i}px`,n.style.bottom="12px",n.style.maxHeight=p,u.style.maxHeight=p;const g=localStorage.getItem("liteMode")==="enabled",f=new Date,x=w(r.start);w(r.end);const h=f<x?r.start:r.end,k=`${f<x?"Starts in:":"Ends in:"} ${A(h)}`,y=(e,t=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${e.image&&!g?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${e.name}</div>
                ${t||e.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let b="";const l=r.extraData||{};if(r.eventType==="pokemon-spotlight-hour"&&l.spotlight){const e=l.spotlight;b=`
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
        `}else if((r.eventType==="raid-battles"||r.eventType==="raid-hour"||r.eventType==="raid-day")&&l.raidbattles){const e=l.raidbattles,t=e.bosses||[],a=e.shinies||[];b=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(s=>y(s)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(s=>y(s,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(r.eventType==="community-day"&&l.communityday){const e=l.communityday,t=e.spawns||[],a=e.bonuses||[],s=e.shinies||[],v=e.bonusDisclaimers||[],L=e.specialresearch||[];b=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(I=>y(I)).join("")}</div></div>
                </div>`:""}
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(I=>y(I,!0)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${a.map(I=>`<li class="mb-1">${I.text}</li>`).join("")}
                        </ul>
                        ${v.length>0?`<div class="text-small fg-gray mt-2">${v.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${L.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${L.map(I=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${I.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${I.tasks.map(E=>`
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
        `}else{const e=l.generic?.hasSpawns,t=l.generic?.hasFieldResearchTasks;b=`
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
        `}u.innerHTML=`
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
            <div class="remark info mb-4">📅 ${k}</div>
            ${b}
            <div class="text-right mt-4">
                <a href="${r.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const m=document.getElementById("modal-close-btn");m&&(m.onclick=e=>{e.preventDefault(),n.close()}),n.onclick=e=>{e.target===n&&n.close()},n.showModal()}document.addEventListener("DOMContentLoaded",R);setInterval(R,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const r=document.getElementById("rankings-grid");r&&r.addEventListener("click",d=>{const n=d.target,u=n.closest(".ranking-column");if(!u)return;const o=u.querySelectorAll("tbody tr"),i=u.querySelector(".show-more-btn"),p=u.querySelector(".show-less-btn");n.closest(".show-more-btn")&&(o.forEach(g=>g.classList.remove("d-none")),i&&i.classList.add("d-none"),p&&p.classList.remove("d-none")),n.closest(".show-less-btn")&&(o.forEach((g,f)=>{f>=10&&g.classList.add("d-none")}),i&&i.classList.remove("d-none"),p&&p.classList.add("d-none"))})});
