// ===== ボスせん：しんけいすいじゃく =====
// うえの あかカード（かんじ）と したの あおカード（よみ）を 1まいずつ めくって ペアを そろえる。
// しんけいすいじゃくは まちがいが でるのが あたりまえなので、
// まちがえても すぐには こうげきされず「ボスの ためゲージ」が たまり、いっぱいに なったら こうげきされる。

const MEMORY_PAIRS = 6;        // 1かいに くばる ペアの かず
const MEMORY_GAUGE_MAX = 5;    // ゲージが これだけ たまると ボスの こうげき
const MEMORY_COST_NEW = 1;     // はじめて めくった あおカードで はずれ（しかたない まちがい）
const MEMORY_COST_SEEN = 2;    // まえに みた あおカードで はずれ（よみの まちがい）

Object.assign(KanjiQuest.prototype, {
    setupMemoryBattle() {
        const b = this.battle;
        b.mode = 'memory';
        b.gauge = 0;
        b.board = null;
        b.boardCount = 0;
        b.mistakes = 0;
        document.getElementById('question-window').classList.add('hidden');
        document.getElementById('memory-board').classList.remove('hidden');
        document.getElementById('boss-gauge').classList.remove('hidden');
        this.updateGauge();
        this.updateMemoryHint();
    },

    // ことばを えらんで カードを くばる（よみが かぶらないように）
    dealBoard() {
        const b = this.battle;
        if (!b) return;
        const words = [];
        const readings = new Set();
        let guard = 0;
        while (words.length < MEMORY_PAIRS && guard++ < 200) {
            const w = this.pickWord();
            b.usedIds.add(w.id);
            if (readings.has(w.reading) || words.includes(w)) continue;
            readings.add(w.reading);
            words.push(w);
        }
        const redOrder = this.shuffle(words.map((_, i) => i));
        const blueOrder = this.shuffle(words.map((_, i) => i));
        b.board = {
            words,
            red: redOrder.map(i => ({ pair: i, matched: false, seen: false })),
            blue: blueOrder.map(i => ({ pair: i, matched: false, seen: false })),
            open: { red: null, blue: null },
            missedIds: new Set(),
            hinted: false
        };
        b.boardCount++;
        b.locked = false;
        b.hintUsed = false;
        this.renderBoard(true);
        this.updateMemoryHint();
        this.showMessage(b.boardCount === 1
            ? 'あかい カード（かんじ）と あおい カード（よみ）を 1まいずつ めくって、ペアを そろえよう！'
            : 'あたらしい カードが くばられた！', true);
    },

    renderBoard(dealing = false) {
        const b = this.battle;
        ['red', 'blue'].forEach(color => {
            const grid = document.getElementById(`memory-${color}`);
            grid.innerHTML = '';
            b.board[color].forEach((card, idx) => {
                const word = b.board.words[card.pair];
                const face = color === 'red' ? word.word : word.reading;
                const btn = document.createElement('button');
                btn.className = `mcard ${color}`;
                btn.dataset.idx = idx;
                const len = face.length;
                const size = color === 'red'
                    ? (len >= 4 ? 1.15 : len === 3 ? 1.5 : 1.9)
                    : (len >= 8 ? 0.72 : len >= 6 ? 0.82 : len >= 5 ? 0.95 : 1.1);
                btn.innerHTML = `<div class="mcard-inner">
                    <div class="mcard-back"><span>${color === 'red' ? '漢' : 'よ'}</span></div>
                    <div class="mcard-face" style="font-size:${size}rem">${face}</div></div>`;
                if (dealing) btn.style.animationDelay = `${idx * 0.05 + (color === 'blue' ? 0.3 : 0)}s`;
                if (dealing) btn.classList.add('deal');
                btn.addEventListener('click', () => this.flipCard(color, idx));
                grid.appendChild(btn);
            });
        });
    },

    cardEl(color, idx) {
        return document.querySelector(`#memory-${color} .mcard[data-idx="${idx}"]`);
    },

    flipCard(color, idx) {
        const b = this.battle;
        if (!b || b.mode !== 'memory' || b.locked || !b.board) return;
        const card = b.board[color][idx];
        if (card.matched || b.board.open[color] === idx) return;
        if (b.board.open[color] !== null) {
            this.showMessage(color === 'red'
                ? 'つぎは したの あおい カード（よみ）を めくってね'
                : 'つぎは うえの あかい カード（かんじ）を めくってね', true);
            return;
        }
        sfx.play('select');
        b.board.open[color] = idx;
        const wasSeen = card.seen;
        card.seen = true;
        this.cardEl(color, idx).classList.add('flipped');
        if (color === 'blue') b.board.blueWasSeen = wasSeen;
        if (color === 'red') {
            const w = b.board.words[card.pair];
            this.showMessage(`「${w.word}」の よみは どれかな？`, true);
            this.updateMemoryHint();
        }
        if (b.board.open.red !== null && b.board.open.blue !== null) {
            b.locked = true;
            setTimeout(() => this.checkPair(), 550);
        }
    },

    checkPair() {
        const b = this.battle;
        if (!b || !b.board) return;
        const { red: ri, blue: bi } = b.board.open;
        const redCard = b.board.red[ri];
        const blueCard = b.board.blue[bi];
        const word = b.board.words[redCard.pair];
        const blueSeenBefore = b.board.blueWasSeen;
        b.board.open = { red: null, blue: null };
        b.board.hinted = false;
        document.querySelectorAll('.mcard.hint-glow').forEach(el => el.classList.remove('hint-glow'));

        const stat = this.data.wordStats[word.id] || { c: 0, w: 0, last: false };

        if (redCard.pair === blueCard.pair) {
            // ペアが そろった
            redCard.matched = blueCard.matched = true;
            this.cardEl('red', ri).classList.add('matched');
            this.cardEl('blue', bi).classList.add('matched');
            const missed = b.board.missedIds.has(word.id);
            stat.c++;
            stat.last = true;
            this.data.wordStats[word.id] = stat;
            this.data.totalCorrect++;
            b.results.push({ word, isCorrect: !missed });
            b.current = word;
            document.getElementById('speak-button-memory').disabled = false;
            sfx.speak(word.reading);
            this.save();
            this.heroAttack(`そろった！「${word.word}」＝「${word.reading}」`);
        } else {
            // はずれ：ボスの ゲージが たまる
            const cost = blueSeenBefore ? MEMORY_COST_SEEN : MEMORY_COST_NEW;
            b.combo = 0;
            this.updateCombo();
            b.mistakes++;
            if (blueSeenBefore) {
                // まえに みた よみを えらんだ ＝ よみの まちがい として きろく
                b.board.missedIds.add(word.id);
                stat.w++;
                stat.last = false;
                this.data.wordStats[word.id] = stat;
                this.save();
            }
            sfx.play('wrong');
            this.cardEl('red', ri).classList.add('miss');
            this.cardEl('blue', bi).classList.add('miss');
            b.gauge = Math.min(MEMORY_GAUGE_MAX, b.gauge + cost);
            this.updateGauge(true);
            this.showMessage(blueSeenBefore
                ? `ざんねん！ その よみは ちがうよ。 ボスの ゲージ +${cost}`
                : `はずれ！ ボスの ゲージ +${cost}`);
            setTimeout(() => {
                if (b !== this.battle) return;
                [this.cardEl('red', ri), this.cardEl('blue', bi)].forEach(el => {
                    if (el) el.classList.remove('flipped', 'miss');
                });
                if (b.gauge >= MEMORY_GAUGE_MAX) this.bossStrike();
                else { b.locked = false; this.updateMemoryHint(); }
            }, 1100);
        }
    },

    // heroAttack の あと
    afterMatch() {
        const b = this.battle;
        if (!b) return;
        if (b.board.red.every(c => c.matched)) {
            this.dealBoard();
        } else {
            b.locked = false;
            this.updateMemoryHint();
        }
    },

    // ゲージが いっぱいに なったときの ボスの こうげき
    bossStrike() {
        const b = this.battle;
        b.gauge = 0;
        const dmg = Math.max(1, Math.round(b.monsterAtk * 50 / (50 + b.heroDef) * (0.9 + Math.random() * 0.2)));
        b.heroHp = Math.max(0, b.heroHp - dmg);
        const m = document.getElementById('monster');
        m.classList.remove('lunge'); void m.offsetWidth; m.classList.add('lunge');
        this.showMessage(`${b.monster.name}の ためこうげき！`);
        setTimeout(() => {
            if (b !== this.battle) return;
            sfx.play('damage');
            const screen = document.getElementById('battle-screen');
            screen.classList.remove('shake'); void screen.offsetWidth; screen.classList.add('shake');
            this.popDamage(dmg, 'hero', false);
            this.updateBattleBars();
            this.updateGauge();
            this.showMessage(`${b.monster.name}の ためこうげき！ ${dmg}の ダメージを うけた！`);
        }, 300);
        setTimeout(() => {
            if (b !== this.battle) return;
            if (b.heroHp <= 0) this.loseBattle();
            else { b.locked = false; this.updateMemoryHint(); }
        }, 1500);
    },

    updateGauge(bump = false) {
        const b = this.battle;
        const el = document.getElementById('boss-gauge');
        if (!b || b.mode !== 'memory') { el.classList.add('hidden'); return; }
        let cells = '';
        for (let i = 0; i < MEMORY_GAUGE_MAX; i++) cells += `<span class="gcell${i < b.gauge ? ' on' : ''}"></span>`;
        el.innerHTML = `<span class="glabel">⚡ ためゲージ</span>${cells}`;
        el.classList.toggle('danger', b.gauge >= MEMORY_GAUGE_MAX - 1);
        if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
    },

    // ヒントの まほう：めくった あかカードの あいてを ひからせる
    memoryHint() {
        const b = this.battle;
        if (!b || !b.board || b.locked || b.mp <= 0) return;
        const ri = b.board.open.red;
        if (ri === null) {
            this.showMessage('さきに あかい カードを めくってから まほうを つかおう！', true);
            return;
        }
        if (b.board.hinted) return;
        const pair = b.board.red[ri].pair;
        const bi = b.board.blue.findIndex(c => c.pair === pair);
        b.mp--;
        b.board.hinted = true;
        sfx.play('magic');
        this.cardEl('blue', bi).classList.add('hint-glow');
        const word = b.board.words[pair];
        this.showMessage(`✨ ひかって いる カードが こたえだよ！（いみ：${word.hint}）`);
        this.updateBattleBars();
        this.updateMemoryHint();
    },

    updateMemoryHint() {
        const b = this.battle;
        const btn = document.getElementById('hint-button-memory');
        if (!b || !btn) return;
        btn.textContent = `✨ まほう（のこり ${b.mp}）`;
        btn.disabled = !b.board || b.mp <= 0 || b.board.hinted;
    }
});
