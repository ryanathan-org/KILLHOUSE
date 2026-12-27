export type TargetPingKind = 'gong' | 'torso' | 'popper';
export type FootstepSurface = 'concrete' | 'plywood' | 'rubber';
export type ImpactSurface = 'concrete' | 'plywood' | 'rubber' | 'metal';

/**
 * Entirely procedural Web Audio synthesizer: 9mm report with an indoor
 * concrete reverb tail, inharmonic steel target rings, pistol mechanics,
 * footsteps, shell tinkle and a low room-tone bed. No audio files required.
 */
export class SoundSynth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private dry: GainNode | null = null;
  private reverbIn: GainNode | null = null;
  private noiseWhite: AudioBuffer | null = null;
  private noiseBrown: AudioBuffer | null = null;
  private ambientStarted = false;
  private unlockPromise: Promise<void> | null = null;

  volume = 0.82;
  muted = false;

  get isReady(): boolean {
    return this.ctx !== null && this.ctx.state === 'running';
  }

  /** Create/resume the AudioContext. Must be called from a user gesture. */
  unlock(): Promise<void> {
    if (this.unlockPromise) {
      if (this.ctx && this.ctx.state === 'suspended') {
        return this.ctx.resume().then(() => undefined).catch(() => undefined);
      }
      return this.unlockPromise;
    }
    this.unlockPromise = this.initialize().catch((error: unknown) => {
      console.warn('[SoundSynth] Audio initialization failed', error);
      this.unlockPromise = null;
    });
    return this.unlockPromise;
  }

  private async initialize(): Promise<void> {
    const AudioCtor: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    const ctx = new AudioCtor({ latencyHint: 'interactive' });
    this.ctx = ctx;
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => undefined);
    }

    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : this.volume;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 5.5;
    compressor.attack.value = 0.002;
    compressor.release.value = 0.22;
    master.connect(compressor);
    compressor.connect(ctx.destination);
    this.master = master;

    const dry = ctx.createGain();
    dry.gain.value = 1;
    dry.connect(master);
    this.dry = dry;

    const reverbIn = ctx.createGain();
    reverbIn.gain.value = 1;
    const convolver = ctx.createConvolver();
    convolver.buffer = this.createIndoorImpulse(ctx, 2.6);
    const wet = ctx.createGain();
    wet.gain.value = 0.62;
    reverbIn.connect(convolver);
    convolver.connect(wet);
    wet.connect(master);
    this.reverbIn = reverbIn;

    this.noiseWhite = this.createNoiseBuffer(ctx, 2.5, false);
    this.noiseBrown = this.createNoiseBuffer(ctx, 4.0, true);
    this.startAmbientBed();
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number, brown: boolean): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.5;
      } else {
        data[i] = white;
      }
    }
    return buffer;
  }

  /** Synthetic indoor impulse: dense early slapback + decaying diffuse tail. */
  private createIndoorImpulse(ctx: AudioContext, seconds: number): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * seconds);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    const earlyTimes = [0.007, 0.013, 0.021, 0.034, 0.049, 0.071, 0.096, 0.128];
    const earlyGains = [0.8, 0.55, 0.66, 0.42, 0.36, 0.3, 0.22, 0.16];
    for (let channel = 0; channel < 2; channel++) {
      const data = impulse.getChannelData(channel);
      let lowpass = 0;
      for (let i = 0; i < length; i++) {
        const t = i / sampleRate;
        const decay = Math.exp(-t * 2.25) * (1 - Math.exp(-t * 280));
        const noise = (Math.random() * 2 - 1) * decay * 0.34;
        // Darken the tail progressively, like a concrete room absorbing highs.
        const cutoff = 0.16 + 0.45 * Math.exp(-t * 2.8);
        lowpass += (noise - lowpass) * cutoff;
        data[i] = lowpass;
      }
      for (let e = 0; e < earlyTimes.length; e++) {
        const offset = Math.floor((earlyTimes[e] + channel * 0.0025) * sampleRate);
        if (offset < length) {
          const sign = (e + channel) % 2 === 0 ? 1 : -1;
          data[offset] += sign * earlyGains[e] * (channel === 0 ? 0.72 : 0.64);
        }
      }
    }
    return impulse;
  }

  private startAmbientBed(): void {
    if (!this.ctx || !this.master || !this.noiseBrown || this.ambientStarted) return;
    this.ambientStarted = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const bus = ctx.createGain();
    bus.gain.value = 0.055;
    bus.connect(this.master);

    // Ventilation / distant ventilation plant rumble.
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBrown;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 150;
    lp.Q.value = 0.6;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.85;
    noise.connect(lp);
    lp.connect(noiseGain);
    noiseGain.connect(bus);
    noise.start(now);

    // Mains hum + flicker ballast buzz.
    for (const [freq, gainValue] of [
      [60, 0.09],
      [120, 0.035],
      [180, 0.012],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.value = gainValue;
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
    }
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  private get now(): number {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  private route(node: AudioNode, wetAmount: number, when?: number): void {
    if (!this.ctx || !this.dry || !this.reverbIn) return;
    node.connect(this.dry);
    if (wetAmount > 0.001) {
      const send = this.ctx.createGain();
      send.gain.value = wetAmount;
      node.connect(send);
      send.connect(this.reverbIn);
      void when;
    }
  }

  private tone(
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    duration: number,
    peak: number,
    when: number,
    wet: number,
    attack = 0.002,
    bend = 0.28,
  ): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(1, freqStart), when);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), when + duration * bend);
    }
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), when + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(gain);
    this.route(gain, wet, when);
    osc.start(when);
    osc.stop(when + duration + 0.03);
  }

  private noiseBurst(
    when: number,
    duration: number,
    options: {
      type?: BiquadFilterType;
      freq?: number;
      freqEnd?: number;
      q?: number;
      peak: number;
      wet: number;
      attack?: number;
      brown?: boolean;
      playbackRate?: number;
    },
  ): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const source = ctx.createBufferSource();
    source.buffer = options.brown ? this.noiseBrown : this.noiseWhite;
    source.loop = true;
    if (options.playbackRate) source.playbackRate.value = options.playbackRate;
    const filter = ctx.createBiquadFilter();
    filter.type = options.type ?? 'bandpass';
    filter.frequency.setValueAtTime(options.freq ?? 1200, when);
    if (options.freqEnd !== undefined) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(20, options.freqEnd), when + duration * 0.7);
    }
    filter.Q.value = options.q ?? 0.8;
    const gain = ctx.createGain();
    const attack = options.attack ?? 0.002;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, options.peak), when + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    source.connect(filter);
    filter.connect(gain);
    this.route(gain, options.wet, when);
    const offset = Math.random() * 1.4;
    source.start(when, offset);
    source.stop(when + duration + 0.03);
  }

  // -------------------------------------------------------------------------
  // Gunfire and mechanical foley
  // -------------------------------------------------------------------------

  /** 9mm pistol shot: transient crack, chest thump, slide clack + room tail. */
  /** `loud` 1 = open muzzle, under 0.5 = suppressed. `pitch` under 1 = bigger gun. */
  shot(loud = 1, pitch = 1): void {
    if (!this.ctx) return;
    const t = this.now + 0.001;
    const l = Math.min(1.25, loud);
    const quiet = loud < 0.5;
    const body = 1 / pitch;
    // Supersonic / muzzle crack.
    this.noiseBurst(t, 0.045, { type: 'highpass', freq: 2800 * pitch, q: 0.7, peak: quiet ? 0.12 : l, wet: 0.35, attack: 0.0008 });
    // Mid-band powder body.
    this.noiseBurst(t, 0.15 * body, { type: 'bandpass', freq: 1650 * pitch, freqEnd: 520 * pitch, q: 0.62, peak: 0.95 * l, wet: quiet ? 0.25 : 0.62, attack: quiet ? 0.004 : 0.001 });
    // Low-frequency pressure wave.
    this.tone('sine', 185 * pitch, 46 * pitch, 0.19 * body, 1.15 * l, t, 0.36, 0.002, 0.42);
    this.tone('triangle', 310 * pitch, 72 * pitch, 0.085 * body, 0.5 * l, t, 0.3, 0.001, 0.5);
    // Localized slap from the concrete room.
    if (!quiet) this.noiseBurst(t + 0.012, 0.32 * body, { type: 'bandpass', freq: 720 * pitch, freqEnd: 290 * pitch, q: 0.7, peak: 0.36 * l, wet: 0.9, attack: 0.02 });
    // Action cycling clack under the report.
    this.noiseBurst(t + 0.028, 0.035, { type: 'bandpass', freq: 3100, q: 2.2, peak: 0.26, wet: 0.18, attack: 0.001 });
    this.tone('square', 1400, 720, 0.045, 0.12, t + 0.03, 0.15, 0.001, 0.5);
  }

  dryFire(): void {
    const t = this.now + 0.001;
    this.tone('square', 1100, 620, 0.018, 0.22, t, 0.12, 0.001, 0.4);
    this.noiseBurst(t, 0.025, { type: 'highpass', freq: 2600, q: 0.8, peak: 0.25, wet: 0.15, attack: 0.001 });
  }

  flashlightClick(): void {
    const t = this.now + 0.001;
    this.tone('square', 2100, 1500, 0.015, 0.12, t, 0.08, 0.001, 0.5);
    this.noiseBurst(t, 0.018, { type: 'highpass', freq: 3800, q: 1.2, peak: 0.15, wet: 0.08, attack: 0.001 });
  }

  magRelease(): void {
    const t = this.now + 0.001;
    this.tone('square', 1680, 780, 0.035, 0.2, t, 0.15, 0.001, 0.45);
    this.noiseBurst(t, 0.04, { type: 'bandpass', freq: 2400, q: 1.8, peak: 0.3, wet: 0.18, attack: 0.001 });
    this.noiseBurst(t + 0.02, 0.11, { type: 'bandpass', freq: 1300, freqEnd: 640, q: 1.2, peak: 0.13, wet: 0.12, attack: 0.01 });
  }

  magInsert(): void {
    const t = this.now + 0.001;
    this.tone('sine', 160, 72, 0.08, 0.55, t, 0.15, 0.002, 0.6);
    this.noiseBurst(t, 0.055, { type: 'bandpass', freq: 1750, q: 1.4, peak: 0.48, wet: 0.2, attack: 0.001 });
    this.tone('square', 2100, 900, 0.025, 0.15, t + 0.006, 0.15, 0.001, 0.4);
    this.noiseBurst(t + 0.045, 0.035, { type: 'bandpass', freq: 2900, q: 2, peak: 0.24, wet: 0.2, attack: 0.001 });
  }

  slideRack(): void {
    const t = this.now + 0.001;
    this.noiseBurst(t, 0.13, { type: 'bandpass', freq: 2100, freqEnd: 3400, q: 1.1, peak: 0.3, wet: 0.18, attack: 0.02 });
    this.tone('sawtooth', 480, 690, 0.12, 0.07, t, 0.1, 0.02, 0.7);
    this.noiseBurst(t + 0.135, 0.04, { type: 'bandpass', freq: 2600, q: 1.5, peak: 0.46, wet: 0.25, attack: 0.001 });
    this.tone('square', 1200, 520, 0.04, 0.18, t + 0.135, 0.2, 0.001, 0.4);
  }

  slideForward(): void {
    const t = this.now + 0.001;
    this.noiseBurst(t, 0.035, { type: 'bandpass', freq: 3300, q: 1.4, peak: 0.32, wet: 0.2, attack: 0.001 });
    this.tone('square', 1500, 580, 0.045, 0.24, t, 0.22, 0.001, 0.4);
    this.tone('sine', 240, 110, 0.06, 0.28, t, 0.2, 0.001, 0.5);
    this.noiseBurst(t + 0.012, 0.08, { type: 'bandpass', freq: 1900, freqEnd: 900, q: 1.2, peak: 0.14, wet: 0.35, attack: 0.008 });
  }

  // -------------------------------------------------------------------------
  // Steel targets and environment
  // -------------------------------------------------------------------------

  /**
   * Inharmonic steel plate ring, scheduled after the bullet's travel time.
   * The room reverb carries the tail so distant plates sound distant.
   */
  targetPing(distance: number, kind: TargetPingKind, pitchScale = 1): void {
    if (!this.ctx) return;
    const delay = Math.min(0.35, Math.max(0, distance / 343));
    const t = this.now + delay + 0.001;
    const s = pitchScale;
    const base = kind === 'gong' ? 392 : kind === 'torso' ? 610 : 830;
    const decay = kind === 'gong' ? 1.25 : kind === 'torso' ? 0.72 : 0.42;
    const ratios =
      kind === 'gong'
        ? [1, 2.31, 3.86, 5.62, 7.48]
        : kind === 'torso'
          ? [1, 2.56, 4.21, 6.4, 8.1]
          : [1, 2.78, 4.95, 7.3];
    const levels = kind === 'gong' ? [0.5, 0.34, 0.24, 0.15, 0.09] : kind === 'torso' ? [0.42, 0.3, 0.18, 0.1, 0.06] : [0.4, 0.24, 0.14, 0.08];
    const wet = kind === 'gong' ? 0.55 : 0.4;
    const volume = 1 / (1 + distance * 0.055);

    for (let i = 0; i < ratios.length; i++) {
      const freq = base * ratios[i] * s * (1 + (i % 2 === 0 ? 0.004 : -0.003));
      const partialDecay = decay / (1 + i * 0.36);
      this.tone(i === 0 ? 'triangle' : 'sine', freq, freq * 0.997, partialDecay, levels[i] * volume, t + i * 0.002, wet, 0.0015, 0.9);
    }
    // Impact tick + brief metallic scrape.
    this.noiseBurst(t, 0.022, { type: 'bandpass', freq: 4200 * s, q: 2.4, peak: 0.62 * volume, wet: 0.25, attack: 0.0005 });
    this.noiseBurst(t + 0.004, 0.09, { type: 'bandpass', freq: 2600 * s, freqEnd: 1500 * s, q: 2.8, peak: 0.2 * volume, wet: 0.35, attack: 0.004 });
    this.tone('sine', 120, 62, 0.08, 0.22 * volume, t, 0.18, 0.002, 0.5);
  }

  /** Dull thunk when the reset switch is pressed (follow with resetBeep). */
  resetClunk(): void {
    const t = this.now + 0.001;
    this.tone('sine', 130, 58, 0.12, 0.55, t, 0.16, 0.002, 0.5);
    this.noiseBurst(t, 0.05, { type: 'bandpass', freq: 900, q: 1.1, peak: 0.32, wet: 0.2, attack: 0.001 });
  }

  resetBeep(): void {
    const t = this.now + 0.06;
    this.tone('square', 880, 880, 0.07, 0.08, t, 0.25, 0.003, 0.9);
    this.tone('square', 1320, 1320, 0.11, 0.08, t + 0.09, 0.35, 0.003, 0.9);
  }

  /** Winch / chain rattle as all steel targets are hauled upright. */
  resetMechanism(): void {
    const t = this.now + 0.08;
    this.noiseBurst(t, 0.9, { type: 'bandpass', freq: 360, freqEnd: 520, q: 0.8, peak: 0.22, wet: 0.3, attack: 0.08 });
    this.tone('sawtooth', 62, 94, 0.8, 0.12, t, 0.2, 0.08, 0.9);
    for (let i = 0; i < 7; i++) {
      const when = t + 0.05 + i * 0.105 + Math.random() * 0.03;
      this.noiseBurst(when, 0.05, { type: 'bandpass', freq: 2600 + Math.random() * 1300, q: 3, peak: 0.12, wet: 0.35, attack: 0.002 });
      this.tone('sine', 1700 + Math.random() * 1400, 1500, 0.1, 0.045, when, 0.35, 0.002, 0.9);
    }
  }

  footstep(surface: FootstepSurface, sprint: boolean): void {
    if (!this.ctx) return;
    const t = this.now + 0.001 + Math.random() * 0.01;
    const gain = (sprint ? 0.34 : 0.22) * (0.85 + Math.random() * 0.3);
    const toneSweep = surface === 'rubber' ? 95 : surface === 'plywood' ? 130 : 108;
    this.tone('sine', toneSweep, 48, 0.085, gain * 1.05, t, 0.22, 0.002, 0.5);
    const center = surface === 'concrete' ? 720 : surface === 'plywood' ? 410 : 300;
    this.noiseBurst(t, 0.085, {
      type: 'bandpass',
      freq: center * (0.85 + Math.random() * 0.3),
      freqEnd: center * 0.55,
      q: surface === 'plywood' ? 2.1 : 1.1,
      peak: gain * 0.72,
      wet: 0.22,
      attack: 0.002,
    });
    if (surface === 'concrete') {
      this.noiseBurst(t + 0.012, 0.07, { type: 'highpass', freq: 2300, q: 0.7, peak: gain * 0.2, wet: 0.15, attack: 0.004 });
    }
    if (surface === 'plywood') {
      this.tone('triangle', 210, 150, 0.1, gain * 0.35, t, 0.25, 0.003, 0.8);
    }
  }

  impact(surface: ImpactSurface, distance: number): void {
    if (!this.ctx) return;
    const t = this.now + Math.min(0.2, distance / 343);
    const volume = 1 / (1 + distance * 0.06);
    if (surface === 'plywood') {
      this.noiseBurst(t, 0.06, { type: 'bandpass', freq: 780, q: 2.2, peak: 0.34 * volume, wet: 0.25, attack: 0.001 });
      this.tone('triangle', 190, 120, 0.07, 0.16 * volume, t, 0.25, 0.001, 0.7);
    } else if (surface === 'rubber') {
      this.noiseBurst(t, 0.045, { type: 'lowpass', freq: 620, q: 0.8, peak: 0.3 * volume, wet: 0.12, attack: 0.001 });
    } else {
      this.noiseBurst(t, 0.05, { type: 'bandpass', freq: 1700, freqEnd: 600, q: 0.9, peak: 0.34 * volume, wet: 0.3, attack: 0.001 });
      this.noiseBurst(t, 0.025, { type: 'highpass', freq: 3500, q: 0.8, peak: 0.15 * volume, wet: 0.2, attack: 0.001 });
    }
  }

  /** Tiny brass ping when a casing bounces on concrete. */
  shellTinkle(volume = 0.12, pitch = 1): void {
    if (!this.ctx) return;
    const t = this.now + 0.001;
    const f = (3200 + Math.random() * 1900) * pitch;
    this.tone('sine', f, f * 0.94, 0.09, volume, t, 0.25, 0.001, 0.9);
    this.tone('sine', f * 2.41, f * 2.3, 0.045, volume * 0.45, t, 0.2, 0.001, 0.9);
  }

  uiClick(): void {
    if (!this.ctx) return;
    const t = this.now + 0.001;
    this.tone('sine', 760, 520, 0.05, 0.1, t, 0.12, 0.002, 0.5);
    this.noiseBurst(t, 0.025, { type: 'highpass', freq: 2400, q: 0.8, peak: 0.08, wet: 0.08, attack: 0.001 });
  }

  dispose(): void {
    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
      this.unlockPromise = null;
      this.ambientStarted = false;
    }
  }
}
