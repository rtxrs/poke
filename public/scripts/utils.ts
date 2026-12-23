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

// --- Shared Pokémon Helpers (CPM & Type Backgrounds) ---
const cpmTable = {
    1: 0.094, 1.5: 0.1351374318, 2: 0.16639787, 2.5: 0.192650919, 3: 0.21573247, 3.5: 0.2365726613, 4: 0.25572005, 4.5: 0.2735303812, 5: 0.29024988, 5.5: 0.3060573775, 6: 0.3210876, 6.5: 0.3354450362, 7: 0.34921268, 7.5: 0.3624577511, 8: 0.3752356, 8.5: 0.387592416, 9: 0.39956728, 9.5: 0.4111935514, 10: 0.4225, 10.5: 0.4329264091, 11: 0.44310755, 11.5: 0.4530599591, 12: 0.4627984, 12.5: 0.472336093, 13: 0.48168495, 13.5: 0.4908558003, 14: 0.49985844, 14.5: 0.508701765, 15: 0.51739395, 15.5: 0.5259425113, 16: 0.5343543, 16.5: 0.5426357375, 17: 0.5507927, 17.5: 0.5588305862, 18: 0.5667545, 18.5: 0.5745691333, 19: 0.5822789, 19.5: 0.5898879072, 20: 0.5974, 20.5: 0.6048236651, 21: 0.6121573, 21.5: 0.6194041216, 22: 0.6265671, 22.5: 0.6336491432, 23: 0.64065295, 23.5: 0.6475809666, 24: 0.65443563, 24.5: 0.6612192524, 25: 0.667934, 25.5: 0.6745818959, 26: 0.6811649, 26.5: 0.6876849038, 27: 0.69414365, 27.5: 0.70054287, 28: 0.7068842, 28.5: 0.7131691091, 29: 0.7193991, 29.5: 0.7255756136, 30: 0.7317, 30.5: 0.7377694897, 31: 0.7437366, 31.5: 0.749609799, 32: 0.7553897, 32.5: 0.761080073, 33: 0.7666845, 33.5: 0.772199568, 34: 0.7776309, 34.5: 0.782983635, 35: 0.7882599, 35.5: 0.793460966, 36: 0.7985881, 36.5: 0.803645071, 37: 0.8086304, 37.5: 0.813544863, 38: 0.8183946, 38.5: 0.823179625, 39: 0.7846369743347168, 39.5: 0.7874736085132754, 40: 0.7903000116348267, 40.5: 0.792803968023538, 41: 0.7953000068664551, 41.5: 0.7978038983716224, 42: 0.8003000020980835, 42.5: 0.8028038718775964, 43: 0.8052999973297119, 43.5: 0.8078038508470536, 44: 0.8102999925613403, 44.5: 0.812803835179168, 45: 0.8152999877929688, 45.5: 0.8178037928037928, 46: 0.8203000020980835, 46.5: 0.822803776019539, 47: 0.825300009250640, 47.5: 0.827803755931569, 48: 0.830300023555755, 48.5: 0.832803729034748, 49: 0.835300018787384, 49.5: 0.837803755931569, 50: 0.840300023555755, 50.5: 0.842803729034748, 51: 0.845300018787384, 51.5: 0.847803702398935, 52: 0.850300014019012, 52.5: 0.852803676019539, 53: 0.855300009250640, 53.5: 0.857803649892077, 54: 0.860300004482269, 54.5: 0.862803624012168, 55: 0.865299999713897
};

function getLevelFromCpm(cpm) {
    let closestLevel = null;
    let minDifference = Infinity;
    for (const level in cpmTable) {
        const difference = Math.abs(cpmTable[level] - cpm);
        if (difference < minDifference) {
            minDifference = difference;
            closestLevel = level;
        }
    }
    return closestLevel;
}

function createBackgroundStyle(colors) {
    if (!colors || colors.length === 0) return '';
    const backgroundValue = colors.length === 1
        ? colors[0]
        : `linear-gradient(135deg, ${colors[0]} 30%, ${colors[1]} 70%)`;
    return `background: ${backgroundValue};`;
}

// Make functions available globally
window.stringToHslColor = stringToHslColor;
window.generateGradient = generateGradient;
window.renderPlayerBadge = renderPlayerBadge;
window.cpmTable = cpmTable;
window.getLevelFromCpm = getLevelFromCpm;
window.createBackgroundStyle = createBackgroundStyle;
