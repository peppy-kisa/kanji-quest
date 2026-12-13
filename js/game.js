// ===== バトル と ゲームの すすみかた =====
const MIN_BATTLE_CORRECT = 5;
const CRITICAL_COMBO = 3;
const BATTLE_HINT_LIMIT = 1;

function heroDamage(atk, combo, roll) {
    return Math.max(1, Math.round(atk * (0.85 + roll * 0.3) * (combo >= CRITICAL_COMBO ? 1.6 : 1)));
}

class KanjiQuest {
    constructor() {
        this.words = {};        // { areaId: [ことば...] }
        this.wordById = {};
        this.data = gameStorage.load();
        this.battle = null;
        this.pendingEnding = false;
        sfx.enabled = this.data.sound;
    }

    async loadWords() {
        try {
            const results = await Promise.all(AREAS.map(a =>
                fetch(`data/words-area${a.id}.json`).then(r => {
                    if (!r.ok) throw new Error(`HTTP ${r.status}`);
                    return r.json();
                })
            ));
            results.forEach(json => {
                this.words[json.area] = json.questions;
                json.questions.forEach(q => { this.wordById[q.id] = q; });
            });
            return true;
        } catch (error) {
            console.error('Failed to load words:', error);
            return false;
        }
    }

    save() {
        gameStorage.save(this.data);
    }

    shuffle(array) {
        const a = [...array];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(screenId);
        if (target) target.classList.add('active');
        window.scrollTo(0, 0);
    }

    // ---------- バトル かいし ----------
    startBattle(areaId, isBoss = false) {
        const area = AREAS.find(a => a.id === areaId);
        const stats = GameStorage.heroStats(this.data);
        let monster;
        let hp, atk;
        if (isBoss) {
            monster = area.boss;
            hp = Math.round(area.hp * 1.8); // しんけいすいじゃくは じかんが かかるので すこし ひくめ
            atk = Math.round(area.atk * 1.3);
        } else {
            const idx = Math.floor(Math.random() * area.monsters.length);
            monster = area.monsters[idx];
            const scale = [0.9, 1.0, 1.12][idx];
            hp = Math.round(area.hp * scale);
            atk = Math.round(area.atk * scale);
        }

        // Keep the area's base HP, but survive the strongest possible first four hits.
        let minHp = 1;
        for (let combo = 1; combo < MIN_BATTLE_CORRECT; combo++) {
            minHp += heroDamage(stats.atk, combo, 1);
        }
        hp = Math.max(hp, minHp);

        this.battle = {
            area, isBoss, monster,
            monsterHp: hp, monsterMaxHp: hp, monsterAtk: atk,
            heroHp: stats.maxHp, heroMaxHp: stats.maxHp,
            heroAtk: stats.atk, heroDef: stats.def,
            mp: BATTLE_HINT_LIMIT, combo: 0, maxCombo: 0,
            usedIds: new Set(),
            results: [],
            current: null,
            locked: false,
            hintUsed: false,
            mode: 'quiz'
        };

        const stage = document.getElementById('battle-stage');
        stage.style.background = area.bg;
        document.getElementById('battle-area-name').textContent = `${area.icon} ${area.name}`;
        const mEl = document.getElementById('monster');
        renderMonsterVisual(mEl, monster);
        mEl.style.filter = monster.filter;
        mEl.className = 'monster' + (isBoss ? ' boss' : '');
        document.getElementById('monster-name').textContent = (isBoss ? '👑 ボス：' : '') + monster.name;
        document.getElementById('battle-hero').innerHTML = heroSVG(this.data.equipped);

        document.getElementById('question-window').classList.remove('hidden');
        document.getElementById('memory-board').classList.add('hidden');
        document.getElementById('boss-gauge').classList.add('hidden');
        if (isBoss) this.setupMemoryBattle();
        else this.updateHintButton();

        this.switchScreen('battle-screen');
        this.updateBattleBars();
        this.showMessage(isBoss
            ? `${monster.name}が あらわれた！ しんけいすいじゃくで しょうぶだ！`
            : `${monster.name}が あらわれた！`);
        const started = this.battle;
        setTimeout(() => {
            if (this.battle !== started) return;
            if (this.battle.mode === 'memory') this.dealBoard();
            else this.nextQuestion();
        }, 1200);
    }

    // にがてな ことばや まだ みていない ことばが でやすい
    pickWord() {
        const b = this.battle;
        let pool = this.words[b.area.id];
        if (b.area.id > 1 && Math.random() < 0.25) {
            const prevArea = 1 + Math.floor(Math.random() * (b.area.id - 1));
            pool = this.words[prevArea];
        }
        let candidates = pool.filter(w => !b.usedIds.has(w.id));
        if (candidates.length === 0) candidates = this.words[b.area.id].filter(w => !b.usedIds.has(w.id));
        if (candidates.length === 0) { b.usedIds.clear(); candidates = this.words[b.area.id]; }

        const weightOf = w => {
            const s = this.data.wordStats[w.id];
            if (!s) return 3;
            if (!s.last || s.w > s.c) return 4;
            if (GameStorage.isMastered(s)) return 1;
            return 2;
        };
        const total = candidates.reduce((sum, w) => sum + weightOf(w), 0);
        let r = Math.random() * total;
        for (const w of candidates) {
            r -= weightOf(w);
            if (r <= 0) return w;
        }
        return candidates[candidates.length - 1];
    }

    nextQuestion() {
        const b = this.battle;
        if (!b) return;
        const word = this.pickWord();
        b.usedIds.add(word.id);
        b.current = word;
        b.locked = false;
        b.hintUsed = false;

        document.getElementById('question-word').innerHTML = `<span class="word-kanji">${word.word}</span>`;
        document.getElementById('question-label').textContent = 'この ことばの よみかたは？';
        document.getElementById('meaning-box').classList.add('hidden');
        document.getElementById('next-button').classList.add('hidden');
        document.getElementById('speak-button').disabled = true;
        this.updateHintButton();

        const container = document.getElementById('options-container');
        container.innerHTML = '';
        this.shuffle(word.options).forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-button';
            btn.dataset.reading = opt;
            btn.innerHTML = `<span class="opt-num">${i + 1}</span>${opt}`;
            btn.addEventListener('click', () => this.answer(opt));
            container.appendChild(btn);
        });
        this.showMessage(`のこり ${b.mp}かい ヒントの まほうが つかえるよ`, true);
    }

    answer(selected) {
        const b = this.battle;
        if (!b || b.locked) return;
        b.locked = true;
        const word = b.current;
        const isCorrect = selected === word.reading;

        document.querySelectorAll('#options-container .option-button').forEach(btn => {
            btn.classList.add('disabled');
            if (btn.dataset.reading === word.reading) btn.classList.add('correct');
            else if (btn.dataset.reading === selected) btn.classList.add('incorrect');
        });

        // よみがなと いみを みせる
        document.getElementById('question-word').innerHTML =
            `<ruby class="word-kanji">${word.word}<rt>${word.reading}</rt></ruby>`;
        const mBox = document.getElementById('meaning-box');
        mBox.innerHTML = `<b>いみ：</b>${word.hint}`;
        mBox.classList.remove('hidden');
        document.getElementById('speak-button').disabled = false;
        sfx.speak(word.reading);

        // きろく
        const stat = this.data.wordStats[word.id] || { c: 0, w: 0, last: false };
        if (isCorrect) { stat.c++; this.data.totalCorrect++; } else { stat.w++; }
        stat.last = isCorrect;
        this.data.wordStats[word.id] = stat;
        b.results.push({ word, isCorrect, selected });

        if (isCorrect) {
            this.heroAttack();
        } else {
            this.monsterAttack();
        }
        this.save();
    }

    heroAttack(lead = 'せいかい！') {
        const b = this.battle;
        b.combo++;
        b.maxCombo = Math.max(b.maxCombo, b.combo);
        const critical = b.combo >= CRITICAL_COMBO;
        const rolledDamage = heroDamage(b.heroAtk, b.combo, Math.random());
        const remaining = MIN_BATTLE_CORRECT - b.results.filter(r => r.isCorrect).length;
        // A boss pair can deal damage without counting as correct after a recorded mistake.
        const heldAtOne = remaining > 0 && rolledDamage >= b.monsterHp;
        const dmg = heldAtOne ? b.monsterHp - 1 : rolledDamage;
        b.monsterHp = Math.max(0, b.monsterHp - dmg);

        sfx.play('correct');
        const hero = document.getElementById('battle-hero');
        hero.classList.remove('attack'); void hero.offsetWidth; hero.classList.add('attack');

        setTimeout(() => {
            sfx.play(critical ? 'critical' : 'slash');
            this.slashEffect(critical);
            const m = document.getElementById('monster');
            m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit');
            if (dmg > 0) this.popDamage(dmg, 'monster', critical);
            this.updateBattleBars();
            this.showMessage(heldAtOne
                ? `${lead} たおすには あと ${remaining}${b.mode === 'memory' ? 'くみ' : 'もん'} せいかいしよう！`
                : critical
                ? `${lead} ${b.combo}れんぞく！ かいしんの いちげき！ ${dmg}の ダメージ！`
                : `${lead} ${b.monster.name}に ${dmg}の ダメージ！`);
            this.updateCombo();
        }, 250);

        setTimeout(() => {
            if (b !== this.battle) return;
            if (b.monsterHp <= 0) this.winBattle();
            else if (b.mode === 'memory') this.afterMatch();
            else this.nextQuestion();
        }, 1900);
    }

    monsterAttack() {
        const b = this.battle;
        b.combo = 0;
        this.updateCombo();
        const dmg = Math.max(1, Math.round(b.monsterAtk * 50 / (50 + b.heroDef) * (0.9 + Math.random() * 0.2)));
        b.heroHp = Math.max(0, b.heroHp - dmg);

        sfx.play('wrong');
        const m = document.getElementById('monster');
        m.classList.remove('lunge'); void m.offsetWidth; m.classList.add('lunge');

        setTimeout(() => {
            sfx.play('damage');
            const screen = document.getElementById('battle-screen');
            screen.classList.remove('shake'); void screen.offsetWidth; screen.classList.add('shake');
            this.popDamage(dmg, 'hero', false);
            this.updateBattleBars();
            this.showMessage(`ざんねん！ ただしい よみは「${b.current.reading}」。 ${dmg}の ダメージを うけた！`);
            const next = document.getElementById('next-button');
            next.classList.remove('hidden');
            next.textContent = b.heroHp <= 0 ? 'つぎへ ▶' : 'おぼえた！ つぎへ ▶';
        }, 300);
    }

    nextAfterMistake() {
        const b = this.battle;
        if (!b || !b.locked) return;
        document.getElementById('next-button').classList.add('hidden');
        if (b.heroHp <= 0) this.loseBattle();
        else this.nextQuestion();
    }

    useHint() {
        const b = this.battle;
        if (b && b.mode === 'memory') { this.memoryHint(); return; }
        if (!b || !b.current || b.locked || b.mp <= 0 || b.hintUsed) return;
        b.mp--;
        b.hintUsed = true;
        sfx.play('magic');
        const mBox = document.getElementById('meaning-box');
        mBox.innerHTML = `<b>✨ ヒント：</b>${b.current.hint}`;
        mBox.classList.remove('hidden');
        // まちがいの せんたくしを ひとつ けす
        const wrongs = [...document.querySelectorAll('#options-container .option-button')]
            .filter(btn => btn.dataset.reading !== b.current.reading && !btn.classList.contains('vanish'));
        if (wrongs.length) {
            const target = wrongs[Math.floor(Math.random() * wrongs.length)];
            target.classList.add('vanish', 'disabled');
        }
        this.updateHintButton();
        this.updateBattleBars();
    }

    updateHintButton() {
        const b = this.battle;
        const btn = document.getElementById('hint-button');
        btn.textContent = `✨ ヒントの まほう（のこり ${b.mp}）`;
        btn.disabled = !b.current || b.mp <= 0 || b.hintUsed;
    }

    playCurrentReading() {
        if (this.battle && this.battle.current && this.battle.locked) sfx.speak(this.battle.current.reading);
    }

    flee() {
        if (!this.battle) return;
        if (!confirm('にげますか？\n（ここまでの せいかいの きろくは のこります）')) return;
        this.battle = null;
        showMap();
    }

    // ---------- えんしゅつ ----------
    updateBattleBars() {
        const b = this.battle;
        const mPct = (b.monsterHp / b.monsterMaxHp) * 100;
        const hPct = (b.heroHp / b.heroMaxHp) * 100;
        document.getElementById('monster-hp-fill').style.width = `${mPct}%`;
        document.getElementById('monster-hp-text').textContent = `${b.monsterHp} / ${b.monsterMaxHp}`;
        const hFill = document.getElementById('hero-hp-fill');
        hFill.style.width = `${hPct}%`;
        hFill.classList.toggle('danger', hPct <= 30);
        document.getElementById('hero-hp-text').textContent = `HP ${b.heroHp} / ${b.heroMaxHp}`;
        document.getElementById('hero-mp').textContent = '🔷'.repeat(b.mp) + '▫️'.repeat(BATTLE_HINT_LIMIT - b.mp);
    }

    updateCombo() {
        const el = document.getElementById('combo');
        const c = this.battle.combo;
        if (c >= 2) {
            el.textContent = `🔥 ${c} れんぞく！`;
            el.classList.remove('hidden');
            el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
        } else {
            el.classList.add('hidden');
        }
    }

    showMessage(text, quiet = false) {
        const box = document.getElementById('battle-message');
        box.textContent = text;
        box.classList.toggle('quiet', quiet);
    }

    popDamage(value, target, critical) {
        const host = document.getElementById(target === 'monster' ? 'monster-wrap' : 'hero-wrap');
        const el = document.createElement('div');
        el.className = `damage-pop ${target}` + (critical ? ' critical' : '');
        el.textContent = value;
        host.appendChild(el);
        setTimeout(() => el.remove(), 1200);
    }

    slashEffect(critical) {
        const host = document.getElementById('monster-wrap');
        const count = critical ? 3 : 1;
        for (let i = 0; i < count; i++) {
            const s = document.createElement('div');
            s.className = 'slash' + (critical ? ' critical' : '');
            s.style.setProperty('--rot', `${-35 + i * 35}deg`);
            s.style.animationDelay = `${i * 0.08}s`;
            host.appendChild(s);
            setTimeout(() => s.remove(), 700);
        }
    }

    // ---------- しょうり・はいぼく ----------
    winBattle() {
        const b = this.battle;
        const d = this.data;
        const correct = b.results.filter(r => r.isCorrect).length;
        const perfect = b.results.every(r => r.isCorrect);
        sfx.play('victory');
        document.getElementById('monster').classList.add('defeated');
        this.showMessage(`${b.monster.name}を やっつけた！`);

        // しんこう
        const prog = { ...GameStorage.areaProgress(d, b.area.id) };
        const firstBossWin = b.isBoss && prog.bossWins === 0;
        if (b.isBoss) prog.bossWins++; else prog.wins++;
        d.areaProgress[b.area.id] = prog;
        d.monstersDefeated[b.monster.id] = (d.monstersDefeated[b.monster.id] || 0) + 1;
        d.totalBattles++;
        let unlocked = null;
        if (firstBossWin && b.area.id < AREAS.length && d.unlockedArea <= b.area.id) {
            d.unlockedArea = b.area.id + 1;
            unlocked = AREAS[b.area.id];
        }
        if (firstBossWin && b.area.id === AREAS.length && !d.cleared) {
            d.cleared = true;
            this.pendingEnding = true;
        }

        // ほうび
        let exp = correct * b.area.exp + b.area.winExp * (b.isBoss ? 3 : 1);
        if (perfect) exp = Math.round(exp * 1.5);
        const drop = this.rollDrop(b.area, b.isBoss, perfect, firstBossWin);
        const grant = this.grantItem(drop);
        if (grant.maxed) exp += b.area.winExp;
        const levelUps = this.addExp(exp);
        this.save();

        setTimeout(() => this.showResult({
            win: true, correct, total: b.results.length, perfect, exp, levelUps,
            dropId: drop, grant, unlocked, maxCombo: b.maxCombo
        }), 1600);
    }

    loseBattle() {
        const b = this.battle;
        const correct = b.results.filter(r => r.isCorrect).length;
        sfx.play('defeat');
        // まけても せいかいした ぶんの けいけんちは もらえる
        const exp = correct * b.area.exp;
        const levelUps = this.addExp(exp);
        this.data.totalBattles++;
        this.save();
        this.showMessage('ゆうしゃは たおれてしまった…');
        setTimeout(() => this.showResult({
            win: false, correct, total: b.results.length, perfect: false, exp, levelUps,
            maxCombo: b.maxCombo
        }), 1400);
    }

    rollDrop(area, isBoss, perfect, firstBossWin) {
        if (firstBossWin && area.id === AREAS.length) return 'weapon-5-4';
        const table = isBoss ? [0, 45, 42, 13] : [60, 30, 9, 1];
        const roll = () => {
            let r = Math.random() * 100;
            for (let i = 0; i < 4; i++) {
                r -= table[i];
                if (r < 0) return i + 1;
            }
            return 1;
        };
        let rarity = roll();
        if (perfect) rarity = Math.max(rarity, roll()); // パーフェクトなら 2かい ひいて よいほう
        if (firstBossWin) rarity = Math.max(rarity, 3);
        const slot = SLOT_ORDER[Math.floor(Math.random() * SLOT_ORDER.length)];
        return `${slot}-${area.id}-${rarity}`;
    }

    grantItem(itemId) {
        const d = this.data;
        const item = ITEMS[itemId];
        const result = { isNew: false, plus: 0, maxed: false, autoEquipped: false };
        if (d.inventory[itemId] === undefined) {
            d.inventory[itemId] = 0;
            result.isNew = true;
            if (!d.equipped[item.slot]) {
                d.equipped[item.slot] = itemId;
                result.autoEquipped = true;
            }
        } else if (d.inventory[itemId] < MAX_PLUS) {
            d.inventory[itemId]++;
            result.plus = d.inventory[itemId];
        } else {
            result.maxed = true;
        }
        return result;
    }

    addExp(amount) {
        const d = this.data;
        d.exp += amount;
        let ups = 0;
        while (d.exp >= GameStorage.expToNext(d.level)) {
            d.exp -= GameStorage.expToNext(d.level);
            d.level++;
            ups++;
        }
        return ups;
    }

    // ---------- けっか がめん ----------
    showResult(r) {
        const b = this.battle;
        const title = document.getElementById('result-title');
        title.textContent = r.win ? (b.isBoss ? '👑 ボス げきは！ 👑' : '⚔️ しょうり！ ⚔️') : '💫 ぜんめつ…';
        title.className = 'result-title ' + (r.win ? 'win' : 'lose');

        const lines = [];
        lines.push(`<div class="result-line"><span></span> ${b.monster.name}${r.win ? 'を たおした！' : 'に まけてしまった…'}</div>`);
        lines.push(`<div class="result-line">せいかい <b>${r.correct}</b> / ${r.total}もん　さいだい れんぞく <b>${r.maxCombo}</b></div>`);
        if (r.perfect) lines.push('<div class="result-line perfect">🌟 パーフェクト！ EXP 1.5ばい ＆ たからばこが かがやいている！</div>');
        lines.push(`<div class="result-line">けいけんち <b>+${r.exp}</b> EXP</div>`);
        if (r.levelUps > 0) {
            lines.push(`<div class="result-line levelup">⬆️ レベルアップ！ Lv.${this.data.level} に なった！</div>`);
            setTimeout(() => sfx.play('levelup'), 900);
        }
        if (r.unlocked) lines.push(`<div class="result-line unlock">🗺️ あたらしい エリア「${r.unlocked.name}」へ いけるように なった！</div>`);
        if (!r.win) lines.push('<div class="result-line">まちがえた ことばを おぼえて、また ちょうせん しよう！</div>');
        const summary = document.getElementById('result-summary');
        summary.innerHTML = lines.join('');
        renderMonsterVisual(summary.querySelector('.result-line > span'), b.monster);

        // たからばこ
        const chestArea = document.getElementById('chest-area');
        const reveal = document.getElementById('item-reveal');
        reveal.innerHTML = '';
        reveal.classList.add('hidden');
        if (r.win) {
            const chest = document.getElementById('chest');
            chest.className = 'chest' + (r.perfect || b.isBoss ? ' golden' : '');
            chest.textContent = '🎁';
            chestArea.classList.remove('hidden');
            chest.onclick = () => this.openChest(r.dropId, r.grant);
            document.getElementById('chest-hint').classList.remove('hidden');
        } else {
            chestArea.classList.add('hidden');
        }

        // ふりかえり
        const list = document.getElementById('review-list');
        list.innerHTML = '';
        b.results.forEach(res => {
            const row = document.createElement('button');
            row.className = 'review-item ' + (res.isCorrect ? 'ok' : 'ng');
            row.innerHTML = `<span class="review-mark">${res.isCorrect ? '⭕' : '❌'}</span>
                <ruby class="review-word">${res.word.word}<rt>${res.word.reading}</rt></ruby>
                <span class="review-hint">${res.word.hint}</span>`;
            row.addEventListener('click', () => sfx.speak(res.word.reading));
            list.appendChild(row);
        });

        document.getElementById('ending-button').classList.toggle('hidden', !this.pendingEnding);
        document.getElementById('result-normal-actions').classList.toggle('hidden', this.pendingEnding);
        this.switchScreen('result-screen');
    }

    openChest(itemId, grant) {
        const chest = document.getElementById('chest');
        if (chest.classList.contains('opened')) return;
        const rarity = ITEMS[itemId].rarity;
        chest.classList.add('opening', `glow-${rarity}`);
        document.getElementById('chest-hint').classList.add('hidden');
        sfx.play('select');
        if (rarity >= 3) this.screenFlash(rarity);
        setTimeout(() => {
            chest.classList.remove('opening');
            chest.classList.add('opened');
            chest.textContent = '✨';
            const item = ITEMS[itemId];
            sfx.play(item.rarity === 4 ? 'legend' : 'chest');
            const plus = this.data.inventory[itemId] || 0;
            const s = itemStats(itemId, plus);
            let note = '';
            if (grant.isNew) note = '<span class="badge-new">NEW!</span>';
            else if (grant.maxed) note = '<span class="badge-plus">さいだいまで きょうか ずみ！ EXP ボーナス</span>';
            else note = `<span class="badge-plus">かさなって +${grant.plus} に きょうか！</span>`;
            const equippedNow = this.data.equipped[item.slot] === itemId;
            const reveal = document.getElementById('item-reveal');
            reveal.innerHTML = `
                <div class="reveal-card rarity-${item.rarity}">
                    <div class="reveal-rays"></div>
                    ${item.rarity === 4 ? '<div class="reveal-pillar"></div>' : ''}
                    <div class="reveal-badge">${rarityBadge(item.rarity)}</div>
                    <div class="reveal-icon">${itemIconSVG(itemId)}</div>
                    <div class="reveal-stars">${[...Array(item.rarity)].map((_, i) => `<span style="animation-delay:${0.35 + i * 0.18}s">★</span>`).join('')}</div>
                    <div class="reveal-rarity" style="color:${RARITIES[item.rarity].color}">${RARITIES[item.rarity].name}</div>
                    <div class="reveal-name">${item.name}${plus ? ` +${plus}` : ''}</div>
                    <div class="reveal-slot">${SLOTS[item.slot].icon} ${SLOTS[item.slot].name}</div>
                    <div class="reveal-stats">${statText(s)}</div>
                    <div class="reveal-power">せんとうりょく +${itemPower(s).toLocaleString()}</div>
                    <div>${note}</div>
                    ${grant.autoEquipped ? '<div class="reveal-equipped">そうびした！</div>' : ''}
                    ${!equippedNow ? `<button class="small-button" id="reveal-equip">そうびする</button>` : ''}
                </div>`;
            reveal.classList.remove('hidden');
            const eqBtn = document.getElementById('reveal-equip');
            if (eqBtn) {
                eqBtn.addEventListener('click', () => {
                    this.equip(itemId);
                    eqBtn.outerHTML = '<div class="reveal-equipped">そうびした！</div>';
                });
            }
        }, rarity >= 3 ? 1100 : 700);
    }

    // SR いじょうは がめんが ひかる
    screenFlash(rarity) {
        const f = document.createElement('div');
        f.className = `screen-flash flash-${rarity}`;
        document.body.appendChild(f);
        setTimeout(() => f.remove(), 1500);
    }

    equip(itemId) {
        const item = ITEMS[itemId];
        if (!item || this.data.inventory[itemId] === undefined) return;
        this.data.equipped[item.slot] = itemId;
        sfx.play('equip');
        this.save();
    }
}

function statText(s) {
    const parts = [];
    if (s.atk) parts.push(`こうげき +${s.atk}`);
    if (s.def) parts.push(`ぼうぎょ +${s.def}`);
    return parts.join('　');
}

const quest = new KanjiQuest();
