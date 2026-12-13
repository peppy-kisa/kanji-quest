const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { createContext, runInContext } = require('node:vm');

function start({ attack = 100, area = 1, boss = false, random = .999999 } = {}) {
    const timers = [];
    const classList = { add() {}, remove() {}, toggle() {} };
    const makeElement = () => ({ style: {}, dataset: {}, classList, replaceChildren() {}, addEventListener() {}, appendChild() {} });
    const elements = new Map();
    const getElementById = id => {
        if (!elements.has(id)) elements.set(id, makeElement());
        return elements.get(id);
    };
    const ctx = createContext({
        localStorage: { getItem: () => null },
        document: { getElementById, querySelector: makeElement,
            querySelectorAll: () => [], createElement: makeElement },
        window: { scrollTo() {} },
        sfx: { play() {}, speak() {} },
        setTimeout: (fn, delay) => timers.push({ fn, delay }),
    });
    for (const file of ['items', 'storage', 'game', 'memory']) {
        runInContext(readFileSync(join(__dirname, '..', 'js', `${file}.js`), 'utf8'), ctx);
    }
    ctx.attack = attack;
    ctx.random = random;
    runInContext(`
        const heroStats = GameStorage.heroStats;
        GameStorage.heroStats = data => ({ ...heroStats(data), atk: attack });
        Math.random = () => random;
    `, ctx);
    const quest = runInContext('quest', ctx);
    quest.startBattle(area, boss);
    let wins = 0;
    quest.winBattle = () => { wins++; };
    quest.nextQuestion = () => {};
    quest.afterMatch = () => {};
    quest.save = () => {};
    return { quest, battle: quest.battle, getElementById, wins: () => wins, finishAttack: () => timers.filter(t => t.delay === 1900).pop().fn() };
}

function strike(session, isCorrect = true) {
    session.battle.results.push({ isCorrect });
    session.quest.heroAttack();
    session.finishAttack();
}

test('enemy HP grows with player attack and preserves an area’s base HP', () => {
    for (const boss of [false, true]) {
        assert.ok(start({ attack: 100, boss }).battle.monsterHp > start({ attack: 50, boss }).battle.monsterHp);
        assert.equal(start({ attack: 5, area: 5, boss }).battle.monsterHp, boss ? 810 : 504);
    }
});

test('even a maximum-damage streak cannot win in four answers', () => {
    for (const boss of [false, true]) {
        const session = start({ boss });
        for (let i = 0; i < 4; i++) strike(session);
        assert.ok(session.battle.monsterHp > 0);
        assert.equal(session.wins(), 0);
        strike(session);
        assert.equal(session.wins(), 1);
    }
});

test('boss pairs with a recorded mistake deal damage but cannot substitute for five correct pairs', () => {
    const session = start({ boss: true, random: .5 });
    for (let i = 0; i < 4; i++) strike(session);
    const hpBeforeMistake = session.battle.monsterHp;
    session.battle.combo = 0;
    strike(session, false);
    assert.ok(session.battle.monsterHp < hpBeforeMistake);
    assert.equal(session.battle.monsterHp, 1);
    assert.equal(session.wins(), 0);
    strike(session);
    assert.equal(session.wins(), 1);
});

test('a boss mistake is scored on that board, not the next battle', () => {
    const session = start({ boss: true });
    const { quest } = session;
    const words = Array.from({ length: 6 }, (_, i) => ({ id: i, word: `word${i}`, reading: `reading${i}` }));
    let index = 0;
    quest.pickWord = () => words[index++ % words.length];
    quest.dealBoard();
    function pair(red, blue, alreadySeen) {
        const board = quest.battle.board;
        board.open = { red: board.red.findIndex(card => card.pair === red), blue: board.blue.findIndex(card => card.pair === blue) };
        board.blueWasSeen = alreadySeen;
        quest.checkPair();
    }
    pair(0, 1, true);
    pair(0, 0, false);
    assert.equal(quest.battle.results[0].isCorrect, false);
    quest.startBattle(1, true);
    quest.dealBoard();
    pair(0, 0, false);
    assert.equal(quest.battle.results[0].isCorrect, true);
});

test('a regular battle grants one hint, with another available only after starting a new battle', () => {
    const { quest, battle, getElementById } = start();
    assert.equal(battle.mp, 1);
    assert.equal(getElementById('hero-mp').textContent, '🔷');
    battle.current = { hint: 'meaning' };
    quest.useHint();
    assert.equal(getElementById('hero-mp').textContent, '▫️');
    battle.hintUsed = false; // another question in the same battle
    quest.updateHintButton();
    assert.equal(getElementById('hint-button').disabled, true);
    quest.useHint();
    assert.equal(battle.mp, 0);
    quest.startBattle(1);
    assert.equal(quest.battle.mp, 1);
});

test('a boss battle grants one hint across all boards', () => {
    const { quest, battle, getElementById } = start({ boss: true });
    assert.equal(battle.mp, 1);
    const words = Array.from({ length: 6 }, (_, i) => ({ id: i, word: `word${i}`, reading: `reading${i}`, hint: 'meaning' }));
    let index = 0;
    quest.pickWord = () => words[index++ % words.length];
    quest.dealBoard();
    battle.board.open.red = 0;
    quest.useHint();
    assert.equal(battle.mp, 0);
    quest.dealBoard();
    battle.board.open.red = 0;
    quest.useHint();
    assert.equal(battle.board.hinted, false);
    assert.equal(getElementById('hint-button-memory').disabled, true);
});

test('an intro click cannot spend a hint before the question or boss board is ready', () => {
    for (const boss of [false, true]) {
        const { quest, battle, getElementById } = start({ boss });
        const button = getElementById(boss ? 'hint-button-memory' : 'hint-button');
        assert.doesNotThrow(() => quest.useHint());
        assert.equal(battle.mp, 1);
        assert.equal(button.disabled, true);
    }
});

test('a boss hint reveals only the selected word’s meaning, not the matching card', () => {
    const { quest, battle } = start({ boss: true });
    const words = Array.from({ length: 6 }, (_, i) => ({ id: i, word: `word${i}`, reading: `reading${i}`, hint: `meaning${i}` }));
    let index = 0;
    quest.pickWord = () => words[index++];
    quest.dealBoard();
    const messages = [];
    quest.showMessage = message => messages.push(message);
    quest.useHint();
    assert.equal(battle.mp, 1);
    battle.board.open.red = 0;
    const word = battle.board.words[battle.board.red[0].pair];
    const blue = JSON.stringify(battle.board.blue);
    let markedCards = 0;
    quest.cardEl = () => ({ classList: { add() { markedCards++; } } });
    quest.useHint();
    assert.equal(markedCards, 0);
    assert.equal(JSON.stringify(battle.board.blue), blue);
    assert.match(messages.at(-1), new RegExp(word.hint));
    assert.ok(!messages.at(-1).includes(word.reading));
    assert.equal(battle.mp, 0);
});
