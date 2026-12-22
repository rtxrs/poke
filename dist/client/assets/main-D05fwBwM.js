import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const c=document.getElementById("loading-overlay"),o=document.getElementById("rankings-grid"),d=document.getElementById("modal-backdrop"),v=document.getElementById("modal-content"),l={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let i=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{i=!!(e.detail&&e.detail.enabled)});function b(){d&&d.open&&d.close()}function g(e,t){if(!e)return;const a=document.getElementById("main-appbar"),s=a?a.getBoundingClientRect().height:52,r=Math.ceil(s)+12,$=`calc(100vh - ${r+12}px)`;e.style.top=`${r}px`,e.style.bottom="12px",e.style.maxHeight=$,t&&(t.style.maxHeight=$)}function f(e){if(!d||!v)return;g(d,v),v.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=b),d.open||d.showModal()}d&&d.addEventListener("click",e=>{e.target===d&&b()});function x(e){let t=null,a=1/0;for(const s in l){const r=Math.abs(l[s]-e);r<a&&(a=r,t=s)}return t}function h(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function I(e){const t=[],a={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},s=(r,$,L)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${r}" style="border-radius: 4px;" title="${$}">${L}</span>`;return e.isShiny&&t.push(s("bg-amber fg-dark","Shiny",a.shiny)),e.isLucky?t.push(s("bg-yellow fg-dark","Lucky",a.lucky)):e.isTraded&&t.push(s("bg-cyan fg-white","Traded",a.traded)),e.isPerfect?t.push(s("bg-red fg-white","Hundo",a.perfect)):e.isZeroIv&&t.push(s("bg-gray fg-white","Nundo",a.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(s("bg-violet fg-white","Shadow",a.shadow)),e.pokemonDisplay?.alignment===2&&t.push(s("bg-lightCyan fg-dark","Purified",a.purified)),e.isLegendary&&t.push(s("bg-orange fg-white","Legendary",a.legendary)),e.isMythical&&t.push(s("bg-pink fg-white","Mythical",a.mythical)),t.join(" ")}function k(e){const t=(a,s)=>{if(!s||!s.value||s.value<=1)return"";const r=s.text?` <span class="fg-gray">(${s.text})</span>`:"";return`<tr><td>${a}${r}</td><td class="text-right text-bold">1 in ${Math.round(s.value).toLocaleString()}</td></tr>`};f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${i?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${I(e)}</div>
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
        `)}function y(e){const t=e.iv.attack,a=e.iv.defense,s=e.iv.stamina,r=x(e.cpm),$=(L,E)=>{const C=Math.round(E/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${L}</span>
                        <span class="text-bold">${E}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${E===15?"bg-red":"bg-amber"}" style="width: ${C}%;"></div>
                        </div>
                    </div>
                </div>
            `};f(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${i?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${I(e)}</div>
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
                        <div class="text-bold h5 m-0">${r}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${$("Attack",t)}
                ${$("Defense",a)}
                ${$("Stamina",s)}
            </div>
        `)}async function u(e){f(`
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
            `)}}function n(){f(`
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
        `)}function p(e){const t=e?.closest(".ranking-column");if(!t)return;const a=e.querySelectorAll("tr"),s=t.querySelector(".show-more-btn"),r=t.querySelector(".show-less-btn");a.length<=10?(s&&s.classList.add("d-none"),r&&r.classList.add("d-none")):(s&&s.classList.remove("d-none"),r&&r.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),s=await(await fetch("/api/check-auth-status")).json(),r=document.getElementById("main-title");s.loggedIn&&s.userId?(document.title=`Pokemon GO | #${s.userId}`,r&&(r.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:s.userId,publicId:s.publicId})}`)):(document.title="Pokemon GO | Dashboard",r&&(r.textContent="Pokémon GO Player Dashboard"));const $=document.getElementById("recent-players-body");$.innerHTML=t.recentPlayers.map((m,B)=>`
            <tr class="clickable-row c-pointer ${B>=10?"d-none":""}" data-player-id="${m.publicId}">
                <td>${renderPlayerBadge(m)}</td>
                <td>
                    ${m.buddy?`
                        <img src="${m.buddy.sprite}" alt="${m.buddy.name}" title="${m.buddy.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${i?`<span class="px-2 py-1 text-small" style="${h(m.buddy.typeColors)}">${m.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${m.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${m.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),p($);const L=document.getElementById("strongest-pokemon-body"),E=t.strongestPokemon;L.innerHTML=E.map((m,B)=>`
            <tr class="clickable-pokemon-row c-pointer ${B>=10?"d-none":""}" data-index="${B}">
                <td>${B+1}</td>
                <td>
                    <img src="${m.sprite}" alt="${m.name}" title="${m.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${i?`<span class="px-2 py-1 text-small" style="${h(m.typeColors)}">${m.name}</span>`:""}
                </td>
                <td><strong>${m.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:m.userId,publicId:m.ownerPublicId})}</td>
            </tr>
        `).join(""),p(L);const C=document.getElementById("rarest-pokemon-body"),M=t.rarestPokemon;C.innerHTML=M.map((m,B)=>`
            <tr class="clickable-rarity-row c-pointer ${B>=10?"d-none":""}" data-index="${B}">
                <td><strong>${B+1}</strong></td>
                <td>
                    <img src="${m.sprite}" alt="${m.name}" title="${m.name}" class="${i?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${i?`<span class="px-2 py-1 text-small" style="${h(m.typeColors)}">${m.name}</span>`:""}
                </td>
                <td>${I(m)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:m.userId,publicId:m.ownerPublicId})}</td>
            </tr>
        `).join(""),p(C),o.addEventListener("click",m=>{const B=m.target.closest(".clickable-row");if(B){const S=B.dataset.playerId;S&&u(S);return}const V=m.target.closest(".clickable-pokemon-row");if(V){const S=E[V.dataset.index];S&&y(S);return}const X=m.target.closest(".clickable-rarity-row");if(X){const S=M[X.dataset.index];S&&k(S)}}),c.classList.add("d-none"),o.classList.remove("d-none");const j=()=>{const m=document.getElementById("events-card"),B=document.getElementById("recent-card");window.innerWidth>=992?(o.style.height="calc(100vh - 96px)",o.style.minHeight="680px",m&&(m.style.flex="7 1 0"),B&&(B.style.flex="3 1 0")):(o.style.height="",o.style.minHeight="",m&&(m.style.flex=""),B&&(B.style.flex=""))};j(),window.addEventListener("resize",j);const F=document.querySelector(".info-btn");F&&F.addEventListener("click",m=>{m.stopPropagation(),n()})}catch(e){console.error("Failed to initialize public dashboard:",e),c.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let D=[],P=!1,R=null,O="chart";function H(){if(R){try{R.dispose()}catch{}R=null}}function W(c,o,d,v){const l=i=>w(i).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});c.innerHTML=`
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
                ${o.map(({event:i,isUpcoming:b})=>{const g=d[i.eventType]||d.default,f=b?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',x=A(b?i.start:i.end),h=b?`Starts in ${x}`:`Ends in ${x}`;return`
                        <tr class="c-pointer timeline-event-row" data-event-id="${i.eventID}">
                            <td>${f}</td>
                            <td class="text-bold">${i.name}</td>
                            <td class="d-none d-table-cell-md">
                                <span class="px-2 py-1 text-small fg-white" style="background-color: ${g}; border-radius: 4px;">${i.heading||i.eventType}</span>
                            </td>
                            <td class="d-none d-table-cell-md text-small">${l(i.start)} → ${l(i.end)}</td>
                            <td class="text-small text-bold">${h}</td>
                        </tr>
                    `}).join("")}
            </tbody>
        </table>
    `,c.querySelectorAll(".timeline-event-row").forEach(i=>{i.addEventListener("click",()=>{const b=i.getAttribute("data-event-id"),g=D.find(f=>f.eventID===b);g&&(v(),q(g,d[g.eventType]||d.default))})})}function _(c,o,d,v){H();const l=window.am4core,i=window.am4charts,b=window.am4plugins_timeline;if(!l||!i||!b||typeof b.SerpentineChart!="function"){c.innerHTML='<div class="p-3"><div class="remark warning mb-3">Interactive timeline chart could not be loaded. Showing chronological list instead.</div><div id="timeline-fallback-table"></div></div>';const h=document.getElementById("timeline-fallback-table");h&&W(h,o,d,v);return}const g=window.innerWidth<768,f=g?"min-height: 460px; height: 64vh;":"min-height: 500px; height: 62vh;";c.innerHTML=`
        <div class="px-3 pt-2 pb-1 text-small fg-gray d-flex flex-justify-between flex-align-center flex-wrap gap-1">
            <span>Tap or click any event bar for details. Drag the scrollbar to zoom.</span>
            <span>${o.length} events</span>
        </div>
        <div id="serpentine-chart-container" class="w-100" style="${f}"></div>
    `;const x=document.getElementById("serpentine-chart-container");x&&l.ready(()=>{if(!document.body.contains(x))return;H(),window.am4themes_dark&&l.useTheme(window.am4themes_dark),window.am4themes_animated&&l.useTheme(window.am4themes_animated);const h=l.create(x,b.SerpentineChart);R=h,h.curveContainer.padding(g?36:50,g?16:20,g?36:50,g?16:20),h.levelCount=g?2:4,h.yAxisRadius=l.percent(25),h.yAxisInnerRadius=l.percent(-25),h.maskBullets=!1,h.fontSize=g?10:11;const I=new Date,k=o.map(({event:s,isUpcoming:r})=>{const $=w(s.start),L=w(s.end),E=$<I?new Date(I):$;let C=L;C.getTime()<=E.getTime()+36e5&&(C=new Date(E.getTime()+36e5*6));const M=A(r?s.start:s.end),j=d[s.eventType]||d.default;return{track:s.heading||s.eventType||"Event",name:s.name,start:E,end:C,color:j,statusLabel:r?"Upcoming":"Ongoing",timerLabel:r?`Starts in ${M}`:`Ends in ${M}`,rawEvent:s}});k.push({track:""}),h.data=k;const y=h.yAxes.push(new i.CategoryAxis);y.dataFields.category="track",y.renderer.grid.template.disabled=!0,y.renderer.labels.template.disabled=g,y.renderer.labels.template.paddingRight=g?8:25,y.renderer.labels.template.fill=l.color("#dbdfe7"),y.renderer.minGridDistance=10,y.renderer.innerRadius=g?-36:-60,y.renderer.radius=g?36:60,y.cursorTooltipEnabled=!1;const u=h.xAxes.push(new i.DateAxis);u.min=I.getTime(),u.renderer.minGridDistance=g?60:70,u.baseInterval={count:1,timeUnit:"hour"},u.renderer.tooltipLocation=0,u.renderer.tooltipLocation2=0,u.startLocation=-.5,u.renderer.line.strokeDasharray="1,4",u.renderer.line.strokeOpacity=.6,u.tooltip.background.fillOpacity=.85,u.tooltip.background.cornerRadius=5,u.tooltip.label.fill=new l.InterfaceColorSet().getFor("alternativeBackground"),u.tooltip.label.paddingTop=7;const n=u.renderer.labels.template;n.verticalCenter="middle",n.fill=l.color("#dbdfe7"),n.fillOpacity=.85,n.background.fill=l.color("#1e1f22"),n.background.fillOpacity=1,n.padding(6,6,6,6),u.dateFormats.setKey("day","MMM d"),u.periodChangeDateFormats.setKey("day","MMM d");const p=h.series.push(new b.CurveColumnSeries);p.columns.template.height=l.percent(g?28:20),p.columns.template.tooltipText=`[bold]{name}[/]
{statusLabel} • {timerLabel}
[opacity:0.85]{track}[/]`,p.dataFields.openDateX="start",p.dataFields.dateX="end",p.dataFields.categoryY="track",p.columns.template.propertyFields.fill="color",p.columns.template.propertyFields.stroke="color",p.columns.template.strokeOpacity=0,p.columns.template.cursorOverStyle=l.MouseCursorStyle.pointer,p.tooltip.pointerOrientation="vertical",p.tooltip.label.wrap=!0,p.tooltip.label.maxWidth=g?220:300;const e=p.bullets.push(new i.CircleBullet);e.circle.radius=3,e.circle.strokeOpacity=0,e.propertyFields.fill="color",e.locationX=0;const t=p.bullets.push(new i.CircleBullet);if(t.circle.radius=3,t.circle.strokeOpacity=0,t.propertyFields.fill="color",t.locationX=1,p.columns.template.events.on("hit",s=>{const r=s.target.dataItem&&s.target.dataItem.dataContext;r&&r.rawEvent&&(v(),q(r.rawEvent,r.color))}),window.am4plugins_bullets&&typeof window.am4plugins_bullets.FlagBullet=="function"){const s=h.series.push(new b.CurveLineSeries);s.dataFields.dateX="eventDate",s.dataFields.categoryY="track",s.data=[{track:"",eventDate:I,letter:"NOW",description:"Current Time"}],s.strokeOpacity=0;const r=s.bullets.push(new window.am4plugins_bullets.FlagBullet);r.label.propertyFields.text="letter",r.label.fill=l.color("#1d1d1d"),r.label.fontWeight="bold",r.label.fontSize=g?9:10,r.background.fill=l.color("#ffc929"),r.background.stroke=l.color("#ffc929"),r.pole.stroke=l.color("#ffc929"),r.locationX=0,r.tooltipHTML="<b>{description}</b>"}const a=new b.CurveCursor;h.cursor=a,a.xAxis=u,a.yAxis=y,a.lineY.disabled=!0,a.lineX.strokeDasharray="1,4",a.lineX.strokeOpacity=1,h.scrollbarX=new l.Scrollbar,h.scrollbarX.align="center",h.scrollbarX.width=l.percent(85)})}function w(c){if(!c)return new Date;const o=c.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return o?new Date(parseInt(o[1],10),parseInt(o[2],10)-1,parseInt(o[3],10),parseInt(o[4],10),parseInt(o[5],10),parseInt(o[6],10)):new Date(c)}const T={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function A(c){const o=w(c).getTime()-new Date().getTime();if(o<=0)return"Soon";const d=Math.floor(o/(1e3*60*60*24)),v=Math.floor(o/(1e3*60*60)%24),l=Math.floor(o/1e3/60%60);return d>0?`${d}d ${v}h`:v>0?`${v}h ${l}m`:`${l}m`}async function z(){const c=document.getElementById("events-container");if(!c)return;const o="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const d=await fetch(o);if(!d.ok)throw new Error("Failed to fetch events");D=await d.json();const v=new Date,l=[],i=[];if(D.forEach(n=>{const p=w(n.start),e=w(n.end);v>=p&&v<=e?l.push(n):v<p&&i.push(n)}),i.sort((n,p)=>w(n.start)-w(p.start)),l.sort((n,p)=>w(n.end)-w(p.end)),l.length===0&&i.length===0){c.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let b=l,g=i;const f=5,x=l.length+i.length,h=x>f;!P&&h&&(l.length>=f?(b=l.slice(0,f),g=[]):(b=l,g=i.slice(0,f-l.length)));const I=(n,p)=>{const e=p?"Starts in":"Ends in",t=A(p?n.start:n.end),a=T[n.eventType]||T.default,s=p?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${n.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${a}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${n.name}">${n.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${s}" style="border-radius: 4px; white-space: nowrap;">${e} ${t}</span>
                </div>
            `};let k="";b.length>0&&(k+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',k+=b.map(n=>I(n,!1)).join("")),g.length>0&&(k+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',k+=g.map(n=>I(n,!0)).join("")),h&&(k+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${P?"Show Less":`Show All (${x})`}
                </button>
            `),c.innerHTML=k,c.querySelectorAll(".event-item").forEach(n=>{n.addEventListener("click",()=>{const p=n.getAttribute("data-event-id"),e=D.find(t=>t.eventID===p);e&&q(e,T[e.eventType]||T.default)})});const y=document.getElementById("toggle-events-btn");y&&(y.onclick=()=>{P=!P,z()});const u=document.getElementById("expand-events-btn");u&&(u.onclick=()=>{G(T)})}catch(d){console.error("Error loading events:",d),c.innerHTML='<div class="remark alert">Error loading events.</div>'}}function G(c){const o=document.getElementById("timeline-modal-backdrop"),d=document.getElementById("timeline-scroll-container"),v=document.getElementById("timeline-modal-close-btn"),l=document.getElementById("expand-events-btn");if(!o||!d||!v)return;const i=document.getElementById("main-appbar"),b=Math.ceil(i?i.getBoundingClientRect().height:52)+12,g=`calc(100vh - ${b+12}px)`;o.style.top=`${b}px`,o.style.bottom="12px",o.style.maxHeight=g;const f=document.getElementById("timeline-modal-content");f&&(f.style.maxHeight=g);const x=()=>{H(),o.open&&o.close(),l&&l.setAttribute("aria-expanded","false")};v.onclick=x,o.onclose=()=>H(),o.onclick=t=>{t.target===o&&x()};const h=new Date,I=[],k=[];D.forEach(t=>{const a=w(t.start),s=w(t.end);s<h||(a<=h&&s>=h?I.push(t):k.push(t))}),I.sort((t,a)=>w(t.end)-w(a.end)),k.sort((t,a)=>w(t.start)-w(a.start));const y=[...I.map(t=>({event:t,isUpcoming:!1})),...k.map(t=>({event:t,isUpcoming:!0}))],u=document.getElementById("timeline-view-chart"),n=document.getElementById("timeline-view-list"),p=()=>{const t=O==="chart";u&&(u.classList.toggle("bg-cobalt",t),u.classList.toggle("fg-white",t),u.classList.toggle("bg-steel",!t),u.classList.toggle("fg-dark",!t)),n&&(n.classList.toggle("bg-cobalt",!t),n.classList.toggle("fg-white",!t),n.classList.toggle("bg-steel",t),n.classList.toggle("fg-dark",t))},e=()=>{if(H(),p(),y.length===0){d.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';return}O==="chart"?_(d,y,c,x):W(d,y,c,x)};if(u){const t=()=>{O="chart",e()};u.onclick=t,u.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}}if(n){const t=()=>{O="list",e()};n.onclick=t,n.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())}}o.showModal(),l&&l.setAttribute("aria-expanded","true"),e()}function q(c,o){const d=document.getElementById("modal-backdrop"),v=document.getElementById("modal-content");if(!d||!v)return;const l=document.getElementById("main-appbar"),i=Math.ceil(l?l.getBoundingClientRect().height:52)+12,b=`calc(100vh - ${i+12}px)`;d.style.top=`${i}px`,d.style.bottom="12px",d.style.maxHeight=b,v.style.maxHeight=b;const g=localStorage.getItem("liteMode")==="enabled",f=new Date,x=w(c.start);w(c.end);const h=f<x?c.start:c.end,k=`${f<x?"Starts in:":"Ends in:"} ${A(h)}`,y=(e,t=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${e.image&&!g?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${e.name}</div>
                ${t||e.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let u="";const n=c.extraData||{};if(c.eventType==="pokemon-spotlight-hour"&&n.spotlight){const e=n.spotlight;u=`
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
        `}else if((c.eventType==="raid-battles"||c.eventType==="raid-hour"||c.eventType==="raid-day")&&n.raidbattles){const e=n.raidbattles,t=e.bosses||[],a=e.shinies||[];u=`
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
        `}else if(c.eventType==="community-day"&&n.communityday){const e=n.communityday,t=e.spawns||[],a=e.bonuses||[],s=e.shinies||[],r=e.bonusDisclaimers||[],$=e.specialresearch||[];u=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(L=>y(L)).join("")}</div></div>
                </div>`:""}
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${s.map(L=>y(L,!0)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${a.map(L=>`<li class="mb-1">${L.text}</li>`).join("")}
                        </ul>
                        ${r.length>0?`<div class="text-small fg-gray mt-2">${r.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${$.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${$.map(L=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${L.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${L.tasks.map(E=>`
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
        `}else{const e=n.generic?.hasSpawns,t=n.generic?.hasFieldResearchTasks;u=`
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
        `}v.innerHTML=`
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
            <div class="remark info mb-4">📅 ${k}</div>
            ${u}
            <div class="text-right mt-4">
                <a href="${c.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const p=document.getElementById("modal-close-btn");p&&(p.onclick=e=>{e.preventDefault(),d.close()}),d.onclick=e=>{e.target===d&&d.close()},d.showModal()}document.addEventListener("DOMContentLoaded",z);setInterval(z,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const c=document.getElementById("rankings-grid");c&&c.addEventListener("click",o=>{const d=o.target,v=d.closest(".ranking-column");if(!v)return;const l=v.querySelectorAll("tbody tr"),i=v.querySelector(".show-more-btn"),b=v.querySelector(".show-less-btn");d.closest(".show-more-btn")&&(l.forEach(g=>g.classList.remove("d-none")),i&&i.classList.add("d-none"),b&&b.classList.remove("d-none")),d.closest(".show-less-btn")&&(l.forEach((g,f)=>{f>=10&&g.classList.add("d-none")}),i&&i.classList.remove("d-none"),b&&b.classList.add("d-none"))})});
