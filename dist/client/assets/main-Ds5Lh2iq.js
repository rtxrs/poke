import"./loadHeader-B8fXzNgD.js";document.addEventListener("DOMContentLoaded",async()=>{const d=document.getElementById("loading-overlay"),o=document.getElementById("rankings-grid"),c=document.getElementById("modal-backdrop"),u=document.getElementById("modal-content"),b={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897};let m=localStorage.getItem("liteMode")==="enabled";window.addEventListener("litemode:changed",e=>{m=!!(e.detail&&e.detail.enabled)});function f(){c&&c.open&&c.close()}function p(e){if(!c||!u)return;u.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=f),c.open||c.showModal()}c&&c.addEventListener("click",e=>{e.target===c&&f()});function w(e){let t=null,n=1/0;for(const s in b){const g=Math.abs(b[s]-e);g<n&&(n=g,t=s)}return t}function k(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function v(e){const t=[],n={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},s=(g,L,B)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${g}" style="border-radius: 4px;" title="${L}">${B}</span>`;return e.isShiny&&t.push(s("bg-amber fg-dark","Shiny",n.shiny)),e.isLucky?t.push(s("bg-yellow fg-dark","Lucky",n.lucky)):e.isTraded&&t.push(s("bg-cyan fg-white","Traded",n.traded)),e.isPerfect?t.push(s("bg-red fg-white","Hundo",n.perfect)):e.isZeroIv&&t.push(s("bg-gray fg-white","Nundo",n.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(s("bg-violet fg-white","Shadow",n.shadow)),e.pokemonDisplay?.alignment===2&&t.push(s("bg-lightCyan fg-dark","Purified",n.purified)),e.isLegendary&&t.push(s("bg-orange fg-white","Legendary",n.legendary)),e.isMythical&&t.push(s("bg-pink fg-white","Mythical",n.mythical)),t.join(" ")}function r(e){const t=(n,s)=>{if(!s||!s.value||s.value<=1)return"";const g=s.text?` <span class="fg-gray">(${s.text})</span>`:"";return`<tr><td>${n}${g}</td><td class="text-right text-bold">1 in ${Math.round(s.value).toLocaleString()}</td></tr>`};p(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${m?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${v(e)}</div>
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
        `)}function h(e){const t=e.iv.attack,n=e.iv.defense,s=e.iv.stamina,g=w(e.cpm),L=(B,E)=>{const C=Math.round(E/15*100);return`
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${B}</span>
                        <span class="text-bold">${E}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${E===15?"bg-red":"bg-amber"}" style="width: ${C}%;"></div>
                        </div>
                    </div>
                </div>
            `};p(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${m?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${v(e)}</div>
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
                ${L("Attack",t)}
                ${L("Defense",n)}
                ${L("Stamina",s)}
            </div>
        `)}async function $(e){p(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const t=await fetch(`/api/player-detail/${e}`);if(!t.ok)throw new Error("Could not fetch player details.");const n=await t.json();p(`
                <div class="card-header d-flex flex-justify-between flex-align-center" style="flex-shrink: 0;">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({userId:n.userId,publicId:n.publicId})}</div>
                    <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 110px); overflow-y: auto;">
                    <div class="row mb-4">
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Total XP</div>
                                <div class="text-bold">${n.totalXp.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Caught</div>
                                <div class="text-bold">${n.pokemonCaught.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Walked</div>
                                <div class="text-bold">${n.kmWalked.toFixed(1)} km</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">PokéStops</div>
                                <div class="text-bold">${n.pokestopsVisited.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <h6 class="text-bold mb-3">Highlights</h6>
                    <div class="row" id="modal-pokemon-container">
                        ${n.highlights.map(s=>`
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${k(s.typeColors)}">
                                    ${s.sprite&&!m?`<img src="${s.sprite}" alt="${s.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
                                    <div class="text-bold text-small mt-1">${s.name}</div>
                                    <div class="text-small">CP ${s.cp}</div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `)}catch(t){console.error("Failed to open player modal:",t),p(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${t.message}</div>
                </div>
            `)}}function i(){p(`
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
        `)}function a(e){const t=e?.closest(".ranking-column");if(!t)return;const n=e.querySelectorAll("tr"),s=t.querySelector(".show-more-btn"),g=t.querySelector(".show-less-btn");n.length<=10?(s&&s.classList.add("d-none"),g&&g.classList.add("d-none")):(s&&s.classList.remove("d-none"),g&&g.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),s=await(await fetch("/api/check-auth-status")).json(),g=document.getElementById("main-title");s.loggedIn&&s.userId?(document.title=`Pokemon GO | #${s.userId}`,g&&(g.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:s.userId,publicId:s.publicId})}`)):(document.title="Pokemon GO | Dashboard",g&&(g.textContent="Pokémon GO Player Dashboard"));const L=document.getElementById("recent-players-body");L.innerHTML=t.recentPlayers.map((l,y)=>`
            <tr class="clickable-row c-pointer ${y>=10?"d-none":""}" data-player-id="${l.publicId}">
                <td>${renderPlayerBadge(l)}</td>
                <td>
                    ${l.buddy?`
                        <img src="${l.buddy.sprite}" alt="${l.buddy.name}" title="${l.buddy.name}" class="${m?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${m?`<span class="px-2 py-1 text-small" style="${k(l.buddy.typeColors)}">${l.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${l.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${l.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),a(L);const B=document.getElementById("strongest-pokemon-body"),E=t.strongestPokemon;B.innerHTML=E.map((l,y)=>`
            <tr class="clickable-pokemon-row c-pointer ${y>=10?"d-none":""}" data-index="${y}">
                <td>${y+1}</td>
                <td>
                    <img src="${l.sprite}" alt="${l.name}" title="${l.name}" class="${m?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${m?`<span class="px-2 py-1 text-small" style="${k(l.typeColors)}">${l.name}</span>`:""}
                </td>
                <td><strong>${l.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:l.userId,publicId:l.ownerPublicId})}</td>
            </tr>
        `).join(""),a(B);const C=document.getElementById("rarest-pokemon-body"),P=t.rarestPokemon;C.innerHTML=P.map((l,y)=>`
            <tr class="clickable-rarity-row c-pointer ${y>=10?"d-none":""}" data-index="${y}">
                <td><strong>${y+1}</strong></td>
                <td>
                    <img src="${l.sprite}" alt="${l.name}" title="${l.name}" class="${m?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${m?`<span class="px-2 py-1 text-small" style="${k(l.typeColors)}">${l.name}</span>`:""}
                </td>
                <td>${v(l)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:l.userId,publicId:l.ownerPublicId})}</td>
            </tr>
        `).join(""),a(C),o.addEventListener("click",l=>{const y=l.target.closest(".clickable-row");if(y){const I=y.dataset.playerId;I&&$(I);return}const A=l.target.closest(".clickable-pokemon-row");if(A){const I=E[A.dataset.index];I&&h(I);return}const z=l.target.closest(".clickable-rarity-row");if(z){const I=P[z.dataset.index];I&&r(I)}}),d.classList.add("d-none"),o.classList.remove("d-none");const H=()=>{const l=document.getElementById("events-card"),y=document.getElementById("recent-card");window.innerWidth>=992?(o.style.height="calc(100vh - 96px)",o.style.minHeight="680px",l&&(l.style.flex="7 1 0"),y&&(y.style.flex="3 1 0")):(o.style.height="",o.style.minHeight="",l&&(l.style.flex=""),y&&(y.style.flex=""))};H(),window.addEventListener("resize",H);const R=document.querySelector(".info-btn");R&&R.addEventListener("click",l=>{l.stopPropagation(),i()})}catch(e){console.error("Failed to initialize public dashboard:",e),d.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let S=[],T=!1;function x(d){if(!d)return new Date;const o=d.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return o?new Date(parseInt(o[1],10),parseInt(o[2],10)-1,parseInt(o[3],10),parseInt(o[4],10),parseInt(o[5],10),parseInt(o[6],10)):new Date(d)}const M={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function j(d){const o=x(d).getTime()-new Date().getTime();if(o<=0)return"Soon";const c=Math.floor(o/(1e3*60*60*24)),u=Math.floor(o/(1e3*60*60)%24),b=Math.floor(o/1e3/60%60);return c>0?`${c}d ${u}h`:u>0?`${u}h ${b}m`:`${b}m`}async function D(){const d=document.getElementById("events-container");if(!d)return;const o="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const c=await fetch(o);if(!c.ok)throw new Error("Failed to fetch events");S=await c.json();const u=new Date,b=[],m=[];if(S.forEach(a=>{const e=x(a.start),t=x(a.end);u>=e&&u<=t?b.push(a):u<e&&m.push(a)}),m.sort((a,e)=>x(a.start)-x(e.start)),b.sort((a,e)=>x(a.end)-x(e.end)),b.length===0&&m.length===0){d.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let f=b,p=m;const w=5,k=b.length+m.length,v=k>w;!T&&v&&(b.length>=w?(f=b.slice(0,w),p=[]):(f=b,p=m.slice(0,w-b.length)));const r=(a,e)=>{const t=e?"Starts in":"Ends in",n=j(e?a.start:a.end),s=M[a.eventType]||M.default,g=e?"bg-blue fg-white":"bg-green fg-dark text-bold";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${a.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${s}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${a.name}">${a.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${g}" style="border-radius: 4px; white-space: nowrap;">${t} ${n}</span>
                </div>
            `};let h="";f.length>0&&(h+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',h+=f.map(a=>r(a,!1)).join("")),p.length>0&&(h+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',h+=p.map(a=>r(a,!0)).join("")),v&&(h+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${T?"Show Less":`Show All (${k})`}
                </button>
            `),d.innerHTML=h,d.querySelectorAll(".event-item").forEach(a=>{a.addEventListener("click",()=>{const e=a.getAttribute("data-event-id"),t=S.find(n=>n.eventID===e);t&&O(t,M[t.eventType]||M.default)})});const $=document.getElementById("toggle-events-btn");$&&($.onclick=()=>{T=!T,D()});const i=document.getElementById("expand-events-btn");i&&(i.onclick=()=>{q(M)})}catch(c){console.error("Error loading events:",c),d.innerHTML='<div class="remark alert">Error loading events.</div>'}}function q(d){const o=document.getElementById("timeline-modal-backdrop"),c=document.getElementById("timeline-scroll-container"),u=document.getElementById("timeline-modal-close-btn"),b=document.getElementById("expand-events-btn");if(!o||!c||!u)return;const m=()=>{o.open&&o.close(),b&&b.setAttribute("aria-expanded","false")};u.onclick=m,o.onclick=v=>{v.target===o&&m()};const f=new Date,p=[],w=[];S.forEach(v=>{const r=x(v.start),h=x(v.end);h<f||(r<=f&&h>=f?p.push(v):w.push(v))}),p.sort((v,r)=>x(v.end)-x(r.end)),w.sort((v,r)=>x(v.start)-x(r.start));const k=[...p.map(v=>({event:v,isUpcoming:!1})),...w.map(v=>({event:v,isUpcoming:!0}))];if(k.length===0)c.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';else{const v=r=>x(r).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});c.innerHTML=`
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
                    ${k.map(({event:r,isUpcoming:h})=>{const $=d[r.eventType]||d.default,i=h?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-dark text-bold" style="border-radius: 4px;">Ongoing</span>',a=j(h?r.start:r.end),e=h?`Starts in ${a}`:`Ends in ${a}`;return`
                            <tr class="c-pointer timeline-event-row" data-event-id="${r.eventID}">
                                <td>${i}</td>
                                <td class="text-bold">${r.name}</td>
                                <td class="d-none d-table-cell-md">
                                    <span class="px-2 py-1 text-small fg-white" style="background-color: ${$}; border-radius: 4px;">${r.heading||r.eventType}</span>
                                </td>
                                <td class="d-none d-table-cell-md text-small">${v(r.start)} → ${v(r.end)}</td>
                                <td class="text-small text-bold">${e}</td>
                            </tr>
                        `}).join("")}
                </tbody>
            </table>
        `,c.querySelectorAll(".timeline-event-row").forEach(r=>{r.addEventListener("click",()=>{const h=r.getAttribute("data-event-id"),$=S.find(i=>i.eventID===h);$&&(m(),O($,d[$.eventType]||d.default))})})}o.showModal(),b&&b.setAttribute("aria-expanded","true")}function O(d,o){const c=document.getElementById("modal-backdrop"),u=document.getElementById("modal-content");if(!c||!u)return;const b=localStorage.getItem("liteMode")==="enabled",m=new Date,f=x(d.start);x(d.end);const p=m<f?d.start:d.end,k=`${m<f?"Starts in:":"Ends in:"} ${j(p)}`,v=(i,a=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${i.image&&!b?`<img src="${i.image}" alt="${i.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${i.name}</div>
                ${a||i.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let r="";const h=d.extraData||{};if(d.eventType==="pokemon-spotlight-hour"&&h.spotlight){const i=h.spotlight;r=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${i.image&&!b?`<img src="${i.image}" alt="${i.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
                            <div class="text-bold mt-2">${i.name} ${i.canBeShiny?"✨":""}</div>
                        </div>
                    </div>
                </div>
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                        <div class="card-content d-block p-3">
                            <div class="remark info m-0">🎁 ${i.bonus||"No Extra Bonus"}</div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if((d.eventType==="raid-battles"||d.eventType==="raid-hour"||d.eventType==="raid-day")&&h.raidbattles){const i=h.raidbattles,a=i.bosses||[],e=i.shinies||[];r=`
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(t=>v(t)).join("")}</div></div>
                </div>`:""}
            ${e.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${e.map(t=>v(t,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(d.eventType==="community-day"&&h.communityday){const i=h.communityday,a=i.spawns||[],e=i.bonuses||[],t=i.shinies||[],n=i.bonusDisclaimers||[],s=i.specialresearch||[];r=`
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(g=>v(g)).join("")}</div></div>
                </div>`:""}
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(g=>v(g,!0)).join("")}</div></div>
                </div>`:""}
            ${e.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${e.map(g=>`<li class="mb-1">${g.text}</li>`).join("")}
                        </ul>
                        ${n.length>0?`<div class="text-small fg-gray mt-2">${n.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${s.map(g=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${g.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${g.tasks.map(L=>`
                                            <tr>
                                                <td>${L.text}</td>
                                                <td class="text-right text-small text-bold">${L.reward.text}</td>
                                            </tr>
                                        `).join("")}
                                    </tbody>
                                </table>
                            </div>
                        `).join("")}
                    </div>
                </div>`:""}
        `}else{const i=h.generic?.hasSpawns,a=h.generic?.hasFieldResearchTasks;r=`
            <div class="card w-100 mb-3">
                <div class="card-content d-block p-4 text-center">
                    <p class="mb-3">Standard Event details and timers are active.</p>
                    <div class="d-flex flex-justify-center flex-wrap gap-2">
                        <span class="px-3 py-1 text-small ${i?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${i?"✅ Wild Spawns Active":"❌ No Special Spawns"}
                        </span>
                        <span class="px-3 py-1 text-small ${a?"bg-green fg-dark text-bold":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${a?"✅ Field Research Available":"❌ No Special Research Tasks"}
                        </span>
                    </div>
                </div>
            </div>
        `}u.innerHTML=`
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
            <div class="remark info mb-4">📅 ${k}</div>
            ${r}
            <div class="text-right mt-4">
                <a href="${d.link}" target="_blank" rel="noopener" class="button bg-cobalt fg-white" style="min-height: 36px;">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const $=document.getElementById("modal-close-btn");$&&($.onclick=i=>{i.preventDefault(),c.close()}),c.onclick=i=>{i.target===c&&c.close()},c.showModal()}document.addEventListener("DOMContentLoaded",D);setInterval(D,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const d=document.getElementById("rankings-grid");d&&d.addEventListener("click",o=>{const c=o.target,u=c.closest(".ranking-column");if(!u)return;const b=u.querySelectorAll("tbody tr"),m=u.querySelector(".show-more-btn"),f=u.querySelector(".show-less-btn");c.closest(".show-more-btn")&&(b.forEach(p=>p.classList.remove("d-none")),m&&m.classList.add("d-none"),f&&f.classList.remove("d-none")),c.closest(".show-less-btn")&&(b.forEach((p,w)=>{w>=10&&p.classList.add("d-none")}),m&&m.classList.remove("d-none"),f&&f.classList.add("d-none"))})});
