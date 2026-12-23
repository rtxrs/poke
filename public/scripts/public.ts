// @ts-nocheck
/**
 * This script handles the functionality for the public player dashboard.
 * It fetches ranking data, populates the leaderboards, and manages the player/Pokémon detail modals.
 */
document.addEventListener('DOMContentLoaded', async () => {
    const loadingOverlay = document.getElementById('loading-overlay');
    const rankingsGrid = document.getElementById('rankings-grid');
    const modalBackdrop = document.getElementById('modal-backdrop') as HTMLDialogElement | null;
    const modalContent = document.getElementById('modal-content');

    const getLevelFromCpm = window.getLevelFromCpm;
    const createBackgroundStyle = window.createBackgroundStyle;

    let isLiteMode = localStorage.getItem('liteMode') === 'enabled';
    window.addEventListener('litemode:changed', (e) => {
        isLiteMode = Boolean(e.detail && e.detail.enabled);
    });

    function closeDialog() {
        if (modalBackdrop && modalBackdrop.open) {
            modalBackdrop.close();
        }
    }

    function applyDialogHeaderOffset(dialogEl, cardEl) {
        if (!dialogEl) return;
        const appbar = document.getElementById('main-appbar');
        const headerHeight = appbar ? appbar.getBoundingClientRect().height : 52;
        const topOffset = Math.ceil(headerHeight) + 12;
        const maxH = `calc(100vh - ${topOffset + 12}px)`;
        dialogEl.style.top = `${topOffset}px`;
        dialogEl.style.bottom = '12px';
        dialogEl.style.maxHeight = maxH;
        if (cardEl) {
            cardEl.style.maxHeight = maxH;
        }
    }

    function openDialog(html) {
        if (!modalBackdrop || !modalContent) return;
        applyDialogHeaderOffset(modalBackdrop, modalContent);
        modalContent.innerHTML = html;
        const closeBtn = document.getElementById('modal-close-btn');
        if (closeBtn) {
            closeBtn.onclick = closeDialog;
        }
        if (!modalBackdrop.open) {
            modalBackdrop.showModal();
        }
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) {
                closeDialog();
            }
        });
    }

    function generateBadges(p) {
        const badges = [];
        const icons = {
            shiny: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z"/></svg>`,
            lucky: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 12 10zm-2 2a2.5 2.5 0 1 0-2.5 2.5A2.5 2.5 0 0 0 10 12zm2 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 14zm2-2a2.5 2.5 0 1 0 2.5-2.5A2.5 2.5 0 0 0 14 12zm-3 2c0 2-2 4-4 4"/></svg>`,
            traded: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>`,
            zeroIv: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>`,
            perfect: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 16L3 5L8.5 10L12 3L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/></svg>`,
            shadow: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C11.5 3 10 6.5 10.5 8c.5 1.5 2 1.5 2.5 3s.5 2-.5 3c-1 1-2 .5-3-.5S9 11 9 9.5c0-2-2-4.5-3-5.5 1 2.5.5 6-.5 7.5S3.5 14 4 16c.5 2 2.5 4 4.5 4.5 3.5 1 7.5-.5 9-3.5 1.5-3 1-7-.5-9-1.5-2-3.5-3.5-5-6z"/></svg>`,
            purified: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4 12h4m12 0h-4m-1.48-6.52l-2.83 2.83M8.31 15.69l-2.83 2.83m14.14 0l-2.83-2.83M8.31 8.31L5.48 5.48M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>`,
            legendary: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M2 13c3-1.5 5.5-1.5 7.5.5l3-3.5c1-1.2 2.5-1.8 4-1.5l4.5-3.5 1.5 1.5-3.5 4.5c1.2 1.5.8 3.5-.5 4.5l-5.5 3.5c-1.5 1-3.2 7-4.5-.5l-3.5.5C3.5 14.8 2.5 14 2 13zm12-3c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z"/></svg>`,
            mythical: `<svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 1 1 0 0 0-2 0 7 7 0 1 1-7-7 1 1 0 0 0 0-2zm0 4a5 5 0 1 0 5 5 1 1 0 0 0-2 0 3 3 0 1 1-3-3 1 1 0 0 0 0-2z"/></svg>`
        };

        const pill = (cls, title, icon) =>
            `<span class="d-inline-flex flex-align-center px-2 py-1 mr-1 mb-1 text-small ${cls}" style="border-radius: 4px;" title="${title}">${icon}</span>`;

        if (p.isShiny) badges.push(pill('bg-amber fg-dark', 'Shiny', icons.shiny));
        if (p.isLucky) badges.push(pill('bg-yellow fg-dark', 'Lucky', icons.lucky));
        else if (p.isTraded) badges.push(pill('bg-cyan fg-white', 'Traded', icons.traded));
        if (p.isPerfect) badges.push(pill('bg-red fg-white', 'Hundo', icons.perfect));
        else if (p.isZeroIv) badges.push(pill('bg-gray fg-white', 'Nundo', icons.zeroIv));
        if (p.pokemonDisplay?.alignment === 1) badges.push(pill('bg-violet fg-white', 'Shadow', icons.shadow));
        if (p.pokemonDisplay?.alignment === 2) badges.push(pill('bg-lightCyan fg-dark', 'Purified', icons.purified));
        if (p.isLegendary) badges.push(pill('bg-orange fg-white', 'Legendary', icons.legendary));
        if (p.isMythical) badges.push(pill('bg-pink fg-white', 'Mythical', icons.mythical));
        return badges.join(' ');
    }

    function openRarityCalculationModal(pokemon) {
        const getStatRow = (label, breakdown) => {
            if (!breakdown || !breakdown.value || breakdown.value <= 1) return '';
            const description = breakdown.text ? ` <span class="fg-gray">(${breakdown.text})</span>` : '';
            return `<tr><td>${label}${description}</td><td class="text-right text-bold">1 in ${Math.round(breakdown.value).toLocaleString()}</td></tr>`;
        };

        openDialog(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${pokemon.sprite}" alt="${pokemon.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${isLiteMode ? 'd-none' : ''}">
                    <div>
                        <div class="text-bold h5 m-0">${pokemon.name}</div>
                        <div>${generateBadges(pokemon)}</div>
                    </div>
                </div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-4">
                <div class="row mb-4">
                    <div class="cell-6">
                        <div class="text-small fg-gray">Owner</div>
                        <div>${renderPlayerBadge({ userId: pokemon.userId, publicId: pokemon.ownerPublicId })}</div>
                    </div>
                    <div class="cell-6">
                        <div class="text-small fg-gray">Rarity Score</div>
                        <div class="text-bold h5 m-0">1 in ${Math.round(pokemon.rarity.score).toLocaleString()}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-2">Rarity Factors</h6>
                <table class="table striped row-border m-0">
                    <tbody>
                        ${getStatRow('Perfect IVs', pokemon.rarity.breakdown.iv)}
                        ${getStatRow('Shiny', pokemon.rarity.breakdown.shiny)}
                        ${getStatRow('Lucky', pokemon.rarity.breakdown.lucky)}
                        ${getStatRow('Origin', pokemon.rarity.breakdown.origin)}
                    </tbody>
                </table>
            </div>
        `);
    }

    function openPokemonModal(pokemon) {
        const ivAttack = pokemon.iv.attack;
        const ivDefense = pokemon.iv.defense;
        const ivStamina = pokemon.iv.stamina;
        const level = getLevelFromCpm(pokemon.cpm);

        const ivRow = (label, val) => {
            const pct = Math.round((val / 15) * 100);
            const barClass = val === 15 ? 'bg-red' : 'bg-amber';
            return `
                <div class="mb-3">
                    <div class="d-flex flex-justify-between text-small mb-1">
                        <span class="text-bold">${label}</span>
                        <span class="text-bold">${val}/15</span>
                    </div>
                    <div class="progress-component w-100">
                        <div class="progress small">
                            <div class="bar ${barClass}" style="width: ${pct}%;"></div>
                        </div>
                    </div>
                </div>
            `;
        };

        openDialog(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="d-flex flex-align-center gap-2">
                    <img src="${pokemon.sprite}" alt="${pokemon.name}" style="width: 48px; height: 48px; object-fit: contain;" class="${isLiteMode ? 'd-none' : ''}">
                    <div>
                        <div class="text-bold h5 m-0">${pokemon.name}</div>
                        <div>${generateBadges(pokemon)}</div>
                    </div>
                </div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-4">
                <div class="row mb-4">
                    <div class="cell-4">
                        <div class="text-small fg-gray">Owner</div>
                        <div>${renderPlayerBadge({ userId: pokemon.userId, publicId: pokemon.ownerPublicId })}</div>
                    </div>
                    <div class="cell-4">
                        <div class="text-small fg-gray">CP</div>
                        <div class="text-bold h5 m-0">${pokemon.cp}</div>
                    </div>
                    <div class="cell-4">
                        <div class="text-small fg-gray">Level</div>
                        <div class="text-bold h5 m-0">${level}</div>
                    </div>
                </div>
                <h6 class="text-bold mb-3">IV Stats</h6>
                ${ivRow('Attack', ivAttack)}
                ${ivRow('Defense', ivDefense)}
                ${ivRow('Stamina', ivStamina)}
            </div>
        `);
    }

    async function openPlayerModal(playerId) {
        openDialog(`
            <div class="card-header d-flex flex-justify-between flex-align-center">
                <div class="text-bold h5 m-0">Player Profile</div>
                <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
            </div>
            <div class="card-content d-block p-6 text-center">
                <div class="d-inline-block" data-role="activity" data-type="ring"></div>
                <p class="mt-3 fg-gray">Loading player profile...</p>
            </div>
        `);

        try {
            const detailRes = await fetch(`/api/player-detail/${playerId}`);
            if (!detailRes.ok) throw new Error('Could not fetch player details.');
            const details = await detailRes.json();

            openDialog(`
                <div class="card-header d-flex flex-justify-between flex-align-center" style="flex-shrink: 0;">
                    <div class="text-bold h5 m-0">${renderPlayerBadge({ userId: details.userId, publicId: details.publicId })}</div>
                    <button id="modal-close-btn" type="button" class="button square small bg-steel fg-dark" style="width: 32px; height: 32px;" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4" style="flex: 1 1 auto; min-height: 0; max-height: calc(100vh - 110px); overflow-y: auto;">
                    <div class="row mb-4">
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Total XP</div>
                                <div class="text-bold">${details.totalXp.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Caught</div>
                                <div class="text-bold">${details.pokemonCaught.toLocaleString()}</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">Walked</div>
                                <div class="text-bold">${details.kmWalked.toFixed(1)} km</div>
                            </div>
                        </div>
                        <div class="cell-6 cell-md-3 mb-2">
                            <div class="p-3 border bd-default text-center">
                                <div class="text-small fg-gray">PokéStops</div>
                                <div class="text-bold">${details.pokestopsVisited.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <h6 class="text-bold mb-3">Highlights</h6>
                    <div class="row" id="modal-pokemon-container">
                        ${details.highlights.map(p => `
                            <div class="cell-6 cell-sm-4 cell-md-3 mb-3">
                                <div class="card w-100 h-100 m-0 text-center p-2" style="${createBackgroundStyle(p.typeColors)}">
                                    ${p.sprite && !isLiteMode ? `<img src="${p.sprite}" alt="${p.name}" loading="lazy" class="mx-auto" style="width: 64px; height: 64px; object-fit: contain;">` : ''}
                                    <div class="text-bold text-small mt-1">${p.name}</div>
                                    <div class="text-small">CP ${p.cp}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `);
        } catch (error) {
            console.error('Failed to open player modal:', error);
            openDialog(`
                <div class="card-header d-flex flex-justify-between flex-align-center">
                    <div class="text-bold h5 m-0">Error</div>
                    <button id="modal-close-btn" type="button" class="button square small flat-button" aria-label="Close"><span class="mif-cross"></span></button>
                </div>
                <div class="card-content d-block p-4">
                    <div class="remark alert">Error: ${error.message}</div>
                </div>
            `);
        }
    }

    function openRarityInfoModal() {
        openDialog(`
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
        `);
    }

    function updateToggleButtonState(tbody) {
        const column = tbody?.closest('.ranking-column');
        if (!column) return;
        const rows = tbody.querySelectorAll('tr');
        const showMoreBtn = column.querySelector('.show-more-btn');
        const showLessBtn = column.querySelector('.show-less-btn');
        if (rows.length <= 10) {
            if (showMoreBtn) showMoreBtn.classList.add('d-none');
            if (showLessBtn) showLessBtn.classList.add('d-none');
        } else {
            if (showMoreBtn) showMoreBtn.classList.remove('d-none');
            if (showLessBtn) showLessBtn.classList.add('d-none');
        }
    }

    try {
        const response = await fetch('/api/rankings');
        if (!response.ok) throw new Error('Failed to load rankings from the server.');
        const rankings = await response.json();

        const authResponse = await fetch('/api/check-auth-status');
        const authStatus = await authResponse.json();

        const mainTitle = document.getElementById('main-title');

        if (authStatus.loggedIn && authStatus.userId) {
            document.title = `Pokemon GO | #${authStatus.userId}`;
            if (mainTitle) {
                mainTitle.innerHTML = `Pokémon GO Player Dashboard | ${renderPlayerBadge({ userId: authStatus.userId, publicId: authStatus.publicId })}`;
            }
        } else {
            document.title = `Pokemon GO | Dashboard`;
            if (mainTitle) {
                mainTitle.textContent = 'Pokémon GO Player Dashboard';
            }
        }

        // 1. Populate "Recent Player Activity" Table
        const recentBody = document.getElementById('recent-players-body');
        recentBody.innerHTML = rankings.recentPlayers.map((player, index) => `
            <tr class="clickable-row c-pointer ${index >= 10 ? 'd-none' : ''}" data-player-id="${player.publicId}">
                <td>${renderPlayerBadge(player)}</td>
                <td>
                    ${player.buddy ? `
                        <img src="${player.buddy.sprite}" alt="${player.buddy.name}" title="${player.buddy.name}" class="${isLiteMode ? 'd-none' : ''}" style="width: 32px; height: 32px; object-fit: contain;">
                        ${isLiteMode ? `<span class="px-2 py-1 text-small" style="${createBackgroundStyle(player.buddy.typeColors)}">${player.buddy.name}</span>` : ''}
                    ` : 'N/A'}
                </td>
                <td class="d-none d-table-cell-md">${player.kmWalked} km</td>
                <td class="d-none d-table-cell-md">${player.pokemonCaught.toLocaleString()}</td>
            </tr>
        `).join('');
        updateToggleButtonState(recentBody);

        // 2. Populate "Top 50 Strongest Pokémon" Table
        const strongestBody = document.getElementById('strongest-pokemon-body');
        const strongestData = rankings.strongestPokemon;
        strongestBody.innerHTML = strongestData.map((p, index) => `
            <tr class="clickable-pokemon-row c-pointer ${index >= 10 ? 'd-none' : ''}" data-index="${index}">
                <td>${index + 1}</td>
                <td>
                    <img src="${p.sprite}" alt="${p.name}" title="${p.name}" class="${isLiteMode ? 'd-none' : ''}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${isLiteMode ? `<span class="px-2 py-1 text-small" style="${createBackgroundStyle(p.typeColors)}">${p.name}</span>` : ''}
                </td>
                <td><strong>${p.cp.toLocaleString()}</strong></td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({ userId: p.userId, publicId: p.ownerPublicId })}</td>
            </tr>
        `).join('');
        updateToggleButtonState(strongestBody);

        // 3. Populate "Rarest Pokémon Showcase" Table
        const rarestBody = document.getElementById('rarest-pokemon-body');
        const rarityData = rankings.rarestPokemon;
        rarestBody.innerHTML = rarityData.map((p, index) => `
            <tr class="clickable-rarity-row c-pointer ${index >= 10 ? 'd-none' : ''}" data-index="${index}">
                <td><strong>${index + 1}</strong></td>
                <td>
                    <img src="${p.sprite}" alt="${p.name}" title="${p.name}" class="${isLiteMode ? 'd-none' : ''}" style="width: 32px; height: 32px; object-fit: contain;">
                    ${isLiteMode ? `<span class="px-2 py-1 text-small" style="${createBackgroundStyle(p.typeColors)}">${p.name}</span>` : ''}
                </td>
                <td>${generateBadges(p)}</td>
                <td class="d-none d-table-cell-md">${renderPlayerBadge({ userId: p.userId, publicId: p.ownerPublicId })}</td>
            </tr>
        `).join('');
        updateToggleButtonState(rarestBody);

        // 4. Add Click Event Listeners to all generated rows
        rankingsGrid.addEventListener('click', (event) => {
            const playerRow = event.target.closest('.clickable-row');
            if (playerRow) {
                const playerId = playerRow.dataset.playerId;
                if (playerId) openPlayerModal(playerId);
                return;
            }

            const pokemonRow = event.target.closest('.clickable-pokemon-row');
            if (pokemonRow) {
                const pokemon = strongestData[pokemonRow.dataset.index];
                if (pokemon) openPokemonModal(pokemon);
                return;
            }

            const rarityRow = event.target.closest('.clickable-rarity-row');
            if (rarityRow) {
                const pokemon = rarityData[rarityRow.dataset.index];
                if (pokemon) openRarityCalculationModal(pokemon);
            }
        });

        loadingOverlay.classList.add('d-none');
        rankingsGrid.classList.remove('d-none');

        const syncGridHeight = () => {
            const eventsCard = document.getElementById('events-card');
            const recentCard = document.getElementById('recent-card');
            if (window.innerWidth >= 992) {
                rankingsGrid.style.height = 'calc(100vh - 96px)';
                rankingsGrid.style.minHeight = '680px';
                if (eventsCard) eventsCard.style.flex = '7 1 0';
                if (recentCard) recentCard.style.flex = '3 1 0';
            } else {
                rankingsGrid.style.height = '';
                rankingsGrid.style.minHeight = '';
                if (eventsCard) eventsCard.style.flex = '';
                if (recentCard) recentCard.style.flex = '';
            }
        };
        syncGridHeight();
        window.addEventListener('resize', syncGridHeight);

        const infoBtn = document.querySelector('.info-btn');
        if (infoBtn) {
            infoBtn.addEventListener('click', (event) => {
                event.stopPropagation();
                openRarityInfoModal();
            });
        }
    } catch (error) {
        console.error('Failed to initialize public dashboard:', error);
        loadingOverlay.innerHTML = '<div class="remark alert">Could not load ranking data. Please try again later.</div>';
        document.title = `Pokemon GO | Dashboard`;
    }
});
