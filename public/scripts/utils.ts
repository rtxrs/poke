// @ts-nocheck
// @ts-nocheck
/**
 * Shared utility functions for Pokemon GO Dashboard
 */

function stringToHslColor(str, s, l) {
    if (!str) return `hsl(0, 0%, 80%)`;
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = hash % 360;
    return `hsl(${h}, ${s}%, ${l}%)`;
}

function generateGradient(id) {
    if (!id) return '#eee';
    const color1 = stringToHslColor(id, 80, 75);
    const color2 = stringToHslColor(id.split('').reverse().join(''), 90, 70);
    const color3 = stringToHslColor(id + '-v2', 70, 80);
    return `linear-gradient(135deg, ${color1}, ${color2}, ${color3})`;
}

function renderPlayerBadge(player) {
    if (!player || !player.userId) {
        // Fallback for missing ID
        return `<span class="player-badge" style="background: #eee; color: #333;">${player.name || 'N/A'}</span>`;
    }
    const gradient = generateGradient(player.publicId);
    return `<span class="player-badge" style="background: ${gradient};">#${player.userId}</span>`;
}

// Global fallback for broken Pokémon form/costume/legacy sprite URLs
document.addEventListener('error', (event) => {
    const img = event.target;
    if (!img || img.tagName !== 'IMG' || !img.src) return;
    const isPokeMiners = img.src.includes('raw.githubusercontent.com/PokeMiners/pogo_assets/master/Images/Pokemon/');
    const isPogoApi = img.src.includes('raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/');
    if (!isPokeMiners && !isPogoApi) return;

    const step = Number(img.dataset.spriteFallback || '0');
    if (step >= 2) return;

    let id = null;
    let isShiny = false;

    const legacyMatch = img.src.match(/pokemon_icon_0*(\d+)_[^/]*?(_shiny)?\.png/i);
    const addressableMatch = img.src.match(/\/pm(\d+)(?:\.[^/]*?)?(\.s)?\.icon\.png/i);

    if (legacyMatch) {
        id = legacyMatch[1];
        isShiny = Boolean(legacyMatch[2]);
    } else if (addressableMatch) {
        id = addressableMatch[1];
        isShiny = Boolean(addressableMatch[2]);
    }

    if (!id) return;

    if (step === 0) {
        img.dataset.spriteFallback = '1';
        const pmBase = `https://raw.githubusercontent.com/PokeMiners/pogo_assets/master/Images/Pokemon/Addressable%20Assets/pm${id}${isShiny ? '.s' : ''}.icon.png`;
        if (img.src !== pmBase) {
            img.src = pmBase;
            return;
        }
    }

    img.dataset.spriteFallback = '2';
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${isShiny ? 'shiny/' : ''}${id}.png`;
}, true);

// Make functions available globally
window.stringToHslColor = stringToHslColor;
window.generateGradient = generateGradient;
window.renderPlayerBadge = renderPlayerBadge;
