// ===== セーブデータ（localStorage） =====
class GameStorage {
    constructor() {
        this.storageKey = 'kanjiQuest';
    }

    defaultData() {
        return {
            heroName: 'ゆうしゃ',
            level: 1,
            exp: 0,
            inventory: {},          // { itemId: きょうかち(0〜5) }
            equipped: { weapon: null, shield: null, armor: null, helmet: null, accessory: null },
            unlockedArea: 1,
            areaProgress: {},       // { areaId: { wins: 0, bossWins: 0 } }
            monstersDefeated: {},   // { monsterId: かず }
            wordStats: {},          // { wordId: { c: せいかい, w: まちがい, last: さいごに せいかいしたか } }
            totalCorrect: 0,
            totalBattles: 0,
            cleared: false,
            sound: true,
            lastPlayDate: null
        };
    }

    load() {
        const base = this.defaultData();
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) {
                const data = JSON.parse(saved);
                return { ...base, ...data, equipped: { ...base.equipped, ...(data.equipped || {}) } };
            }
        } catch (error) {
            console.error('Failed to load game data:', error);
        }
        return base;
    }

    save(data) {
        try {
            data.lastPlayDate = new Date().toISOString().split('T')[0];
            localStorage.setItem(this.storageKey, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Failed to save game data:', error);
            return false;
        }
    }

    reset() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error('Failed to reset data:', error);
            return false;
        }
    }

    // --- ゆうしゃの のうりょく ---
    static expToNext(level) {
        return 15 + level * 10;
    }

    static heroStats(data) {
        let atk = 4 + data.level;
        let def = data.level;
        const maxHp = 30 + (data.level - 1) * 6;
        SLOT_ORDER.forEach(slot => {
            const id = data.equipped[slot];
            if (id && data.inventory[id] !== undefined) {
                const s = itemStats(id, data.inventory[id]);
                atk += s.atk;
                def += s.def;
            }
        });
        return { atk, def, maxHp, power: atk * 10 + def * 8 + maxHp * 3 };
    }

    static areaProgress(data, areaId) {
        return data.areaProgress[areaId] || { wins: 0, bossWins: 0 };
    }

    static isMastered(stat) {
        return !!stat && stat.c >= 3 && stat.last;
    }
}

const gameStorage = new GameStorage();
