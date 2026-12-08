// ===== ゲームの せってい データ（エリア・モンスター・そうび） =====

const RARITIES = {
    1: { name: 'ノーマル', stars: '★', color: '#b8c0cc' },
    2: { name: 'レア', stars: '★★', color: '#4fa8ff' },
    3: { name: 'エピック', stars: '★★★', color: '#c066ff' },
    4: { name: 'レジェンド', stars: '★★★★', color: '#ffc83d' }
};

const SLOTS = {
    weapon: { name: 'ぶき', icon: '⚔️' },
    shield: { name: 'たて', icon: '🛡️' },
    armor: { name: 'よろい', icon: '🦺' },
    helmet: { name: 'かぶと', icon: '⛑️' },
    accessory: { name: 'アクセサリー', icon: '💍' }
};
const SLOT_ORDER = ['weapon', 'shield', 'armor', 'helmet', 'accessory'];

const AREAS = [
    {
        id: 1, name: 'はじまりの そうげん', icon: '🌾', recommendLv: 1,
        bg: 'linear-gradient(180deg,#6ec6ff 0%,#a8e6a1 60%,#5c9e4f 100%)',
        hp: 38, atk: 6, exp: 3, winExp: 10,
        monsters: [
            { id: 'm1a', name: 'グリーンワーム', emoji: '🐛', filter: 'none' },
            { id: 'm1b', name: 'ビッグラット', emoji: '🐀', filter: 'none' },
            { id: 'm1c', name: 'ワイルドボア', emoji: '🐗', filter: 'none' }
        ],
        boss: { id: 'b1', name: 'キングウルフ', emoji: '🐺', filter: 'drop-shadow(0 0 10px #ffd54a)' }
    },
    {
        id: 2, name: 'まよいの もり', icon: '🌲', recommendLv: 4,
        bg: 'linear-gradient(180deg,#1f4d2b 0%,#2f7a3e 55%,#173d20 100%)',
        hp: 100, atk: 12, exp: 5, winExp: 20,
        monsters: [
            { id: 'm2a', name: 'マッシュルン', emoji: '🍄', filter: 'none' },
            { id: 'm2b', name: 'フォレストスパイダー', emoji: '🕷️', filter: 'drop-shadow(0 0 6px #7dff7d)' },
            { id: 'm2c', name: 'ナイトオウル', emoji: '🦉', filter: 'none' }
        ],
        boss: { id: 'b2', name: 'トレントロード', emoji: '🌳', filter: 'drop-shadow(0 0 12px #9dff6b) saturate(1.4)' }
    },
    {
        id: 3, name: 'こおりの どうくつ', icon: '🧊', recommendLv: 7,
        bg: 'linear-gradient(180deg,#0d2b4a 0%,#2c6e9e 60%,#a7dcf5 100%)',
        hp: 180, atk: 20, exp: 8, winExp: 35,
        monsters: [
            { id: 'm3a', name: 'アイスバット', emoji: '🦇', filter: 'hue-rotate(180deg) drop-shadow(0 0 6px #8fe3ff)' },
            { id: 'm3b', name: 'ペンギンナイト', emoji: '🐧', filter: 'none' },
            { id: 'm3c', name: 'スノーゴーレム', emoji: '⛄', filter: 'drop-shadow(0 0 6px #ffffff)' }
        ],
        boss: { id: 'b3', name: 'フロストマンモス', emoji: '🦣', filter: 'hue-rotate(170deg) drop-shadow(0 0 14px #8fe3ff)' }
    },
    {
        id: 4, name: 'ほのおの かざん', icon: '🌋', recommendLv: 10,
        bg: 'linear-gradient(180deg,#2a0a05 0%,#8a1f0c 55%,#ff7a1a 100%)',
        hp: 300, atk: 32, exp: 12, winExp: 55,
        monsters: [
            { id: 'm4a', name: 'サラマンダー', emoji: '🦎', filter: 'hue-rotate(-80deg) saturate(2) drop-shadow(0 0 6px #ff7a1a)' },
            { id: 'm4b', name: 'マグマスコーピオン', emoji: '🦂', filter: 'drop-shadow(0 0 8px #ff3d00)' },
            { id: 'm4c', name: 'ほのおの オーガ', emoji: '👹', filter: 'drop-shadow(0 0 8px #ff7a1a)' }
        ],
        boss: { id: 'b4', name: 'ボルケーノドラゴン', emoji: '🐉', filter: 'hue-rotate(-110deg) saturate(1.8) drop-shadow(0 0 16px #ff5a1a)' }
    },
    {
        id: 5, name: 'やみの まおうじょう', icon: '🏰', recommendLv: 13,
        bg: 'linear-gradient(180deg,#05010f 0%,#2a0f4a 55%,#4b1a6e 100%)',
        hp: 450, atk: 46, exp: 16, winExp: 80,
        monsters: [
            { id: 'm5a', name: 'スケルトンナイト', emoji: '💀', filter: 'drop-shadow(0 0 8px #b98cff)' },
            { id: 'm5b', name: 'シャドウゴースト', emoji: '👻', filter: 'invert(1) hue-rotate(200deg) drop-shadow(0 0 8px #b98cff)' },
            { id: 'm5c', name: 'ヴァンパイア', emoji: '🧛', filter: 'drop-shadow(0 0 8px #ff3d6e)' }
        ],
        boss: { id: 'b5', name: 'まおう ダークロード', emoji: '👿', filter: 'drop-shadow(0 0 18px #c066ff) saturate(1.5)' }
    }
];

const BOSS_UNLOCK_WINS = 3; // ボスに ちょうせん するために たおす モンスターの かず

// --- そうびの なまえ ---
const THEME_WORDS = {
    1: ['ウッド', 'ブロンズ', 'ウィンド', 'ガイア'],
    2: ['リーフ', 'フォレスト', 'エルフ', 'シルフ'],
    3: ['アイアン', 'フロスト', 'ブリザード', 'クリスタル'],
    4: ['スチール', 'フレイム', 'ボルケーノ', 'ドラゴン'],
    5: ['ミスリル', 'サンダー', 'シャドウ', 'ホーリー']
};
const SLOT_WORDS = {
    weapon: ['ソード', 'アックス', 'ランス', 'ブレイド'],
    shield: ['バックラー', 'シールド', 'ガード', 'イージス'],
    armor: ['ベスト', 'メイル', 'アーマー', 'プレート'],
    helmet: ['キャップ', 'ヘルム', 'ホーンヘルム', 'クラウン'],
    accessory: ['リング', 'アミュレット', 'オーブ', 'エンブレム']
};

// エリアごとの いろ（metal = ほんたい、 dark = かげ）
const TIER_COLORS = {
    1: [{ metal: '#a0703c', dark: '#5e3d1c' }, { metal: '#cd8a45', dark: '#7a4a1e' }, { metal: '#7fd89a', dark: '#2f7a4a' }, { metal: '#e0b85a', dark: '#7a5a14' }],
    2: [{ metal: '#6bbf59', dark: '#2f6b25' }, { metal: '#2fa860', dark: '#145a30' }, { metal: '#a8f0c0', dark: '#3a8a5a' }, { metal: '#7fffd4', dark: '#1d8a6a' }],
    3: [{ metal: '#9aa6b2', dark: '#4a5560' }, { metal: '#8fd6ff', dark: '#2f6f9a' }, { metal: '#c8efff', dark: '#4a8ab0' }, { metal: '#e8f8ff', dark: '#6aa8d0' }],
    4: [{ metal: '#c0c8d0', dark: '#5a6470' }, { metal: '#ff6a2a', dark: '#8a2a0a' }, { metal: '#ff3d1a', dark: '#6a0a00' }, { metal: '#ff2a4a', dark: '#5a0010' }],
    5: [{ metal: '#d8e6ff', dark: '#6a7ea8' }, { metal: '#ffe14a', dark: '#9a7a00' }, { metal: '#7a4ab0', dark: '#2a0f4a' }, { metal: '#fff6c8', dark: '#c8a032' }]
};
const GEM_COLORS = { 1: '#d0d8e0', 2: '#3d8bff', 3: '#b040ff', 4: '#ffcf33' };

const WEAPON_BASE = [4, 8, 13, 20, 30];
const ARMOR_BASE = [3, 6, 10, 15, 22];
const RARITY_MUL = [1, 1.35, 1.75, 2.3];

function buildItemCatalog() {
    const items = {};
    for (let tier = 1; tier <= 5; tier++) {
        for (let rarity = 1; rarity <= 4; rarity++) {
            SLOT_ORDER.forEach(slot => {
                const mul = RARITY_MUL[rarity - 1];
                const w = WEAPON_BASE[tier - 1] * mul;
                const a = ARMOR_BASE[tier - 1] * mul;
                let atk = 0, def = 0;
                if (slot === 'weapon') atk = Math.round(w);
                if (slot === 'armor') def = Math.round(a);
                if (slot === 'shield') def = Math.round(a * 0.7);
                if (slot === 'helmet') def = Math.round(a * 0.5);
                if (slot === 'accessory') { atk = Math.round(w * 0.35); def = Math.round(a * 0.35); }
                const id = `${slot}-${tier}-${rarity}`;
                items[id] = {
                    id, slot, tier, rarity, atk, def,
                    name: THEME_WORDS[tier][rarity - 1] + SLOT_WORDS[slot][rarity - 1]
                };
            });
        }
    }
    return items;
}
const ITEMS = buildItemCatalog();
const MAX_PLUS = 5;

// きょうか（+1〜+5）を ふくめた のうりょく
function itemStats(itemId, plus = 0) {
    const it = ITEMS[itemId];
    if (!it) return { atk: 0, def: 0 };
    const bonus = v => (v > 0 ? v + Math.max(1, Math.ceil(v * 0.12)) * plus : 0);
    return { atk: bonus(it.atk), def: bonus(it.def) };
}

// ===== アイコン（SVG を プログラムで えがく） =====
let svgUid = 0;

function itemIconSVG(itemId, extraAttrs = '') {
    const it = ITEMS[itemId];
    if (!it) return '';
    const c = TIER_COLORS[it.tier][it.rarity - 1];
    const gem = GEM_COLORS[it.rarity];
    const uid = `g${++svgUid}`;
    const grad = `
        <defs>
            <linearGradient id="${uid}m" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/>
                <stop offset="0.35" stop-color="${c.metal}"/>
                <stop offset="1" stop-color="${c.dark}"/>
            </linearGradient>
            <radialGradient id="${uid}g" cx="0.35" cy="0.35" r="0.7">
                <stop offset="0" stop-color="#ffffff"/>
                <stop offset="0.4" stop-color="${gem}"/>
                <stop offset="1" stop-color="#1a1030"/>
            </radialGradient>
        </defs>`;
    const M = `url(#${uid}m)`;
    const G = `url(#${uid}g)`;
    const stroke = `stroke="#1a1030" stroke-width="2" stroke-linejoin="round"`;
    const v = it.rarity; // かたちの しゅるい
    let body = '';

    if (it.slot === 'weapon') {
        if (v === 1) { // ソード
            body = `<g transform="rotate(45 32 32)">
                <path d="M32 3 L37 12 L37 42 L27 42 L27 12 Z" fill="${M}" ${stroke}/>
                <line x1="32" y1="8" x2="32" y2="40" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>
                <rect x="20" y="41" width="24" height="5" rx="2" fill="${c.dark}" ${stroke}/>
                <rect x="29.5" y="46" width="5" height="11" fill="#5a3a1a" ${stroke}/>
                <circle cx="32" cy="59" r="3.5" fill="${G}" ${stroke}/></g>`;
        } else if (v === 2) { // アックス
            body = `<g transform="rotate(30 32 32)">
                <rect x="29.5" y="6" width="5" height="54" rx="2" fill="#6a4320" ${stroke}/>
                <path d="M34 10 C50 6 58 18 56 30 C50 26 42 26 34 28 Z" fill="${M}" ${stroke}/>
                <path d="M30 12 C20 12 14 18 14 24 C20 22 25 23 30 25 Z" fill="${M}" ${stroke}/>
                <circle cx="32" cy="18" r="4" fill="${G}" ${stroke}/></g>`;
        } else if (v === 3) { // ランス
            body = `<g transform="rotate(40 32 32)">
                <rect x="30" y="20" width="4" height="42" rx="2" fill="${c.dark}" ${stroke}/>
                <path d="M32 1 L40 14 L35 22 L29 22 L24 14 Z" fill="${M}" ${stroke}/>
                <path d="M22 22 L42 22 L38 27 L26 27 Z" fill="${M}" ${stroke}/>
                <circle cx="32" cy="15" r="3" fill="${G}"/>
                <rect x="29" y="44" width="6" height="4" fill="${G}" ${stroke}/></g>`;
        } else { // ブレイド（でんせつの だいけん）
            body = `<g transform="rotate(45 32 32)">
                <path d="M32 1 L40 10 L39 40 L25 40 L24 10 Z" fill="${M}" ${stroke}/>
                <path d="M32 6 L35 12 L34 36 L30 36 L29 12 Z" fill="${G}" opacity=".85"/>
                <path d="M14 40 C20 44 26 40 32 44 C38 40 44 44 50 40 L48 46 L16 46 Z" fill="${c.dark}" ${stroke}/>
                <rect x="29" y="46" width="6" height="11" fill="#3a2410" ${stroke}/>
                <path d="M32 56 L36 60 L32 64 L28 60 Z" fill="${G}" ${stroke}/></g>`;
        }
    } else if (it.slot === 'shield') {
        if (v === 1) {
            body = `<circle cx="32" cy="32" r="26" fill="${M}" ${stroke}/>
                <circle cx="32" cy="32" r="20" fill="none" stroke="${c.dark}" stroke-width="3"/>
                <circle cx="32" cy="32" r="7" fill="${G}" ${stroke}/>`;
        } else if (v === 2) {
            body = `<path d="M10 8 L54 8 L54 28 C54 44 44 54 32 60 C20 54 10 44 10 28 Z" fill="${M}" ${stroke}/>
                <path d="M32 12 L32 54 M14 26 L50 26" stroke="${c.dark}" stroke-width="5"/>
                <circle cx="32" cy="26" r="5" fill="${G}" ${stroke}/>`;
        } else if (v === 3) {
            body = `<rect x="12" y="4" width="40" height="56" rx="6" fill="${M}" ${stroke}/>
                <rect x="17" y="9" width="30" height="46" rx="4" fill="none" stroke="${c.dark}" stroke-width="3"/>
                <path d="M32 16 L40 30 L32 46 L24 30 Z" fill="${G}" ${stroke}/>`;
        } else {
            body = `<path d="M2 20 L12 12 L10 26 Z M62 20 L52 12 L54 26 Z" fill="${GEM_COLORS[4]}" ${stroke}/>
                <path d="M12 6 L52 6 L52 28 C52 44 44 54 32 61 C20 54 12 44 12 28 Z" fill="${M}" ${stroke}/>
                <path d="M32 14 L35.5 24 L46 24 L37.5 30 L41 41 L32 34 L23 41 L26.5 30 L18 24 L28.5 24 Z" fill="${G}" ${stroke}/>`;
        }
    } else if (it.slot === 'armor') {
        const pads = v >= 2 ? `<ellipse cx="13" cy="18" rx="9" ry="7" fill="${M}" ${stroke}/><ellipse cx="51" cy="18" rx="9" ry="7" fill="${M}" ${stroke}/>` : '';
        const spikes = v >= 3 ? `<path d="M6 14 L4 6 L12 12 Z M58 14 L60 6 L52 12 Z" fill="${c.dark}" ${stroke}/>` : '';
        const core = v >= 4 ? `<circle cx="32" cy="30" r="7" fill="${G}" ${stroke}/>` : `<circle cx="32" cy="30" r="4" fill="${G}" ${stroke}/>`;
        body = `${spikes}<path d="M18 10 L26 14 L32 12 L38 14 L46 10 L50 22 L46 26 L46 56 L18 56 L18 26 L14 22 Z" fill="${M}" ${stroke}/>
            <path d="M24 38 L40 38 M24 46 L40 46" stroke="${c.dark}" stroke-width="3"/>
            ${pads}${core}`;
    } else if (it.slot === 'helmet') {
        if (v === 4) { // クラウン
            body = `<path d="M8 50 L8 20 L20 32 L32 12 L44 32 L56 20 L56 50 Z" fill="${M}" ${stroke}/>
                <rect x="8" y="46" width="48" height="8" rx="2" fill="${c.dark}" ${stroke}/>
                <circle cx="32" cy="38" r="6" fill="${G}" ${stroke}/>
                <circle cx="18" cy="42" r="3" fill="${G}"/><circle cx="46" cy="42" r="3" fill="${G}"/>`;
        } else {
            const horns = v === 3 ? `<path d="M12 26 C4 20 4 8 8 2 C10 12 16 18 20 20 Z M52 26 C60 20 60 8 56 2 C54 12 48 18 44 20 Z" fill="#f2e6c8" ${stroke}/>` : '';
            const crest = v === 2 ? `<path d="M30 6 C34 0 44 2 48 8 C42 8 38 10 34 14 Z" fill="${GEM_COLORS[2]}" ${stroke}/>` : '';
            body = `${horns}${crest}<path d="M10 40 C10 20 20 10 32 10 C44 10 54 20 54 40 L54 48 L10 48 Z" fill="${M}" ${stroke}/>
                <rect x="8" y="44" width="48" height="8" rx="3" fill="${c.dark}" ${stroke}/>
                <path d="M32 12 L32 44" stroke="${c.dark}" stroke-width="3"/>
                <circle cx="32" cy="30" r="4" fill="${G}" ${stroke}/>`;
        }
    } else { // accessory
        if (v === 1) {
            body = `<circle cx="32" cy="38" r="17" fill="none" stroke="${c.dark}" stroke-width="9"/>
                <circle cx="32" cy="38" r="17" fill="none" stroke="${M}" stroke-width="5"/>
                <path d="M32 8 L41 19 L32 28 L23 19 Z" fill="${G}" ${stroke}/>`;
        } else if (v === 2) {
            body = `<path d="M14 4 C14 22 24 30 32 32 C40 30 50 22 50 4" fill="none" stroke="${c.dark}" stroke-width="3" stroke-dasharray="3 2"/>
                <path d="M32 26 L46 40 L32 60 L18 40 Z" fill="${M}" ${stroke}/>
                <circle cx="32" cy="42" r="7" fill="${G}" ${stroke}/>`;
        } else if (v === 3) {
            body = `<path d="M18 54 L46 54 L42 60 L22 60 Z" fill="${c.dark}" ${stroke}/>
                <circle cx="32" cy="30" r="22" fill="${G}" ${stroke}/>
                <circle cx="32" cy="30" r="22" fill="${M}" opacity=".35"/>
                <ellipse cx="24" cy="21" rx="6" ry="4" fill="#fff" opacity=".7"/>`;
        } else {
            body = `<circle cx="32" cy="32" r="27" fill="${M}" ${stroke}/>
                <circle cx="32" cy="32" r="21" fill="${c.dark}" ${stroke}/>
                <path d="M32 12 L37 26 L52 26 L40 35 L45 50 L32 41 L19 50 L24 35 L12 26 L27 26 Z" fill="${G}" ${stroke}/>`;
        }
    }
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" ${extraAttrs}>${grad}${body}</svg>`;
}

// ゆうしゃの すがた（そうびが みためにも はんえいされる）
function heroSVG(equipped) {
    const place = (slot, x, y, size) => {
        const id = equipped && equipped[slot];
        if (!id) return '';
        return itemIconSVG(id, `x="${x}" y="${y}" width="${size}" height="${size}"`);
    };
    const hasArmor = equipped && equipped.armor;
    const hasHelmet = equipped && equipped.helmet;
    return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" class="hero-svg">
        <path d="M34 44 L66 44 L76 108 L24 108 Z" fill="#b3202a" stroke="#1a1030" stroke-width="2"/>
        <rect x="38" y="84" width="10" height="26" rx="3" fill="#3a3a5a" stroke="#1a1030" stroke-width="2"/>
        <rect x="52" y="84" width="10" height="26" rx="3" fill="#3a3a5a" stroke="#1a1030" stroke-width="2"/>
        <rect x="35" y="106" width="14" height="8" rx="3" fill="#5a3a1a" stroke="#1a1030" stroke-width="2"/>
        <rect x="51" y="106" width="14" height="8" rx="3" fill="#5a3a1a" stroke="#1a1030" stroke-width="2"/>
        <rect x="36" y="44" width="28" height="44" rx="6" fill="#2f5fb3" stroke="#1a1030" stroke-width="2"/>
        <rect x="36" y="74" width="28" height="6" fill="#5a3a1a"/>
        <rect x="26" y="48" width="10" height="28" rx="5" fill="#2f5fb3" stroke="#1a1030" stroke-width="2"/>
        <rect x="64" y="48" width="10" height="28" rx="5" fill="#2f5fb3" stroke="#1a1030" stroke-width="2"/>
        <circle cx="50" cy="28" r="15" fill="#ffd9b3" stroke="#1a1030" stroke-width="2"/>
        ${hasHelmet ? '' : '<path d="M35 26 C35 10 65 10 65 26 C60 18 54 16 50 20 C46 16 40 18 35 26 Z" fill="#3b2412"/>'}
        <circle cx="44" cy="30" r="2.2" fill="#1a1030"/><circle cx="56" cy="30" r="2.2" fill="#1a1030"/>
        <path d="M45 37 Q50 40 55 37" stroke="#1a1030" stroke-width="1.8" fill="none"/>
        ${hasArmor ? place('armor', 30, 40, 40) : ''}
        ${place('helmet', 30, 3, 40)}
        ${place('accessory', 44, 60, 12)}
        ${place('weapon', 58, 22, 46)}
        ${place('shield', 2, 50, 36)}
    </svg>`;
}
