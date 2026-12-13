// ===== ゲームの せってい データ（エリア・モンスター・そうび） =====

const RARITIES = {
    1: { name: 'ノーマル', label: 'N', stars: '★', color: '#b8c0cc' },
    2: { name: 'レア', label: 'R', stars: '★★', color: '#4fa8ff' },
    3: { name: 'エピック', label: 'SR', stars: '★★★', color: '#c066ff' },
    4: { name: 'レジェンド', label: 'SSR', stars: '★★★★', color: '#ffc83d' }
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
            { id: 'm1a', name: 'グリーンワーム', emoji: '🐛', filter: 'none', sprite: 'm1a-green-worm.webp' },
            { id: 'm1b', name: 'ビッグラット', emoji: '🐀', filter: 'none', sprite: 'm1b-big-rat.webp' },
            { id: 'm1c', name: 'ワイルドボア', emoji: '🐗', filter: 'none', sprite: 'm1c-wild-boar.webp' }
        ],
        boss: { id: 'b1', name: 'キングウルフ', emoji: '🐺', filter: 'drop-shadow(0 0 10px #ffd54a)', sprite: 'b1-king-wolf.webp' }
    },
    {
        id: 2, name: 'まよいの もり', icon: '🌲', recommendLv: 4,
        bg: 'linear-gradient(180deg,#1f4d2b 0%,#2f7a3e 55%,#173d20 100%)',
        hp: 100, atk: 12, exp: 5, winExp: 20,
        monsters: [
            { id: 'm2a', name: 'マッシュルン', emoji: '🍄', filter: 'none', sprite: 'm2a-mushroom.webp' },
            { id: 'm2b', name: 'フォレストスパイダー', emoji: '🕷️', filter: 'drop-shadow(0 0 6px #7dff7d)', sprite: 'm2b-forest-spider.webp' },
            { id: 'm2c', name: 'ナイトオウル', emoji: '🦉', filter: 'none', sprite: 'm2c-night-owl.webp' }
        ],
        boss: { id: 'b2', name: 'トレントロード', emoji: '🌳', filter: 'drop-shadow(0 0 12px #9dff6b)', sprite: 'b2-treant-lord.webp' }
    },
    {
        id: 3, name: 'こおりの どうくつ', icon: '🧊', recommendLv: 7,
        bg: 'linear-gradient(180deg,#0d2b4a 0%,#2c6e9e 60%,#a7dcf5 100%)',
        hp: 180, atk: 20, exp: 8, winExp: 35,
        monsters: [
            { id: 'm3a', name: 'アイスバット', emoji: '🦇', filter: 'drop-shadow(0 0 6px #8fe3ff)', sprite: 'm3a-ice-bat.webp' },
            { id: 'm3b', name: 'ペンギンナイト', emoji: '🐧', filter: 'none', sprite: 'm3b-penguin-knight.webp' },
            { id: 'm3c', name: 'スノーゴーレム', emoji: '⛄', filter: 'drop-shadow(0 0 6px #ffffff)', sprite: 'm3c-snow-golem.webp' }
        ],
        boss: { id: 'b3', name: 'フロストマンモス', emoji: '🦣', filter: 'drop-shadow(0 0 14px #8fe3ff)', sprite: 'b3-frost-mammoth.webp' }
    },
    {
        id: 4, name: 'ほのおの かざん', icon: '🌋', recommendLv: 10,
        bg: 'linear-gradient(180deg,#2a0a05 0%,#8a1f0c 55%,#ff7a1a 100%)',
        hp: 300, atk: 32, exp: 12, winExp: 55,
        monsters: [
            { id: 'm4a', name: 'サラマンダー', emoji: '🦎', filter: 'drop-shadow(0 0 6px #ff7a1a)', sprite: 'm4a-salamander.webp' },
            { id: 'm4b', name: 'マグマスコーピオン', emoji: '🦂', filter: 'drop-shadow(0 0 8px #ff3d00)', sprite: 'm4b-magma-scorpion.webp' },
            { id: 'm4c', name: 'ほのおの オーガ', emoji: '👹', filter: 'drop-shadow(0 0 8px #ff7a1a)', sprite: 'm4c-fire-ogre.webp' }
        ],
        boss: { id: 'b4', name: 'ボルケーノドラゴン', emoji: '🐉', filter: 'drop-shadow(0 0 16px #ff5a1a)', sprite: 'b4-volcano-dragon.webp' }
    },
    {
        id: 5, name: 'やみの まおうじょう', icon: '🏰', recommendLv: 13,
        bg: 'linear-gradient(180deg,#05010f 0%,#2a0f4a 55%,#4b1a6e 100%)',
        hp: 450, atk: 46, exp: 16, winExp: 80,
        monsters: [
            { id: 'm5a', name: 'スケルトンナイト', emoji: '💀', filter: 'drop-shadow(0 0 8px #b98cff)', sprite: 'm5a-skeleton-knight.webp' },
            { id: 'm5b', name: 'シャドウゴースト', emoji: '👻', filter: 'drop-shadow(0 0 8px #b98cff)', sprite: 'm5b-shadow-ghost.webp' },
            { id: 'm5c', name: 'ヴァンパイア', emoji: '🧛', filter: 'drop-shadow(0 0 8px #ff3d6e)', sprite: 'm5c-vampire.webp' }
        ],
        boss: { id: 'b5', name: 'まおう ダークロード', emoji: '👿', filter: 'drop-shadow(0 0 18px #c066ff)', sprite: 'b5-dark-lord.webp' }
    }
];

const BOSS_UNLOCK_WINS = 3; // ボスに ちょうせん するために たおす モンスターの かず

function renderMonsterVisual(target, monster) {
    target.textContent = monster.emoji;
    if (!monster.sprite) return;

    const image = document.createElement('img');
    image.className = 'monster-sprite';
    image.alt = ''; // モンスターの 名前や ボスラベルは べつに 表示する
    image.draggable = false;
    image.addEventListener('error', () => {
        if (image.parentNode === target) target.textContent = monster.emoji;
    }, { once: true });
    target.replaceChildren(image);
    image.src = `assets/monsters/samples/${monster.sprite}`;
}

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

// そうび 1こ ぶんの せんとうりょく
function itemPower(s) {
    return s.atk * 10 + s.def * 8;
}

// N / R / SR / SSR の バッジ
function rarityBadge(r) {
    return `<span class="rbadge r${r}">${RARITIES[r].label}</span>`;
}

// ===== アイコン（SVG を プログラムで えがく） =====
let svgUid = 0;

function itemIconSVG(itemId, extraAttrs = '', opts = {}) {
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
    const r = it.rarity;
    const rc = RARITIES[r].color;
    const anim = opts.still !== true;
    // レア度に おうじた ひかり
    const glowDef = r >= 2 ? `
        <filter id="${uid}f" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="${[0, 0, 1.6, 2.4, 3.2][r]}" result="b"/>
            <feFlood flood-color="${rc}" flood-opacity="${r === 4 ? 1 : 0.85}"/>
            <feComposite in2="b" operator="in" result="g"/>
            <feMerge><feMergeNode in="g"/>${r >= 3 ? '<feMergeNode in="g"/>' : ''}<feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="${uid}a" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="${rc}" stop-opacity="${r === 4 ? 0.75 : 0.5}"/>
            <stop offset="1" stop-color="${rc}" stop-opacity="0"/>
        </radialGradient>` : '';
    let back = '';
    if (r >= 2 && !opts.onHero) {
        back = `<circle cx="32" cy="32" r="31" fill="url(#${uid}a)"/>`;
        if (r === 4 && anim) {
            const rays = [0, 45, 90, 135].map(a => `<path d="M32 32 L29 0 L35 0 Z M32 32 L29 64 L35 64 Z" transform="rotate(${a} 32 32)"/>`).join('');
            back += `<g fill="${rc}" opacity=".35">${rays}<animateTransform attributeName="transform" type="rotate" from="0 32 32" to="360 32 32" dur="9s" repeatCount="indefinite"/></g>`;
        }
    }
    const fx = r >= 2 && anim ? elementParticles(it.tier, r, opts.onHero) : '';
    const sparkles = r >= 3 && anim ? sparkleStars(r) : '';
    const glowAttr = r >= 2 ? `filter="url(#${uid}f)"` : '';
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" overflow="visible" ${extraAttrs}>${grad}<defs>${glowDef}</defs>${back}<g ${glowAttr}>${body}</g>${fx}${sparkles}</svg>`;
}

// キラキラ（4つの とげの ほし）
function sparkleStar(x, y, s, delay, color = '#fff') {
    return `<g transform="translate(${x} ${y})"><path d="M0 ${-s} Q0 0 ${s} 0 Q0 0 0 ${s} Q0 0 ${-s} 0 Q0 0 0 ${-s} Z" fill="${color}" opacity="0">
        <animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${delay}s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="scale" values="0.3;1.2;0.3" dur="1.8s" begin="${delay}s" repeatCount="indefinite"/></path></g>`;
}
function sparkleStars(rarity) {
    const pts = [[10, 12, 5, 0], [54, 18, 4, 0.6], [50, 54, 5, 1.1], [14, 50, 3.5, 0.3]];
    const use = rarity === 4 ? pts : pts.slice(0, 2);
    return use.map(([x, y, s, d]) => sparkleStar(x, y, s, d, rarity === 4 ? '#fffbe0' : '#ffffff')).join('');
}

// エリアごとの ぞくせいエフェクト（かぜ・は・こおり・ほのお・かみなり）
function elementParticles(tier, rarity, onHero) {
    const shapes = {
        1: '<circle r="2.2" fill="#fff3b0"/>',
        2: '<ellipse rx="3.2" ry="1.6" fill="#7dff9a" transform="rotate(-30)"/>',
        3: '<path d="M0 -3.5 L2.2 0 L0 3.5 L-2.2 0 Z" fill="#dff6ff" stroke="#8fe3ff" stroke-width=".6"/>',
        4: '<path d="M0 -4 C2.6 -1 2.6 2.5 0 3.5 C-2.6 2.5 -2.6 -1 0 -4 Z" fill="#ffb03d" stroke="#ff4a1a" stroke-width=".6"/>',
        5: '<path d="M1 -4.5 L-2 0.5 L0.4 0.5 L-1 4.5 L2.4 -1 L0 -1 Z" fill="#fff36a" stroke="#c066ff" stroke-width=".6"/>'
    };
    const count = onHero ? rarity - 1 : rarity;
    const xs = [16, 46, 30, 8, 56];
    let out = '';
    for (let i = 0; i < count; i++) {
        const dur = 1.6 + (i % 3) * 0.4;
        const delay = (i * 0.45).toFixed(2);
        out += `<g transform="translate(${xs[i]} ${50 - (i % 2) * 8})"><g opacity="0">${shapes[tier]}
            <animateTransform attributeName="transform" type="translate" values="0 0; ${i % 2 ? 4 : -4} -26" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;1;0" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></g></g>`;
    }
    return out;
}

// そうびの なかで いちばん たかい レア度
function bestRarity(equipped) {
    let best = 0;
    SLOT_ORDER.forEach(slot => {
        const id = equipped && equipped[slot];
        if (id && ITEMS[id]) best = Math.max(best, ITEMS[id].rarity);
    });
    return best;
}
function legendCount(equipped) {
    return SLOT_ORDER.filter(slot => equipped && equipped[slot] && ITEMS[equipped[slot]] && ITEMS[equipped[slot]].rarity === 4).length;
}

// ゆうしゃの すがた（そうびが みためにも はんえいされる）
function heroSVG(equipped) {
    const place = (slot, x, y, size) => {
        const id = equipped && equipped[slot];
        if (!id) return '';
        return itemIconSVG(id, `x="${x}" y="${y}" width="${size}" height="${size}"`, { onHero: true });
    };
    const hasArmor = equipped && equipped.armor;
    const hasHelmet = equipped && equipped.helmet;
    const best = bestRarity(equipped);
    const legends = legendCount(equipped);
    const uid = `h${++svgUid}`;
    const c = best ? RARITIES[best].color : '#ffffff';

    // うしろの オーラ
    let aura = '';
    if (best >= 2) {
        aura += `<defs><radialGradient id="${uid}a" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stop-color="${c}" stop-opacity="${best === 4 ? 0.8 : 0.55}"/>
                <stop offset="0.6" stop-color="${c}" stop-opacity="0.2"/>
                <stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
            <ellipse cx="70" cy="72" rx="62" ry="70" fill="url(#${uid}a)">
                <animate attributeName="opacity" values=".7;1;.7" dur="2.4s" repeatCount="indefinite"/></ellipse>`;
    }
    if (best >= 3) {
        const n = best === 4 ? 12 : 8;
        let rays = '';
        for (let i = 0; i < n; i++) rays += `<path d="M70 72 L66 -10 L74 -10 Z" transform="rotate(${(360 / n) * i} 70 72)"/>`;
        aura += `<g fill="${c}" opacity="${best === 4 ? 0.32 : 0.22}">${rays}
            <animateTransform attributeName="transform" type="rotate" from="0 70 72" to="360 70 72" dur="${best === 4 ? 10 : 16}s" repeatCount="indefinite"/></g>`;
    }
    // あしもとの まほうじん
    let circle = '';
    if (best >= 2) {
        circle = `<g transform="translate(70 140) scale(1 .28)">
            <g><circle r="46" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="10 5" opacity=".9"/>
            <circle r="36" fill="none" stroke="${c}" stroke-width="2" opacity=".7"/>
            ${best >= 3 ? `<path d="M0 -36 L31 18 L-31 18 Z M0 36 L31 -18 L-31 -18 Z" fill="none" stroke="${c}" stroke-width="2" opacity=".8"/>` : ''}
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite"/></g></g>`;
    }
    // たちのぼる ひかりの つぶ
    let rise = '';
    const pc = best >= 2 ? 2 + best + legends * 2 : 0;
    for (let i = 0; i < pc; i++) {
        const x = 22 + ((i * 37) % 96);
        const dur = 2 + (i % 4) * 0.5;
        rise += `<circle cx="${x}" cy="140" r="${1.2 + (i % 3) * 0.6}" fill="${i % 3 === 0 ? '#ffffff' : c}" opacity="0">
            <animate attributeName="cy" values="140;20" dur="${dur}s" begin="${(i * 0.37).toFixed(2)}s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="${dur}s" begin="${(i * 0.37).toFixed(2)}s" repeatCount="indefinite"/></circle>`;
    }
    const front = legends >= 1
        ? [[24, 30, 5, 0], [118, 46, 4, 0.7], [112, 110, 5, 1.2], [30, 100, 3.5, 0.4]].slice(0, 1 + legends).map(([x, y, s, d]) => sparkleStar(x, y, s, d, '#fffbe0')).join('')
        : '';

    return `<svg viewBox="0 0 140 156" xmlns="http://www.w3.org/2000/svg" class="hero-svg" overflow="visible">
        ${aura}${circle}
        <g transform="translate(20 22)">
        <ellipse cx="50" cy="116" rx="30" ry="5" fill="#000" opacity=".35"/>
        <path d="M34 44 L66 44 L78 110 L22 110 Z" fill="${best === 4 ? '#c8102e' : '#b3202a'}" stroke="#1a1030" stroke-width="2"/>
        ${best >= 3 ? `<path d="M24 104 L76 104 L78 110 L22 110 Z" fill="${c}" opacity=".9"/>` : ''}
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
        <circle cx="44.8" cy="29.2" r=".7" fill="#fff"/><circle cx="56.8" cy="29.2" r=".7" fill="#fff"/>
        <path d="M45 37 Q50 40 55 37" stroke="#1a1030" stroke-width="1.8" fill="none"/>
        ${hasArmor ? place('armor', 28, 38, 44) : ''}
        ${place('helmet', 28, equipped && equipped.helmet && ITEMS[equipped.helmet].rarity === 4 ? -12 : 1, 44)}
        ${place('accessory', 43, 60, 14)}
        ${place('shield', -2, 46, 42)}
        ${place('weapon', 56, 14, 56)}
        </g>
        ${rise}${front}
    </svg>`;
}
