"use client";

import { SITE_CONFIG } from "@/lib/config";

// Gentle pentatonic scale inspired by evening festive melodies (C4 major pentatonic / Bhupali feel)
const MELODY_NOTES = [
  523.25, // C5 (Sa)
  587.33, // D5 (Re)
  659.25, // E5 (Ga)
  783.99, // G5 (Pa)
  880.0, // A5 (Dha)
  783.99, // G5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  659.25, // E5
  783.99, // G5
  1046.5, // C6 (High Sa)
  880.0, // A5
  783.99, // G5
  659.25, // E5
  587.33, // D5
];

const MELODY_GAPS = [
  0.75, 0.55, 0.75, 0.9, 0.65, 0.55, 0.7, 1.0, 0.7, 0.55, 0.65, 1.15, 0.65, 0.6,
  0.8, 1.35,
];

class FestiveAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private usingHtmlAudio = false;
  private started = false;
  private muted = false;
  private melodyTimer: number | null = null;
  private melodyStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.75;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public async start(): Promise<void> {
    if (this.started) {
      this.applyMute();
      return;
    }
    this.started = true;
    this.ensureContext();

    // Try custom MP3 first if configured
    if (SITE_CONFIG.audio.src) {
      try {
        const audio = new Audio(SITE_CONFIG.audio.src);
        audio.loop = SITE_CONFIG.audio.loop;
        audio.volume = this.muted ? 0 : SITE_CONFIG.audio.volume;
        audio.preload = "auto";

        const loaded = await new Promise<boolean>((resolve) => {
          const timeout = window.setTimeout(() => resolve(false), 1200);
          audio.addEventListener(
            "canplaythrough",
            () => {
              window.clearTimeout(timeout);
              resolve(true);
            },
            { once: true }
          );
          audio.addEventListener(
            "error",
            () => {
              window.clearTimeout(timeout);
              resolve(false);
            },
            { once: true }
          );
          audio.load();
        });

        if (loaded) {
          await audio.play();
          this.htmlAudio = audio;
          this.usingHtmlAudio = true;
          return;
        }
      } catch {
        // Gracefully fall back to built-in soft festive chime melody
      }
    }

    this.usingHtmlAudio = false;
    this.startDrone();
    this.scheduleNextMelodyNote();
  }

  private startDrone(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.droneGain) return;

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.0;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;

    // Warm Sa-Pa tanpura-inspired fifth pad
    const freqs = [130.81, 196.0, 261.63];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 2 ? "sine" : "triangle";
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.28 : idx === 1 ? 0.16 : 0.09;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    });

    filter.connect(droneGain);
    droneGain.connect(this.masterGain);

    const now = ctx.currentTime;
    droneGain.gain.cancelScheduledValues(now);
    droneGain.gain.linearRampToValueAtTime(0.11, now + 2.4);
    this.droneGain = droneGain;
  }

  private playChime(
    freq: number,
    duration = 1.4,
    volume = 0.085,
    delay = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overGain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overGain.gain.value = 0.18;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  private scheduleNextMelodyNote(): void {
    if (!this.started || this.usingHtmlAudio) return;
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
    }

    const idx = this.melodyStep % MELODY_NOTES.length;
    const freq = MELODY_NOTES[idx];
    const gap = MELODY_GAPS[idx];

    if (!this.muted) {
      this.playChime(freq, 1.85, 0.07);
      // Soft harmonic sparkle every fourth beat
      if (idx % 4 === 0) {
        this.playChime(freq / 2, 2.2, 0.045, 0.06);
      }
    }

    this.melodyStep += 1;
    this.melodyTimer = window.setTimeout(() => {
      this.scheduleNextMelodyNote();
    }, gap * 1000);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyMute();
  }

  public getMuted(): boolean {
    return this.muted;
  }

  private applyMute(): void {
    if (this.htmlAudio) {
      this.htmlAudio.volume = this.muted ? 0 : SITE_CONFIG.audio.volume;
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(
        this.muted ? 0 : 0.75,
        now + 0.15
      );
    }
  }

  public restart(): void {
    this.melodyStep = 0;
    if (this.htmlAudio) {
      try {
        this.htmlAudio.currentTime = 0;
        if (!this.muted) {
          this.htmlAudio.play().catch(() => {});
        }
      } catch {
        // ignore
      }
    } else if (!this.started) {
      this.start().catch(() => {});
    }
  }

  public stop(): void {
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  // Delightful subtle festive interaction sounds
  public playDoorOpen(): void {
    if (this.muted) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playChime(f, 1.8, 0.085, i * 0.11);
    });
  }

  public playDiyaLight(index = 0): void {
    if (this.muted) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    this.playChime(notes[index % notes.length], 0.95, 0.065);
  }

  public playGiftBurst(): void {
    if (this.muted) return;
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((f, i) => {
      this.playChime(f, 1.25, 0.09, i * 0.06);
    });
  }

  public playBalloonPop(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    // Quick playful pop envelope
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.08);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.11);

    // Cheerful sparkle chime right after pop
    this.playChime(880, 0.65, 0.075, 0.05);
    this.playChime(1174.66, 0.75, 0.06, 0.1);
  }

  public playFireworkPop(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    // Soft distant crackle noise burst
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.5);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1100 + Math.random() * 900;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }
}

export const festiveAudio = new FestiveAudioManager();
