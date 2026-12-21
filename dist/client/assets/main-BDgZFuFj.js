import"./loadHeader-Jf0om8dg.js";document.addEventListener("DOMContentLoaded",async()=>{const i=document.getElementById("loading-overlay"),r=document.getElementById("rankings-grid"),o=document.getElementById("modal-backdrop"),h=document.getElementById("modal-content"),g={1:.094,1.5:.1351374318,2:.16639787,2.5:.192650919,3:.21573247,3.5:.2365726613,4:.25572005,4.5:.2735303812,5:.29024988,5.5:.3060573775,6:.3210876,6.5:.3354450362,7:.34921268,7.5:.3624577511,8:.3752356,8.5:.387592416,9:.39956728,9.5:.4111935514,10:.4225,10.5:.4329264091,11:.44310755,11.5:.4530599591,12:.4627984,12.5:.472336093,13:.48168495,13.5:.4908558003,14:.49985844,14.5:.508701765,15:.51739395,15.5:.5259425113,16:.5343543,16.5:.5426357375,17:.5507927,17.5:.5588305862,18:.5667545,18.5:.5745691333,19:.5822789,19.5:.5898879072,20:.5974,20.5:.6048236651,21:.6121573,21.5:.6194041216,22:.6265671,22.5:.6336491432,23:.64065295,23.5:.6475809666,24:.65443563,24.5:.6612192524,25:.667934,25.5:.6745818959,26:.6811649,26.5:.6876849038,27:.69414365,27.5:.70054287,28:.7068842,28.5:.7131691091,29:.7193991,29.5:.7255756136,30:.7317,30.5:.7377694897,31:.7437366,31.5:.749609799,32:.7553897,32.5:.761080073,33:.7666845,33.5:.772199568,34:.7776309,34.5:.782983635,35:.7882599,35.5:.793460966,36:.7985881,36.5:.803645071,37:.8086304,37.5:.813544863,38:.8183946,38.5:.823179625,39:.7846369743347168,39.5:.7874736085132754,40:.7903000116348267,40.5:.792803968023538,41:.7953000068664551,41.5:.7978038983716224,42:.8003000020980835,42.5:.8028038718775964,43:.8052999973297119,43.5:.8078038508470536,44:.8102999925613403,44.5:.812803835179168,45:.8152999877929688,45.5:.8178037928037928,46:.8203000020980835,46.5:.822803776019539,47:.82530000925064,47.5:.827803755931569,48:.830300023555755,48.5:.832803729034748,49:.835300018787384,49.5:.837803755931569,50:.840300023555755,50.5:.842803729034748,51:.845300018787384,51.5:.847803702398935,52:.850300014019012,52.5:.852803676019539,53:.85530000925064,53.5:.857803649892077,54:.860300004482269,54.5:.862803624012168,55:.865299999713897},b=localStorage.getItem("liteMode")==="enabled";function f(){o&&o.open&&o.close()}function p(e){if(!o||!h)return;h.innerHTML=e;const t=document.getElementById("modal-close-btn");t&&(t.onclick=f),o.open||o.showModal()}o&&o.addEventListener("click",e=>{e.target===o&&f()});function x(e){let t=null,n=1/0;for(const s in g){const v=Math.abs(g[s]-e);v<n&&(n=v,t=s)}return t}function $(e){return!e||e.length===0?"":`background: ${e.length===1?e[0]:`linear-gradient(135deg, ${e[0]} 30%, ${e[1]} 70%)`};`}function m(e){const t=[],n={shiny:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>',lucky:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>',traded:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>',zeroIv:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',perfect:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>',shadow:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>',purified:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',legendary:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>',mythical:'<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>'},s=(v,L,B)=>`<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${v}" style="border-radius: 4px;" title="${L}">${B}</span>`;return e.isShiny&&t.push(s("bg-amber fg-dark","Shiny",n.shiny)),e.isLucky?t.push(s("bg-yellow fg-dark","Lucky",n.lucky)):e.isTraded&&t.push(s("bg-cyan fg-white","Traded",n.traded)),e.isPerfect?t.push(s("bg-red fg-white","Hundo",n.perfect)):e.isZeroIv&&t.push(s("bg-gray fg-white","Nundo",n.zeroIv)),e.pokemonDisplay?.alignment===1&&t.push(s("bg-violet fg-white","Shadow",n.shadow)),e.pokemonDisplay?.alignment===2&&t.push(s("bg-lightCyan fg-dark","Purified",n.purified)),e.isLegendary&&t.push(s("bg-orange fg-white","Legendary",n.legendary)),e.isMythical&&t.push(s("bg-pink fg-white","Mythical",n.mythical)),t.join(" ")}function c(e){const t=(n,s)=>{if(!s||!s.value||s.value<=1)return"";const v=s.text?` <span class="fg-gray">(${s.text})</span>`:"";return`<tr><td>${n}${v}</td><td class="text-right text-bold">1 in ${Math.round(s.value).toLocaleString()}</td></tr>`};p(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${b?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${m(e)}</div>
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
        `)}function u(e){const t=e.iv.attack,n=e.iv.defense,s=e.iv.stamina,v=x(e.cpm),L=(B,E)=>{const C=Math.round(E/15*100);return`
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
                    <img src="${e.sprite}" alt="${e.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${b?"d-none":""}">
                    <div>
                        <div class="text-bold h5 m-0">${e.name}</div>
                        <div>${m(e)}</div>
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
                ${L("Defense",n)}
                ${L("Stamina",s)}
            </div>
        `)}async function w(e){p(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);try{const t=await fetch(`/api/player-detail/${e}`);if(!t.ok)throw new Error("Could not fetch player details.");const n=await t.json();p(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({userId:n.userId,publicId:n.publicId})}</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="max-height: 75vh; overflow-y: auto;">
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
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${$(s.typeColors)}">
                                    ${s.sprite&&!b?`<img src="${s.sprite}" alt="${s.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">`:""}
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
            `)}}function l(){p(`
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
        `)}function a(e){const t=e?.closest(".ranking-column");if(!t)return;const n=e.querySelectorAll("tr"),s=t.querySelector(".show-more-btn"),v=t.querySelector(".show-less-btn");n.length<=10?(s&&s.classList.add("d-none"),v&&v.classList.add("d-none")):(s&&s.classList.remove("d-none"),v&&v.classList.add("d-none"))}try{const e=await fetch("/api/rankings");if(!e.ok)throw new Error("Failed to load rankings from the server.");const t=await e.json(),s=await(await fetch("/api/check-auth-status")).json(),v=document.getElementById("main-title");s.loggedIn&&s.userId?(document.title=`Pokemon GO | #${s.userId}`,v&&(v.innerHTML=`Pokémon GO Player Dashboard | ${renderPlayerBadge({userId:s.userId,publicId:s.publicId})}`)):(document.title="Pokemon GO | Dashboard",v&&(v.textContent="Pokémon GO Player Dashboard"));const L=document.getElementById("recent-players-body");L.innerHTML=t.recentPlayers.map((d,k)=>`
            <tr class="clickable-row c-pointer ${k>=10?"d-none":""}" data-player-id="${d.publicId}">
                <td>${renderPlayerBadge(d)}</td>
                <td>
                    ${d.buddy?`
                        <img src="${d.buddy.sprite}" alt="${d.buddy.name}" title="${d.buddy.name}" class="${b?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${b?`<span class="px-2 py-1 text-small" style="${$(d.buddy.typeColors)}">${d.buddy.name}</span>`:""}
                    `:"N/A"}
                </td>
                <td class="d-none d-table-cell-md">${d.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${d.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join(""),a(L);const B=document.getElementById("strongest-pokemon-body"),E=t.strongestPokemon;B.innerHTML=E.map((d,k)=>`
            <tr class="clickable-pokemon-row c-pointer ${k>=10?"d-none":""}" data-index="${k}">
                <td>${k+1}</td>
                <td>
                    <img src="${d.sprite}" alt="${d.name}" title="${d.name}" class="${b?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${b?`<span class="px-2 py-1 text-small" style="${$(d.typeColors)}">${d.name}</span>`:""}
                </td>
                <td><strong>${d.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:d.userId,publicId:d.ownerPublicId})}</td>
            </tr>
        `).join(""),a(B);const C=document.getElementById("rarest-pokemon-body"),P=t.rarestPokemon;C.innerHTML=P.map((d,k)=>`
            <tr class="clickable-rarity-row c-pointer ${k>=10?"d-none":""}" data-index="${k}">
                <td><strong>${k+1}</strong></td>
                <td>
                    <img src="${d.sprite}" alt="${d.name}" title="${d.name}" class="${b?"d-none":""}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${b?`<span class="px-2 py-1 text-small" style="${$(d.typeColors)}">${d.name}</span>`:""}
                </td>
                <td>${m(d)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({userId:d.userId,publicId:d.ownerPublicId})}</td>
            </tr>
        `).join(""),a(C),r.addEventListener("click",d=>{const k=d.target.closest(".clickable-row");if(k){const I=k.dataset.playerId;I&&w(I);return}const H=d.target.closest(".clickable-pokemon-row");if(H){const I=E[H.dataset.index];I&&u(I);return}const A=d.target.closest(".clickable-rarity-row");if(A){const I=P[A.dataset.index];I&&c(I)}}),i.classList.add("d-none"),r.classList.remove("d-none");const R=document.querySelector(".info-btn");R&&R.addEventListener("click",d=>{d.stopPropagation(),l()})}catch(e){console.error("Failed to initialize public dashboard:",e),i.innerHTML='<div class="remark alert">Could not load ranking data. Please try again later.</div>',document.title="Pokemon GO | Dashboard"}});let S=[],T=!1;function y(i){if(!i)return new Date;const r=i.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);return r?new Date(parseInt(r[1],10),parseInt(r[2],10)-1,parseInt(r[3],10),parseInt(r[4],10),parseInt(r[5],10),parseInt(r[6],10)):new Date(i)}const M={"community-day":"#1660a9","raid-day":"#e74c3c","raid-battles":"#c0392b",event:"#27ae60","raid-hour":"#c0392b",research:"#1abc9c","timed-research":"#1abc9c","limited-research":"#159e83","live-event":"#d63031","pokemon-go-fest":"#153d94","research-breakthrough":"#795548","special-research":"#13a185","global-challenge":"#0a64b5","go-rocket-takeover":"#1e1e1e","team-go-rocket":"#1e1e1e","giovanni-special-research":"#1e272e","safari-zone":"#3d7141","ticketed-event":"#de3e9b","go-battle-league":"#8e44ad","pokemon-spotlight-hour":"#e58e26","bonus-hour":"#40407a",update:"#2980b9","raid-weekend":"#6f1e51","potential-ultra-unlock":"#2c3e50","location-specific":"#284b92",season:"#38ada9","elite-raids":"#a21416","pokemon-go-tour":"#1d3a74","pokestop-showcase":"#ff9f43",default:"#7f8c8d"};function j(i){const r=y(i).getTime()-new Date().getTime();if(r<=0)return"Soon";const o=Math.floor(r/(1e3*60*60*24)),h=Math.floor(r/(1e3*60*60)%24),g=Math.floor(r/1e3/60%60);return o>0?`${o}d ${h}h`:h>0?`${h}h ${g}m`:`${g}m`}async function D(){const i=document.getElementById("events-container");if(!i)return;const r="https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/events.min.json";try{const o=await fetch(r);if(!o.ok)throw new Error("Failed to fetch events");S=await o.json();const h=new Date,g=[],b=[];if(S.forEach(a=>{const e=y(a.start),t=y(a.end);h>=e&&h<=t?g.push(a):h<e&&b.push(a)}),b.sort((a,e)=>y(a.start)-y(e.start)),g.sort((a,e)=>y(a.end)-y(e.end)),g.length===0&&b.length===0){i.innerHTML='<div class="remark info">No active or upcoming events found.</div>';return}let f=g,p=b;const x=5,$=g.length+b.length,m=$>x;!T&&m&&(g.length>=x?(f=g.slice(0,x),p=[]):(f=g,p=b.slice(0,x-g.length)));const c=(a,e)=>{const t=e?"Starts in":"Ends in",n=j(e?a.start:a.end),s=M[a.eventType]||M.default,v=e?"bg-blue fg-white":"bg-green fg-white";return`
                <div class="event-item d-flex flex-align-center flex-justify-between p-2 border-bottom bd-default c-pointer" data-event-id="${a.eventID}">
                    <div class="d-flex flex-align-center mr-2" style="min-width: 0;">
                        <span class="d-inline-block mr-2" style="width: 10px; height: 10px; border-radius: 50%; background-color: ${s}; flex-shrink: 0;"></span>
                        <span class="text-ellipsis text-bold" title="${a.name}">${a.name}</span>
                    </div>
                    <span class="px-2 py-1 text-small ${v}" style="border-radius: 4px; white-space: nowrap;">${t} ${n}</span>
                </div>
            `};let u="";f.length>0&&(u+='<div class="text-bold text-upper text-small fg-gray mt-1 mb-1">Ongoing</div>',u+=f.map(a=>c(a,!1)).join("")),p.length>0&&(u+='<div class="text-bold text-upper text-small fg-gray mt-3 mb-1">Upcoming</div>',u+=p.map(a=>c(a,!0)).join("")),m&&(u+=`
                <button id="toggle-events-btn" type="button" class="button small bg-cobalt fg-white w-100 mt-3">
                    ${T?"Show Less":`Show All (${$})`}
                </button>
            `),i.innerHTML=u,i.querySelectorAll(".event-item").forEach(a=>{a.addEventListener("click",()=>{const e=a.getAttribute("data-event-id"),t=S.find(n=>n.eventID===e);t&&O(t,M[t.eventType]||M.default)})});const w=document.getElementById("toggle-events-btn");w&&(w.onclick=()=>{T=!T,D()});const l=document.getElementById("expand-events-btn");l&&(l.onclick=()=>{z(M)})}catch(o){console.error("Error loading events:",o),i.innerHTML='<div class="remark alert">Error loading events.</div>'}}function z(i){const r=document.getElementById("timeline-modal-backdrop"),o=document.getElementById("timeline-scroll-container"),h=document.getElementById("timeline-modal-close-btn"),g=document.getElementById("expand-events-btn");if(!r||!o||!h)return;const b=()=>{r.open&&r.close(),g&&g.setAttribute("aria-expanded","false")};h.onclick=b,r.onclick=m=>{m.target===r&&b()};const f=new Date,p=[],x=[];S.forEach(m=>{const c=y(m.start),u=y(m.end);u<f||(c<=f&&u>=f?p.push(m):x.push(m))}),p.sort((m,c)=>y(m.end)-y(c.end)),x.sort((m,c)=>y(m.start)-y(c.start));const $=[...p.map(m=>({event:m,isUpcoming:!1})),...x.map(m=>({event:m,isUpcoming:!0}))];if($.length===0)o.innerHTML='<div class="p-4"><div class="remark info">No ongoing or upcoming events.</div></div>';else{const m=c=>y(c).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});o.innerHTML=`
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
                    ${$.map(({event:c,isUpcoming:u})=>{const w=i[c.eventType]||i.default,l=u?'<span class="px-2 py-1 text-small bg-blue fg-white" style="border-radius: 4px;">Upcoming</span>':'<span class="px-2 py-1 text-small bg-green fg-white" style="border-radius: 4px;">Ongoing</span>',a=j(u?c.start:c.end),e=u?`Starts in ${a}`:`Ends in ${a}`;return`
                            <tr class="c-pointer timeline-event-row" data-event-id="${c.eventID}">
                                <td>${l}</td>
                                <td class="text-bold">${c.name}</td>
                                <td class="d-none d-table-cell-md">
                                    <span class="px-2 py-1 text-small fg-white" style="background-color: ${w}; border-radius: 4px;">${c.heading||c.eventType}</span>
                                </td>
                                <td class="d-none d-table-cell-md text-small">${m(c.start)} → ${m(c.end)}</td>
                                <td class="text-small text-bold">${e}</td>
                            </tr>
                        `}).join("")}
                </tbody>
            </table>
        `,o.querySelectorAll(".timeline-event-row").forEach(c=>{c.addEventListener("click",()=>{const u=c.getAttribute("data-event-id"),w=S.find(l=>l.eventID===u);w&&(b(),O(w,i[w.eventType]||i.default))})})}r.showModal(),g&&g.setAttribute("aria-expanded","true")}function O(i,r){const o=document.getElementById("modal-backdrop"),h=document.getElementById("modal-content");if(!o||!h)return;const g=localStorage.getItem("liteMode")==="enabled",b=new Date,f=y(i.start);y(i.end);const p=b<f?i.start:i.end,$=`${b<f?"Starts in:":"Ends in:"} ${j(p)}`,m=(l,a=!1)=>`
        <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
            <div class="card w-100 h-100 m-0 p-2 text-center">
                ${l.image&&!g?`<img src="${l.image}" alt="${l.name}" class="mx-auto" style="width: 56px; height: 56px; object-fit: contain;">`:""}
                <div class="text-small text-bold mt-1">${l.name}</div>
                ${a||l.canBeShiny?'<span class="text-small" title="Shiny Available">✨</span>':""}
            </div>
        </div>
    `;let c="";const u=i.extraData||{};if(i.eventType==="pokemon-spotlight-hour"&&u.spotlight){const l=u.spotlight;c=`
            <div class="row">
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Featured Pokémon</div></div>
                        <div class="card-content d-block p-3 text-center">
                            ${l.image&&!g?`<img src="${l.image}" alt="${l.name}" class="mx-auto" style="width: 72px; height: 72px; object-fit: contain;">`:""}
                            <div class="text-bold mt-2">${l.name} ${l.canBeShiny?"✨":""}</div>
                        </div>
                    </div>
                </div>
                <div class="cell-12 cell-md-6 mb-3">
                    <div class="card w-100 m-0">
                        <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                        <div class="card-content d-block p-3">
                            <div class="remark info m-0">🎁 ${l.bonus||"No Extra Bonus"}</div>
                        </div>
                    </div>
                </div>
            </div>
        `}else if((i.eventType==="raid-battles"||i.eventType==="raid-hour"||i.eventType==="raid-day")&&u.raidbattles){const l=u.raidbattles,a=l.bosses||[],e=l.shinies||[];c=`
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Raid Bosses</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(t=>m(t)).join("")}</div></div>
                </div>`:""}
            ${e.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${e.map(t=>m(t,!0)).join("")}</div></div>
                </div>`:""}
        `}else if(i.eventType==="community-day"&&u.communityday){const l=u.communityday,a=l.spawns||[],e=l.bonuses||[],t=l.shinies||[],n=l.bonusDisclaimers||[],s=l.specialresearch||[];c=`
            ${a.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Featured Spawns</div></div>
                    <div class="card-content d-block p-3"><div class="row">${a.map(v=>m(v)).join("")}</div></div>
                </div>`:""}
            ${t.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">New / Featured Shinies</div></div>
                    <div class="card-content d-block p-3"><div class="row">${t.map(v=>m(v,!0)).join("")}</div></div>
                </div>`:""}
            ${e.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Event Bonuses</div></div>
                    <div class="card-content d-block p-3">
                        <ul class="m-0 pl-4">
                            ${e.map(v=>`<li class="mb-1">${v.text}</li>`).join("")}
                        </ul>
                        ${n.length>0?`<div class="text-small fg-gray mt-2">${n.join("<br>")}</div>`:""}
                    </div>
                </div>`:""}
            ${s.length>0?`
                <div class="card w-100 mb-3">
                    <div class="card-header"><div class="text-bold h6 m-0">Special Research Steps</div></div>
                    <div class="card-content d-block p-3">
                        ${s.map(v=>`
                            <div class="mb-3 pb-2 border-bottom bd-default">
                                <div class="text-bold mb-1">${v.name}</div>
                                <table class="table striped compact m-0">
                                    <tbody>
                                        ${v.tasks.map(L=>`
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
        `}else{const l=u.generic?.hasSpawns,a=u.generic?.hasFieldResearchTasks;c=`
            <div class="card w-100 mb-3">
                <div class="card-content d-block p-4 text-center">
                    <p class="mb-3">Standard Event details and timers are active.</p>
                    <div class="d-flex flex-justify-center flex-wrap gap-2">
                        <span class="px-3 py-1 text-small ${l?"bg-green fg-white":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${l?"✅ Wild Spawns Active":"❌ No Special Spawns"}
                        </span>
                        <span class="px-3 py-1 text-small ${a?"bg-green fg-white":"bg-gray fg-white"}" style="border-radius: 4px;">
                            ${a?"✅ Field Research Available":"❌ No Special Research Tasks"}
                        </span>
                    </div>
                </div>
            </div>
        `}h.innerHTML=`
        <div class="card-header d-flex flex-justify-between flex-align-center" style="border-top: 4px solid ${r};">
            <div>
                <span class="px-2 py-1 text-small fg-white d-inline-block mb-1" style="background-color: ${r}; border-radius: 4px;">${i.heading}</span>
                <div class="text-bold h5 m-0">${i.name}</div>
            </div>
            <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close">
                <span class="mif-cross"></span>
            </button>
        </div>
        <div class="card-content d-block p-4" style="max-height: 75vh; overflow-y: auto;">
            <div class="remark info mb-4">📅 ${$}</div>
            ${c}
            <div class="text-right mt-4">
                <a href="${i.link}" target="_blank" rel="noopener" class="button primary">
                    View on Leek Duck ↗
                </a>
            </div>
        </div>
    `;const w=document.getElementById("modal-close-btn");w&&(w.onclick=l=>{l.preventDefault(),o.close()}),o.onclick=l=>{l.target===o&&o.close()},o.showModal()}document.addEventListener("DOMContentLoaded",D);setInterval(D,300*1e3);document.addEventListener("DOMContentLoaded",()=>{const i=document.getElementById("rankings-grid");i&&i.addEventListener("click",r=>{const o=r.target,h=o.closest(".ranking-column");if(!h)return;const g=h.querySelectorAll("tbody tr"),b=h.querySelector(".show-more-btn"),f=h.querySelector(".show-less-btn");o.closest(".show-more-btn")&&(g.forEach(p=>p.classList.remove("d-none")),b&&b.classList.add("d-none"),f&&f.classList.remove("d-none")),o.closest(".show-less-btn")&&(g.forEach((p,x)=>{x>=10&&p.classList.add("d-none")}),b&&b.classList.remove("d-none"),f&&f.classList.add("d-none"))})});
