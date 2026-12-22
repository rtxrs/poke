import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const d=document.getElementById("loading-overlay"),o=document.getElementById("rankings-grid"),i=document.getElementById("modal-backdrop"),h=document.getElementById("modal-content"),v={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let c=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{c=!!(e.detail&&e.detail.enabled)});function u(){i&&i.open&&i.close()}function f(e,t){if(!e)return;const l=document.getElementById("main-appbar"),a=l?l.getBoundingClientRect().height:52,g=Math.ceil(a)+12,$=`calc(100vh - ${g+12}px)`;e.style.top=`${g}px`,e.style.bottom="12px",e.style.maxHeight=$,t&&(t.style.maxHeight=$)}function b(e){if(!i||!h)return;f(i,h),h.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=u),i.open||i.showModal()}i&&i.addEventListener("click",e=>{e.target===i&&u()});function I(e){let t=null,l=1/0;for(const a in v){const g=Math.abs(v[a]-e);g<l&&(l=g,t=a)}return t}function k(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function B(e){const t=[],l={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},a=(g,$,x)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${g}" style="border-radius: 4px;" title="${$}">${x}</span>`;return e.isShiny&&t.push(a("bg-amber fg-dark","Shiny",l.shiny)),e.isLucky?t.push(a("bg-yellow fg-dark","Lucky",l.lucky)):e.isTraded&&t.push(a("bg-cyan fg-white","Traded",l.traded)),e.isPerfect?t.push(a("bg-red fg-white","Hundo",l.perfect)):e.isZeroIv&&t.push(a("bg-gray fg-white","Nundo",l.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(a("bg-violet fg-white","Shadow",l.shadow)),e.pokemonDisplay?.alignment===2&&t.push(a("bg-lightCyan fg-dark","Purified",l.purified)),e.isLegendary&&t.push(a("bg-orange fg-white","Legendary",l.legendary)),e.isMythical&&t.push(a("bg-pink fg-white","Mythical",l.mythical)),t.join(" ")}function w(e){const t=(l,a)=>{if(!a||!a.value||a.value<=1)return"";const g=a.text?` <span class="fg-gray">(${a.text})</span>`:"";return`<tr><td>${l}${g}</td><td class="text-right text-bold">1 in ${Math.round(a.value).toLocaleString()}</td></tr>`};b(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${c?"d-none":""}">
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
        `)}function L(e){const t=e.iv.attack,l=e.iv.defense,a=e.iv.stamina,g=I(e.cpm),$=(x,E)=>{const T=Math.round(E/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${x}</span>
                        <span class="text-bold">${E}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${E===15?"bg-red":"bg-amber"}" style="width: ${T}%;"></div>
                        </div>
                    </div>
                </div>
            `};b(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${c?"d-none":""}">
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
                        <div class="text-bold h5 m-0">${g}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${$("Attack",t)}
                ${$("Defense",l)}
                ${$("Stamina",a)}
            </div>
        `)}async function r(e){b(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const t=await fetch(`/api/player-detail/${e}`);if(!t.ok)throw new Error("Could not fetch player details.");const l=await t.json();b(`
                <div class="card-header d-flex flex-justify-between flex-align-center" style="flex-shrink: 0;">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({userId:l.userId,publicId:l.publicId})}</div>
                    <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 110px); overflow-y: auto;">
                    <div class="row mb-4">
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Total XP</div>
                                <div class="text-bold">${l.totalXp.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Caught</div>
                                <div class="text-bold">${l.pokemonCaught.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Walked</div>
                                <div class="text-bold">${l.kmWalked.toFixed(1)} km</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">PokéStops</div>
                                <div class="text-bold">${l.pokestopsVisited.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <h6 class="text-bold mb-3">Highlights</h6>
                    <div class="row" id="modal-pokemon-container">
                        ${l.highlights.map(a=>`
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${k(a.typeColors)}">
                                    ${a.sprite&&!c?`<img src="${a.sprite}" alt="${a.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${a.name}</div>
                                    <div class="text-small">CP ${a.cp}</div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `)}catch(t){console.error("Failed to open player modal:",t),b(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${t.message}</div>
                </div>
            `)}}function s(){b(`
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
        `)}function m(e){const t=e?.closest(".ranking-column");if(!t)return;const l=e.querySelectorAll("tr"),a=t.querySelector(".show-more-btn"),g=t.querySelector(".show-less-btn");l.length<=10?(a&&a.classList.add("d-none"),g&&g.classList.add("d-none")):(a&&a.classList.remove("d-none"),g&&g.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),a=await(await fetch("/api/check-auth-status")).json(),g=document.getElementById("main-title");a.loggedIn&&a.userId?(document.title=`Pokemon GO | #${a.userId}`,g&&(g.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:a.userId,publicId:a.publicId})}`)):(document.title="Pokemon GO | Dashboard",g&&(g.textContent="Pokémon GO Player Dashboard"));const $=document.getElementById("recent-players-body");$.innerHTML=t.recentPlayers.map((n,p)=>`
            <tr class="clickable-row c-pointer ${p>=10?"d-none":""}" data-player-id="${n.publicId}">
                <td>${renderPlayerBadge(n)}</td>
                <td>
                    ${n.buddy?`
                        <img src="${n.buddy.sprite}" alt="${n.buddy.name}" title="${n.buddy.name}" class="${c?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${c?`<span class="px-2 py-1 text-small" style="${k(n.buddy.typeColors)}">${n.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${n.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${n.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),m($);const x=document.getElementById("strongest-pokemon-body"),E=t.strongestPokemon;x.innerHTML=E.map((n,p)=>`
            <tr class="clickable-pokemon-row c-pointer ${p>=10?"d-none":""}" data-index="${p}">
                <td>${p+1}</td>
                <td>
                    <img src="${n.sprite}" alt="${n.name}" title="${n.name}" class="${c?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${c?`<span class="px-2 py-1 text-small" style="${k(n.typeColors)}">${n.name}</span>`:""}
                </td>
                <td><strong>${n.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:n.userId,publicId:n.ownerPublicId})}</td>
            </tr>
        `).join(""),m(x);const T=document.getElementById("rarest-pokemon-body"),j=t.rarestPokemon;T.innerHTML=j.map((n,p)=>`
            <tr class="clickable-rarity-row c-pointer ${p>=10?"d-none":""}" data-index="${p}">
                <td><strong>${p+1}</strong></td>
                <td>
                    <img src="${n.sprite}" alt="${n.name}" title="${n.name}" class="${c?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${c?`<span class="px-2 py-1 text-small" style="${k(n.typeColors)}">${n.name}</span>`:""}
                </td>
                <td>${B(n)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:n.userId,publicId:n.ownerPublicId})}</td>
            </tr>
        `).join(""),m(T),o.addEventListener("click",n=>{const p=n.target.closest(".clickable-row");if(p){const M=p.dataset.playerId;M&&r(M);return}const A=n.target.closest(".clickable-pokemon-row");if(A){const M=E[A.dataset.index];M&&L(M);return}const z=n.target.closest(".clickable-rarity-row");if(z){const M=j[z.dataset.index];M&&w(M)}}),d.classList.add("d-none"),o.classList.remove("d-none");const R=()=>{const n=document.getElementById("events-card"),p=document.getElementById("recent-card");window.innerWidth>=992?(o.style.height="calc(100vh - 96px)",o.style.minHeight="680px",n&&(n.style.flex="7 1 0"),p&&(p.style.flex="3 1 0")):(o.style.height="",o.style.minHeight="",n&&(n.style.flex=""),p&&(p.style.flex=""))};R(),window.addEventListener("resize",R);const O=document.querySelector(".info-btn");O&&O.addEventListener("click",n=>{n.stopPropagation(),s()})}catch(e){console.error("Failed to initialize public dashboard:",e),d.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let S=[],P=!1;function y(d){if(!d)return new Date;const o=d.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return o?new Date(parseInt(o[1],10),parseInt(o[2],10)-1,parseInt(o[3],10),parseInt(o[4],10),parseInt(o[5],10),parseInt(o[6],10)):new Date(d)}const C={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function D(d){const o=y(d).getTime()-new Date().getTime();if(o<=0)return"Soon";const i=Math.floor(o/(1e3*60*60*24)),h=Math.floor(o/(1e3*60*60)%24),v=Math.floor(o/1e3/60%60);return i>0?`${i}d ${h}h`:h>0?`${h}h ${v}m`:`${v}m`}async function H(){const d=document.getElementById("events-container");if(!d)return;const o="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const i=await fetch(o);if(!i.ok)throw new Error("Failed to fetch events");S=await i.json();const h=new Date,v=[],c=[];if(S.forEach(s=>{const m=y(s.start),e=y(s.end);h>=m&&h<=e?v.push(s):h<m&&c.push(s)}),c.sort((s,m)=>y(s.start)-y(m.start)),v.sort((s,m)=>y(s.end)-y(m.end)),v.length===0&&c.length===0){d.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let u=v,f=c;const b=5,I=v.length+c.length,k=I>b;!P&&k&&(v.length>=b?(u=v.slice(0,b),f=[]):(u=v,f=c.slice(0,b-v.length)));const B=(s,m)=>{const e=m?"Starts in":"Ends in",t=D(m?s.start:s.end),l=C[s.eventType]||C.default,a=m?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${s.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${l}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${s.name}">${s.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${a}" style="border-radius: 4px; white-space: nowrap;">${e} ${t}</span>
                </div>
            `};let w="";u.length>0&&(w+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',w+=u.map(s=>B(s,!1)).join("")),f.length>0&&(w+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',w+=f.map(s=>B(s,!0)).join("")),k&&(w+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${P?"Show Less":`Show All (${I})`}
                </button>
            `),d.innerHTML=w,d.querySelectorAll(".event-item").forEach(s=>{s.addEventListener("click",()=>{const m=s.getAttribute("data-event-id"),e=S.find(t=>t.eventID===m);e&&q(e,C[e.eventType]||C.default)})});const L=document.getElementById("toggle-events-btn");L&&(L.onclick=()=>{P=!P,H()});const r=document.getElementById("expand-events-btn");r&&(r.onclick=()=>{F(C)})}catch(i){console.error("Error loading events:",i),d.innerHTML='<div class="remark alert">Error loading events.</div>'}}function F(d){const o=document.getElementById("timeline-modal-backdrop"),i=document.getElementById("timeline-scroll-container"),h=document.getElementById("timeline-modal-close-btn"),v=document.getElementById("expand-events-btn");if(!o||!i||!h)return;const c=document.getElementById("main-appbar"),u=Math.ceil(c?c.getBoundingClientRect().height:52)+12,f=`calc(100vh - ${u+12}px)`;o.style.top=`${u}px`,o.style.bottom="12px",o.style.maxHeight=f;const b=document.getElementById("timeline-modal-content");b&&(b.style.maxHeight=f);const I=()=>{o.open&&o.close(),v&&v.setAttribute("aria-expanded","false")};h.onclick=I,o.onclick=r=>{r.target===o&&I()};const k=new Date,B=[],w=[];S.forEach(r=>{const s=y(r.start),m=y(r.end);m<k||(s<=k&&m>=k?B.push(r):w.push(r))}),B.sort((r,s)=>y(r.end)-y(s.end)),w.sort((r,s)=>y(r.start)-y(s.start));const L=[...B.map(r=>({event:r,isUpcoming:!1})),...w.map(r=>({event:r,isUpcoming:!0}))];if(L.length===0)i.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';else{const r=s=>y(s).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});i.innerHTML=`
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
                    ${L.map(({event:s,isUpcoming:m})=>{const e=d[s.eventType]||d.default,t=m?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',l=D(m?s.start:s.end),a=m?`Starts in ${l}`:`Ends in ${l}`;return`
                            <tr class="c-pointer timeline-event-row" data-event-id="${s.eventID}">
                                <td>${t}</td>
                                <td class="text-bold">${s.name}</td>
                                <td class="d-none d-table-cell-md">
                                    <span class="px-2 py-1 text-small fg-white" style="background-color: ${e}; border-radius: 4px;">${s.heading||s.eventType}</span>
                                </td>
                                <td class="d-none d-table-cell-md text-small">${r(s.start)} → ${r(s.end)}</td>
                                <td class="text-small text-bold">${a}</td>
                            </tr>
                        `}).join("")}
                </tbody>
            </table>
        `,i.querySelectorAll(".timeline-event-row").forEach(s=>{s.addEventListener("click",()=>{const m=s.getAttribute("data-event-id"),e=S.find(t=>t.eventID===m);e&&(I(),q(e,d[e.eventType]||d.default))})})}o.showModal(),v&&v.setAttribute("aria-expanded","true")}function q(d,o){const i=document.getElementById("modal-backdrop"),h=document.getElementById("modal-content");if(!i||!h)return;const v=document.getElementById("main-appbar"),c=Math.ceil(v?v.getBoundingClientRect().height:52)+12,u=`calc(100vh - ${c+12}px)`;i.style.top=`${c}px`,i.style.bottom="12px",i.style.maxHeight=u,h.style.maxHeight=u;const f=localStorage.getItem("liteMode")==="enabled",b=new Date,I=y(d.start);y(d.end);const k=b<I?d.start:d.end,w=`${b<I?"Starts in:":"Ends in:"} ${D(k)}`,L=(e,t=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${e.image&&!f?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${e.name}</div>
                ${t||e.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let r="";const s=d.extraData||{};if(d.eventType==="pokemon-spotlight-hour"&&s.spotlight){const e=s.spotlight;r=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${e.image&&!f?`<img src="${e.image}" alt="${e.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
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
        `}else if((d.eventType==="raid-battles"||d.eventType==="raid-hour"||d.eventType==="raid-day")&&s.raidbattles){const e=s.raidbattles,t=e.bosses||[],l=e.shinies||[];r=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(a=>L(a)).join("")}</div></div>
                </div>`:""}
            ${l.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${l.map(a=>L(a,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(d.eventType==="community-day"&&s.communityday){const e=s.communityday,t=e.spawns||[],l=e.bonuses||[],a=e.shinies||[],g=e.bonusDisclaimers||[],$=e.specialresearch||[];r=`
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(x=>L(x)).join("")}</div></div>
                </div>`:""}
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(x=>L(x,!0)).join("")}</div></div>
                </div>`:""}
            ${l.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${l.map(x=>`<li class="mb-1">${x.text}</li>`).join("")}
                        </ul>
                        ${g.length>0?`<div class="text-small fg-gray mt-2">${g.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${$.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${$.map(x=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${x.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${x.tasks.map(E=>`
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
        `}else{const e=s.generic?.hasSpawns,t=s.generic?.hasFieldResearchTasks;r=`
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
        `}h.innerHTML=`
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${o}; flex-shrink: 0;">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${o}; border-radius: 4px;">${d.heading}</span>
                <div class="text-bold h5 m-0">${d.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 140px); overflow-y: auto;">
            <div class="remark info mb-4">📅 ${w}</div>
            ${r}
            <div class="text-right mt-4">
                <a href="${d.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const m=document.getElementById("modal-close-btn");m&&(m.onclick=e=>{e.preventDefault(),i.close()}),i.onclick=e=>{e.target===i&&i.close()},i.showModal()}document.addEventListener("DOMContentLoaded",H);setInterval(H,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const d=document.getElementById("rankings-grid");d&&d.addEventListener("click",o=>{const i=o.target,h=i.closest(".ranking-column");if(!h)return;const v=h.querySelectorAll("tbody tr"),c=h.querySelector(".show-more-btn"),u=h.querySelector(".show-less-btn");i.closest(".show-more-btn")&&(v.forEach(f=>f.classList.remove("d-none")),c&&c.classList.add("d-none"),u&&u.classList.remove("d-none")),i.closest(".show-less-btn")&&(v.forEach((f,b)=>{b>=10&&f.classList.add("d-none")}),c&&c.classList.remove("d-none"),u&&u.classList.add("d-none"))})});
