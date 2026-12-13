document.addEventListener('DOMContentLoaded', () => {
    attachEventListeners();
    updateTopScreen();
    quest.loadWords().then(ok => {
        if (!ok) showErrorMessage('もんだいデータの よみこみに しっぱい しました。');
        updateTopScreen();
    });
});

function showErrorMessage(message) {
    const div = document.createElement('div');
    div.className = 'toast error';
    div.textContent = message;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 5000);
}

function allWordList() {
    return AREAS.flatMap(a => quest.words[a.id] || []);
}

// ---------- むら（トップ） ----------
function updateTopScreen() {
    const d = quest.data;
    const s = GameStorage.heroStats(d);
    document.getElementById('top-hero').innerHTML = heroSVG(d.equipped);
    document.getElementById('top-power').textContent = s.power.toLocaleString();
    setAuraClass(document.querySelector('.hero-window'), bestRarity(d.equipped));
    document.getElementById('hero-name').textContent = d.heroName;
    document.getElementById('hero-level').textContent = `Lv.${d.level}`;
    document.getElementById('stat-hp').textContent = s.maxHp;
    document.getElementById('stat-atk').textContent = s.atk;
    document.getElementById('stat-def').textContent = s.def;
    const need = GameStorage.expToNext(d.level);
    document.getElementById('exp-fill').style.width = `${(d.exp / need) * 100}%`;
    document.getElementById('exp-text').textContent = `つぎの レベルまで あと ${need - d.exp} EXP`;

    const words = allWordList();
    const mastered = words.filter(w => GameStorage.isMastered(d.wordStats[w.id])).length;
    document.getElementById('mastered-count').textContent = `${mastered} / ${words.length || '-'}`;
    document.getElementById('item-count').textContent = `${Object.keys(d.inventory).length} / ${Object.keys(ITEMS).length}`;
    document.getElementById('title-badge').classList.toggle('hidden', !d.cleared);
    document.getElementById('sound-button').textContent = d.sound ? '🔊 おと ON' : '🔇 おと OFF';
}

function setAuraClass(el, best) {
    if (!el) return;
    el.classList.remove('aura-1', 'aura-2', 'aura-3', 'aura-4');
    if (best) el.classList.add(`aura-${best}`);
}

// すうじが いきおいよく かわる
function countUp(el, from, to, ms = 700) {
    const start = performance.now();
    const step = now => {
        const t = Math.min(1, (now - start) / ms);
        const v = Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3)));
        el.textContent = v.toLocaleString();
        if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function renameHero() {
    const name = prompt('ゆうしゃの なまえを いれてね（8もじまで）', quest.data.heroName);
    if (name === null) return;
    const trimmed = name.trim().slice(0, 8);
    if (trimmed) {
        quest.data.heroName = trimmed;
        quest.save();
        updateTopScreen();
    }
}

function toggleSound() {
    quest.data.sound = !quest.data.sound;
    sfx.enabled = quest.data.sound;
    quest.save();
    updateTopScreen();
    sfx.play('select');
}

function goTop() {
    quest.battle = null;
    updateTopScreen();
    quest.switchScreen('top-screen');
}

// ---------- ちず ----------
function showMap() {
    const d = quest.data;
    const list = document.getElementById('area-list');
    list.innerHTML = '';
    AREAS.forEach(area => {
        const unlocked = area.id <= d.unlockedArea;
        const prog = GameStorage.areaProgress(d, area.id);
        const card = document.createElement('div');
        card.className = 'area-card' + (unlocked ? '' : ' locked');
        card.style.background = area.bg;
        if (!unlocked) {
            card.innerHTML = `<div class="area-icon">🔒</div>
                <div class="area-info"><div class="area-name">？？？</div>
                <div class="area-sub">まえの エリアの ボスを たおすと いけるよ</div></div>`;
        } else {
            const winsTo = Math.min(prog.wins, BOSS_UNLOCK_WINS);
            const dots = '●'.repeat(winsTo) + '○'.repeat(BOSS_UNLOCK_WINS - winsTo);
            const bossReady = prog.wins >= BOSS_UNLOCK_WINS;
            const words = quest.words[area.id] || [];
            const mastered = words.filter(w => GameStorage.isMastered(d.wordStats[w.id])).length;
            card.innerHTML = `
                <div class="area-icon">${area.icon}</div>
                <div class="area-info">
                    <div class="area-name">${area.name}${prog.bossWins ? ' <span class="clear-mark">CLEAR</span>' : ''}</div>
                    <div class="area-sub">めやす Lv.${area.recommendLv}〜　おぼえた ことば ${mastered}/${words.length}</div>
                    <div class="area-sub">ボスまで ${dots}　<span class="boss-rule">🃏 ボスは しんけいすいじゃく</span></div>
                </div>
                <div class="area-buttons">
                    <button class="area-btn fight">⚔️ たたかう</button>
                    <button class="area-btn boss" ${bossReady ? '' : 'disabled'}>${bossReady ? '<span></span> ボス' : '🔒 ボス'}</button>
                </div>`;
            card.querySelector('.fight').addEventListener('click', () => { sfx.play('select'); quest.startBattle(area.id, false); });
            if (bossReady) renderMonsterVisual(card.querySelector('.area-btn.boss span'), area.boss);
            card.querySelector('.boss').addEventListener('click', () => {
                if (!bossReady) return;
                sfx.play('select');
                quest.startBattle(area.id, true);
            });
        }
        list.appendChild(card);
    });
    quest.switchScreen('map-screen');
}

// ---------- そうび ----------
let currentEquipSlot = 'weapon';
let lastEquipPower = null;

function showEquip() {
    lastEquipPower = null;
    renderEquip();
    quest.switchScreen('equip-screen');
}

function renderEquip() {
    const d = quest.data;
    const s = GameStorage.heroStats(d);
    const heroEl = document.getElementById('equip-hero');
    heroEl.innerHTML = heroSVG(d.equipped);
    setAuraClass(document.querySelector('.equip-top'), bestRarity(d.equipped));
    document.getElementById('equip-stats').innerHTML =
        `<div class="power-box"><span class="power-label">せんとうりょく</span><span id="equip-power" class="power-value">${s.power.toLocaleString()}</span></div>
         <div>❤️ HP <b>${s.maxHp}</b></div><div>⚔️ こうげき <b>${s.atk}</b></div><div>🛡️ ぼうぎょ <b>${s.def}</b></div>`;
    if (lastEquipPower !== null && lastEquipPower !== s.power) {
        countUp(document.getElementById('equip-power'), lastEquipPower, s.power);
        const diff = s.power - lastEquipPower;
        const pop = document.createElement('div');
        pop.className = 'power-pop ' + (diff > 0 ? 'up' : 'down');
        pop.textContent = (diff > 0 ? '▲ +' : '▼ ') + diff.toLocaleString();
        document.querySelector('.equip-top').appendChild(pop);
        setTimeout(() => pop.remove(), 1400);
        heroEl.classList.remove('equip-flash'); void heroEl.offsetWidth; heroEl.classList.add('equip-flash');
    }
    lastEquipPower = s.power;

    const slotsEl = document.getElementById('equip-slots');
    slotsEl.innerHTML = '';
    SLOT_ORDER.forEach(slot => {
        const id = d.equipped[slot];
        const btn = document.createElement('button');
        btn.className = 'slot-tab' + (slot === currentEquipSlot ? ' active' : '') + (id ? ` rarity-${ITEMS[id].rarity}` : '');
        btn.innerHTML = `${id ? rarityBadge(ITEMS[id].rarity) : ''}<div class="slot-icon">${id ? itemIconSVG(id) : `<span class="slot-empty">${SLOTS[slot].icon}</span>`}</div>
            <div class="slot-name">${SLOTS[slot].name}</div>`;
        btn.addEventListener('click', () => { currentEquipSlot = slot; sfx.play('select'); renderEquip(); });
        slotsEl.appendChild(btn);
    });

    const current = d.equipped[currentEquipSlot];
    const curStats = current ? itemStats(current, d.inventory[current]) : { atk: 0, def: 0 };
    const owned = Object.keys(d.inventory)
        .filter(id => ITEMS[id] && ITEMS[id].slot === currentEquipSlot)
        .sort((a, b) => {
            const sa = itemStats(a, d.inventory[a]), sb = itemStats(b, d.inventory[b]);
            return (sb.atk + sb.def) - (sa.atk + sa.def);
        });

    const list = document.getElementById('equip-list');
    list.innerHTML = '';
    if (owned.length === 0) {
        list.innerHTML = `<div class="empty-note">まだ ${SLOTS[currentEquipSlot].name}を もっていないよ。<br>モンスターを たおして たからばこを あけよう！</div>`;
        return;
    }
    owned.forEach(id => {
        const it = ITEMS[id];
        const plus = d.inventory[id];
        const st = itemStats(id, plus);
        const isOn = id === current;
        const diff = itemPower(st) - itemPower(curStats);
        const diffText = isOn ? '<span class="equipped-tag">そうびちゅう</span>'
            : `<span class="diff ${diff > 0 ? 'up' : diff < 0 ? 'down' : ''}">${diff > 0 ? '▲+' + diff : diff < 0 ? '▼' + diff : '±0'}</span><span class="diff-label">せんとうりょく</span>`;
        const card = document.createElement('button');
        card.className = `item-card rarity-${it.rarity}` + (isOn ? ' on' : '');
        card.innerHTML = `
            <div class="item-icon">${itemIconSVG(id)}</div>
            <div class="item-body">
                <div class="item-name">${it.name}${plus ? ` <span class="plus">+${plus}</span>` : ''}</div>
                <div class="item-rarity">${rarityBadge(it.rarity)} <span style="color:${RARITIES[it.rarity].color}">${RARITIES[it.rarity].stars}</span></div>
                <div class="item-stats">${statText(st)}</div>
            </div>
            <div class="item-diff">${diffText}</div>`;
        card.addEventListener('click', () => {
            if (isOn) return;
            quest.equip(id);
            renderEquip();
        });
        list.appendChild(card);
    });
}

// ---------- ずかん ----------
let currentBookTab = 'items';

function showBook() {
    renderBook();
    quest.switchScreen('book-screen');
}

function renderBook() {
    const d = quest.data;
    document.querySelectorAll('.book-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === currentBookTab));
    const body = document.getElementById('book-body');
    body.innerHTML = '';

    if (currentBookTab === 'items') {
        const total = Object.keys(ITEMS).length;
        const have = Object.keys(d.inventory).length;
        body.innerHTML = `<div class="book-progress">あつめた そうび <b>${have}</b> / ${total}</div>`;
        AREAS.forEach(area => {
            const sec = document.createElement('div');
            sec.className = 'book-section';
            sec.innerHTML = `<h3>${area.icon} ${area.name}の おたから</h3>`;
            const grid = document.createElement('div');
            grid.className = 'book-grid';
            for (let r = 1; r <= 4; r++) {
                SLOT_ORDER.forEach(slot => {
                    const id = `${slot}-${area.id}-${r}`;
                    const it = ITEMS[id];
                    const owned = d.inventory[id] !== undefined;
                    const cell = document.createElement('div');
                    cell.className = 'book-cell' + (owned ? ` rarity-${r}` : ' unknown');
                    cell.innerHTML = `${owned ? rarityBadge(r) : ''}<div class="book-icon">${itemIconSVG(id, '', { still: !owned })}</div>
                        <div class="book-name">${owned ? it.name + (d.inventory[id] ? ` +${d.inventory[id]}` : '') : '？？？'}</div>`;
                    cell.title = owned ? `${it.name} ${statText(itemStats(id, d.inventory[id]))}` : '？？？';
                    grid.appendChild(cell);
                });
            }
            sec.appendChild(grid);
            body.appendChild(sec);
        });
    } else if (currentBookTab === 'monsters') {
        const grid = document.createElement('div');
        grid.className = 'book-grid monsters';
        AREAS.forEach(area => {
            [...area.monsters, area.boss].forEach(m => {
                const n = d.monstersDefeated[m.id] || 0;
                const cell = document.createElement('div');
                cell.className = 'book-cell monster-cell' + (n ? '' : ' unknown') + (m === area.boss ? ' boss' : '');
                cell.innerHTML = `<div class="book-monster" style="filter:${n ? m.filter : 'brightness(0)'}"></div>
                    <div class="book-name">${n ? m.name : '？？？'}</div>
                    <div class="book-count">${n ? `${n}かい たおした` : area.name}</div>`;
                renderMonsterVisual(cell.querySelector('.book-monster'), m);
                grid.appendChild(cell);
            });
        });
        body.appendChild(grid);
    } else {
        const words = allWordList();
        const mastered = words.filter(w => GameStorage.isMastered(d.wordStats[w.id])).length;
        body.innerHTML = `<div class="book-progress">おぼえた じゅくご <b>${mastered}</b> / ${words.length}
            <div class="book-legend">⭐ = せいかい 1かいごと（3つで おぼえた！）　ことばを おすと よみを きけるよ</div></div>`;
        AREAS.forEach(area => {
            const sec = document.createElement('div');
            sec.className = 'book-section';
            sec.innerHTML = `<h3>${area.icon} ${area.name}</h3>`;
            const grid = document.createElement('div');
            grid.className = 'word-grid';
            (quest.words[area.id] || []).forEach(w => {
                const st = d.wordStats[w.id];
                const seen = !!st;
                const known = st && st.c > 0;
                const stars = st ? Math.min(st.c, 3) : 0;
                const cell = document.createElement('button');
                cell.className = 'word-cell' + (GameStorage.isMastered(st) ? ' mastered' : '') + (seen ? '' : ' unseen') + (st && !st.last ? ' weak' : '');
                cell.innerHTML = `<ruby class="word-cell-kanji">${w.word}<rt>${known ? w.reading : '？？？'}</rt></ruby>
                    <div class="word-stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`;
                if (known) cell.addEventListener('click', () => sfx.speak(w.reading));
                grid.appendChild(cell);
            });
            sec.appendChild(grid);
            body.appendChild(sec);
        });
    }
}

// ---------- エンディング ----------
function showEnding() {
    quest.pendingEnding = false;
    document.getElementById('ending-name').textContent = quest.data.heroName;
    quest.switchScreen('ending-screen');
    sfx.play('legend');
    createConfetti();
}

function createConfetti() {
    const colors = ['#ffcf33', '#ff6b6b', '#4fa8ff', '#c066ff', '#7dff9a'];
    const box = document.createElement('div');
    box.className = 'confetti-box';
    for (let i = 0; i < 60; i++) {
        const c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = `${Math.random() * 100}%`;
        c.style.background = colors[i % colors.length];
        c.style.animationDelay = `${Math.random() * 2.5}s`;
        box.appendChild(c);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 6000);
}

// ---------- きろくを けす ----------
function resetGameData() {
    if (!confirm('すべての きろくを けしますか？\n・レベル\n・あつめた そうび\n・おぼえた ことば\n\nこの そうさは もとに もどせません。')) return;
    if (!confirm('ほんとうに けしますか？ もう いちど かくにん します。')) return;
    if (gameStorage.reset()) {
        quest.data = gameStorage.load();
        sfx.enabled = quest.data.sound;
        updateTopScreen();
        const div = document.createElement('div');
        div.className = 'toast';
        div.textContent = 'きろくを けしました。 あたらしい ぼうけんを はじめよう！';
        document.body.appendChild(div);
        setTimeout(() => div.remove(), 2500);
    }
}

// ---------- イベント ----------
function attachEventListeners() {
    const on = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
    };
    on('adventure-button', () => { sfx.play('select'); showMap(); });
    on('equip-button', () => { sfx.play('select'); showEquip(); });
    on('book-button', () => { sfx.play('select'); showBook(); });
    on('sound-button', toggleSound);
    on('reset-button', resetGameData);
    on('hero-name', renameHero);
    on('rename-button', renameHero);
    on('top-hero', () => {
        const el = document.getElementById('top-hero');
        el.classList.remove('jump'); void el.offsetWidth; el.classList.add('jump');
    });

    on('map-back', goTop);
    on('equip-back', goTop);
    on('book-back', goTop);

    on('hint-button', () => quest.useHint());
    on('speak-button', () => quest.playCurrentReading());
    on('hint-button-memory', () => quest.useHint());
    on('speak-button-memory', () => {
        if (quest.battle && quest.battle.current) sfx.speak(quest.battle.current.reading);
    });
    on('next-button', () => quest.nextAfterMistake());
    on('flee-button', () => quest.flee());

    on('again-button', () => {
        const b = quest.battle;
        if (b) quest.startBattle(b.area.id, false); else showMap();
    });
    on('result-map-button', () => { quest.battle = null; showMap(); });
    on('result-top-button', goTop);
    on('ending-button', showEnding);
    on('ending-ok', goTop);

    document.querySelectorAll('.book-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            currentBookTab = tab.dataset.tab;
            sfx.play('select');
            renderBook();
        });
    });

    document.addEventListener('keydown', handleKeyboardInput);
}

function handleKeyboardInput(event) {
    const screen = document.querySelector('.screen.active');
    if (!screen) return;
    if (screen.id === 'battle-screen') {
        if (['1', '2', '3', '4'].includes(event.key)) {
            const btns = document.querySelectorAll('#options-container .option-button');
            const btn = btns[parseInt(event.key, 10) - 1];
            if (btn && !btn.classList.contains('disabled')) btn.click();
        } else if (event.key === 'Enter' || event.key === ' ') {
            const next = document.getElementById('next-button');
            if (!next.classList.contains('hidden')) {
                event.preventDefault();
                next.click();
            }
        } else if (event.key === 'h' || event.key === 'H') {
            quest.useHint();
        }
    }
}
