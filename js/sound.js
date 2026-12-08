// ===== こうかおん（Web Audio API で その場で つくる） =====
class SoundFX {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    getCtx() {
        if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            this.ctx = new AC();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return this.ctx;
    }

    tone(freq, start, dur, type = 'square', vol = 0.12, slideTo = null) {
        const ctx = this.getCtx();
        if (!ctx) return;
        const t = ctx.currentTime + start;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
    }

    noise(start, dur, vol = 0.2, freq = 1200) {
        const ctx = this.getCtx();
        if (!ctx) return;
        const t = ctx.currentTime + start;
        const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
        const ch = buffer.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = freq;
        const gain = ctx.createGain();
        gain.gain.value = vol;
        src.connect(filter).connect(gain).connect(ctx.destination);
        src.start(t);
    }

    play(name) {
        if (!this.enabled) return;
        const notes = (list, type = 'square', vol = 0.1) =>
            list.forEach(([f, s, d]) => this.tone(f, s, d, type, vol));
        switch (name) {
            case 'select': notes([[880, 0, 0.06]], 'square', 0.06); break;
            case 'correct': notes([[988, 0, 0.08], [1319, 0.08, 0.18]]); break;
            case 'slash': this.noise(0, 0.18, 0.35, 2500); this.tone(600, 0, 0.15, 'sawtooth', 0.06, 120); break;
            case 'critical':
                this.noise(0, 0.25, 0.45, 3000);
                notes([[1568, 0, 0.08], [2093, 0.06, 0.2]], 'square', 0.08);
                break;
            case 'wrong': this.tone(220, 0, 0.25, 'square', 0.1, 110); break;
            case 'damage': this.noise(0, 0.3, 0.5, 400); this.tone(160, 0, 0.3, 'sawtooth', 0.1, 60); break;
            case 'magic': notes([[660, 0, 0.1], [880, 0.08, 0.1], [1320, 0.16, 0.25]], 'triangle', 0.15); break;
            case 'victory':
                notes([[523, 0, 0.12], [523, 0.13, 0.12], [523, 0.26, 0.12], [698, 0.4, 0.5], [784, 0.95, 0.15], [880, 1.1, 0.6]], 'square', 0.09);
                break;
            case 'defeat': notes([[392, 0, 0.3], [349, 0.3, 0.3], [311, 0.6, 0.3], [262, 0.9, 0.8]], 'triangle', 0.15); break;
            case 'levelup':
                notes([[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.1], [1047, 0.3, 0.4]], 'square', 0.09);
                break;
            case 'chest':
                notes([[784, 0, 0.08], [988, 0.08, 0.08], [1175, 0.16, 0.08], [1568, 0.24, 0.5]], 'triangle', 0.15);
                break;
            case 'legend':
                notes([[523, 0, 0.15], [659, 0.15, 0.15], [784, 0.3, 0.15], [1047, 0.45, 0.15], [1319, 0.6, 0.15], [1568, 0.75, 0.8]], 'square', 0.08);
                notes([[262, 0, 1.4]], 'triangle', 0.12);
                break;
            case 'equip': this.noise(0, 0.08, 0.3, 4000); notes([[1200, 0.05, 0.1]], 'square', 0.06); break;
        }
    }

    speak(text) {
        if (!this.enabled || !('speechSynthesis' in window)) return;
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ja-JP';
        u.rate = 0.85;
        speechSynthesis.speak(u);
    }
}

const sfx = new SoundFX();
