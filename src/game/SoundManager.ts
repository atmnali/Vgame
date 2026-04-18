class SoundManager {
    private ctx: AudioContext | null = null;
    private masterGain: GainNode | null = null;
    private droneOsc: OscillatorNode | null = null;
    private droneGain: GainNode | null = null;
    private sequencerInterval: number | null = null;
    private isMuted: boolean = false;

    constructor() {
        // Init happens on first user interaction to satisfy browser policies
    }

    private init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.connect(this.ctx.destination);
        this.masterGain.gain.value = 0.3; // Default volume
    }

    public toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterGain && this.ctx) {
            this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.3, this.ctx.currentTime, 0.1);
        }

        if (!this.isMuted) {
            this.startAmbience();
        } else {
            this.stopAmbience();
        }

        return this.isMuted;
    }

    public get muted(): boolean {
        return this.isMuted;
    }

    public startAmbience() {
        this.init();
        if (this.droneOsc || this.isMuted) return;

        // --- LAYER 1: The Deep Drone ---
        this.droneOsc = this.ctx!.createOscillator();
        this.droneOsc.type = 'sawtooth';
        this.droneOsc.frequency.setValueAtTime(55, this.ctx!.currentTime); // A1 (Low)

        const filter = this.ctx!.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, this.ctx!.currentTime);

        this.droneGain = this.ctx!.createGain();
        this.droneGain.gain.setValueAtTime(0.08, this.ctx!.currentTime);

        this.droneOsc.connect(filter);
        filter.connect(this.droneGain);
        this.droneGain.connect(this.masterGain!);

        this.droneOsc.start();

        // Automated Filter Sweep for Drone
        const lfo = this.ctx!.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.05, this.ctx!.currentTime); // Very slow sweep
        const lfoGain = this.ctx!.createGain();
        lfoGain.gain.setValueAtTime(100, this.ctx!.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        // --- LAYER 2: Generative Melody (The "Music") ---
        this.startMusicSequencer();
    }

    private startMusicSequencer() {
        if (this.sequencerInterval) clearInterval(this.sequencerInterval);

        // Cyberpunk Scale (Minor Pentatonic + extra tension)
        // A minor: A, C, D, E, G
        const scale = [220, 261.63, 293.66, 329.63, 392.00, 440];

        this.sequencerInterval = window.setInterval(() => {
            if (this.isMuted || !this.ctx) return;

            // 40% chance to play a note every step
            if (Math.random() > 0.6) {
                const freq = scale[Math.floor(Math.random() * scale.length)];
                this.playNote(freq, 2.0, 'sine', 0.05); // Long release, soft sine
            }

            // 20% chance to play a bass note
            if (Math.random() > 0.8) {
                this.playNote(scale[0] / 2, 3.0, 'triangle', 0.08); // Lower octave
            }

        }, 400);
    }

    private playNote(freq: number, duration: number, type: OscillatorType, vol: number) {
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Envelope
        const now = this.ctx.currentTime;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.5); // Slow attack
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(now);
        osc.stop(now + duration);
    }

    public stopAmbience() {
        if (this.droneOsc) {
            this.droneOsc.stop();
            this.droneOsc.disconnect();
            this.droneOsc = null;
        }
        if (this.sequencerInterval) {
            clearInterval(this.sequencerInterval);
            this.sequencerInterval = null;
        }
    }

    public playClick() {
        if (this.isMuted) return;
        this.init();
        if (this.ctx?.state === 'suspended') this.ctx.resume();

        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.connect(gain);
        gain.connect(this.masterGain!);

        // Sci-fi chirp
        osc.frequency.setValueAtTime(2000, this.ctx!.currentTime);
        osc.frequency.exponentialRampToValueAtTime(500, this.ctx!.currentTime + 0.1);

        gain.gain.setValueAtTime(0.1, this.ctx!.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx!.currentTime + 0.1);

        osc.start();
        osc.stop(this.ctx!.currentTime + 0.1);
    }

    public playSuccess() {
        if (this.isMuted) return;
        this.init();

        // Simple major triad arpeggio
        const notes = [440, 554.37, 659.25]; // A4, C#5, E5
        const now = this.ctx!.currentTime;

        notes.forEach((freq, i) => {
            const osc = this.ctx!.createOscillator();
            const gain = this.ctx!.createGain();
            osc.connect(gain);
            gain.connect(this.masterGain!);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.1);

            gain.gain.setValueAtTime(0, now + i * 0.1);
            gain.gain.linearRampToValueAtTime(0.1, now + i * 0.1 + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.5);

            osc.start(now + i * 0.1);
            osc.stop(now + i * 0.1 + 0.5);
        });
    }
}

export const audioManager = new SoundManager();
