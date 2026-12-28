import * as THREE from 'three';
import type { GunId } from '../guns/catalog';

export type TargetPingKind = 'gong' | 'torso' | 'popper';
export type FootstepSurface = 'concrete' | 'plywood' | 'rubber';
export type ImpactSurface = 'concrete' | 'plywood' | 'rubber' | 'metal';

/** Recordings in public/audio and how many takes there are of each (CREDITS.md). */
const TAKES = {
  g17: 3, ak47: 3, akt: 3, aug: 2, garand: 2, m4s: 2, r870: 2, quiet: 3,
  mag_out: 1, mag_in: 1, bolt: 1, rack: 1, shell_in: 1, clip_ping: 1, casing: 2,
  g18_dry_fire: 1, g18_mag_insert: 1, g18_mag_release: 1, g18_slide_forward: 1,
  concrete: 3, wood: 3, metal: 3, body: 2, steel: 1, drum: 1, glass: 3, break: 2, dink: 1, step: 8,
  open: 3, shut: 3, rattle: 1, latch: 1, creak: 1, police: 1, officer_down: 1, toc_clear: 1, toc_secured: 1, scream: 1, yell: 2,
} as const;
type Voice = keyof typeof TAKES;

/**
 * Game sound: recordings of real guns, impacts and boots, in a concrete room.
 * Only the building's hum and the range machinery are synthesized.
 */
export class SoundSynth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private dry: GainNode | null = null;
  private reverbIn: GainNode | null = null;
  private noiseWhite: AudioBuffer | null = null;
  private noiseBrown: AudioBuffer | null = null;
  private ambientStarted = false;
  private readonly samples = new Map<Voice, AudioBuffer[]>();
  /** Last take of each voice, so none plays twice in a row. */
  private readonly lastTake = new Map<Voice, number>();

  private readonly ear = new THREE.Vector3();
  private readonly facing = new THREE.Vector3();
  private readonly top = new THREE.Vector3();

  volume = 0.82;
  muted = false;

  get isReady(): boolean {
    return this.ctx !== null && this.ctx.state === 'running';
  }

  /** Start sound output. Must be called from a user gesture. */
  async unlock(): Promise<void> {
    this.initialize();
    if (this.ctx?.state === 'suspended') await this.ctx.resume().catch(() => undefined);
  }

  /** Build the audio graph. Slow (about 100 ms), so preload() does it behind the loading screen. */
  private initialize(): void {
    if (this.ctx) return;
    const AudioCtor: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    const ctx = new AudioCtor({ latencyHint: 'interactive' });
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : this.volume;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -9;
    compressor.knee.value = 9;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.002;
    compressor.release.value = 0.12;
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
    convolver.buffer = this.createIndoorImpulse(ctx, 1.4);
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    reverbIn.connect(convolver);
    convolver.connect(wet);
    wet.connect(master);
    this.reverbIn = reverbIn;

    this.noiseWhite = this.createNoiseBuffer(ctx, 2.5, false);
    this.noiseBrown = this.createNoiseBuffer(ctx, 4.0, true);
    this.startAmbientBed();
  }

  /**
   * Fetch and decode every recording behind the loading screen. An offline
   * context can decode before the click that a live AudioContext needs.
   */
  async preload(): Promise<void> {
    this.initialize();
    if (typeof OfflineAudioContext === 'undefined') return;
    const ctx = new OfflineAudioContext(1, 1, 44100);
    const load = async (file: string): Promise<AudioBuffer | null> => {
      try {
        const response = await fetch(new URL(`audio/${file}.wav`, document.baseURI));
        return response.ok ? await ctx.decodeAudioData(await response.arrayBuffer()) : null;
      } catch {
        return null; // One missing sound is no reason not to start.
      }
    };
    await Promise.all((Object.keys(TAKES) as Voice[]).map(async (voice) => {
      const n = TAKES[voice];
      const takes = await Promise.all(Array.from({ length: n }, (_, i) => load(n === 1 ? voice : `${voice}_${i + 1}`)));
      this.samples.set(voice, takes.filter((t) => t !== null));
    }));
  }

  /** Every frame: where the player's head is and which way it faces. */
  listen(camera: THREE.Camera): void {
    const e = camera.matrixWorld.elements;
    this.ear.set(e[12], e[13], e[14]);
    if (!this.ctx) return;
    this.facing.set(-e[8], -e[9], -e[10]).normalize();
    this.top.set(e[4], e[5], e[6]).normalize();
    const { listener: l } = this.ctx;
    const { ear, facing: f, top } = this;
    if (l.positionX) {
      l.positionX.value = ear.x; l.positionY.value = ear.y; l.positionZ.value = ear.z;
      l.forwardX.value = f.x; l.forwardY.value = f.y; l.forwardZ.value = f.z;
      l.upX.value = top.x; l.upY.value = top.y; l.upZ.value = top.z;
    } else {
      // Firefox still has the older calls only.
      l.setPosition(ear.x, ear.y, ear.z);
      l.setOrientation(f.x, f.y, f.z, top.x, top.y, top.z);
    }
  }

  /**
   * Play a take of a recording. `wet` is how much of the room is heard, `after`
   * a delay in seconds. With `at` it comes from that point in the world.
   */
  private play(voice: Voice, volume: number, rate = 1, wet = 0.15, after = 0, at?: THREE.Vector3, sharp = false, muffled = false): void {
    const takes = this.samples.get(voice);
    if (!this.ctx || !this.dry || !this.reverbIn || !takes?.length) return;
    const { ctx } = this;
    const last = this.lastTake.get(voice) ?? 0;
    const take = takes.length > 1 ? (last + 1 + Math.floor(Math.random() * (takes.length - 1))) % takes.length : 0;
    this.lastTake.set(voice, take);
    const when = ctx.currentTime + 0.001 + after;
    const source = ctx.createBufferSource();
    source.buffer = takes[take];
    source.playbackRate.value = rate * (0.98 + Math.random() * 0.04);
    const gain = ctx.createGain();
    gain.gain.value = volume * (muffled ? 0.7 : 1);
    let out: AudioNode = source.connect(gain);
    if (muffled) {
      // Through a wall only the low end is left.
      const wall = ctx.createBiquadFilter();
      wall.type = 'lowpass';
      wall.frequency.value = 850;
      out = out.connect(wall);
    }
    const send = ctx.createGain();
    send.gain.value = wet;
    out.connect(send).connect(this.reverbIn);
    if (at) {
      // Direction only; how it fades with distance is set per sound. Head shape
      // filtering tells front from back, but costs more, so impacts go without.
      const panner = new PannerNode(ctx, { panningModel: sharp ? 'HRTF' : 'equalpower', rolloffFactor: 0, positionX: at.x, positionY: at.y, positionZ: at.z });
      out = out.connect(panner);
    }
    out.connect(this.dry);
    source.start(when);
  }

  /** Something out in the world: quieter, later and more of the room the further away. */
  private playAt(voice: Voice, volume: number, at: THREE.Vector3, rate = 1): void {
    const distance = at.distanceTo(this.ear);
    this.play(voice, volume / (1 + distance * 0.07), rate, Math.min(0.6, 0.18 + distance * 0.02), Math.min(0.25, distance / 343), at);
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
        const decay = Math.exp(-t * 4.6) * (1 - Math.exp(-t * 280));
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

  /** `loud` under 0.5 = suppressed. Someone else's gun has a place in the world, and maybe a wall in front. */
  shot(gun: GunId, loud = 1, at?: THREE.Vector3, muffled = false): void {
    const quiet = loud < 0.5;
    const near = at ? this.nearness(at) : 1;
    const room = quiet ? 0.12 : 0.3 + 0.4 * (1 - near);
    this.play(quiet || gun === 'mp5' ? 'quiet' : gun, (quiet ? 0.6 : 0.95) * near, 1, room, 0, at, true, muffled);
  }

  /** Loudness of something at a point: full beside us, faint across the building. */
  private nearness(at: THREE.Vector3): number {
    return 1 / (1 + (at.distanceTo(this.ear) / 9) ** 1.6);
  }

  dryFire(): void {
    this.play('g18_dry_fire', 0.7, 1, 0.08);
  }

  flashlightClick(): void {
    const t = this.now + 0.001;
    this.tone('square', 2100, 1500, 0.015, 0.12, t, 0.08, 0.001, 0.5);
    this.noiseBurst(t, 0.018, { type: 'highpass', freq: 3800, q: 1.2, peak: 0.15, wet: 0.08, attack: 0.001 });
  }

  magRelease(gun: GunId): void {
    if (gun === 'garand') this.play('clip_ping', 0.5, 1.5, 0.3);
    else this.play(gun === 'g17' ? 'g18_mag_release' : 'mag_out', 0.8);
  }

  /** Empty magazine hitting concrete. */
  magDrop(at: THREE.Vector3): void {
    this.playAt('metal', 0.24, at, 0.62);
  }

  magInsert(gun: GunId): void {
    this.play(gun === 'g17' ? 'g18_mag_insert' : gun === 'm4s' || gun === 'r870' ? 'shell_in' : 'mag_in', 0.8);
  }

  /** The action closing on a fresh round; on the pump gun, one whole stroke. */
  action(gun: GunId): void {
    this.play(gun === 'g17' ? 'g18_slide_forward' : gun === 'r870' ? 'rack' : 'bolt', gun === 'r870' ? 0.55 : 0.75);
  }

  /** Our bullet landed on another player. */
  hitMark(head: boolean): void {
    if (head) this.play('dink', 0.5, 1.15, 0.05);
    else this.play('body', 0.35, 1.3, 0.05);
  }

  // -------------------------------------------------------------------------
  // Steel targets and environment
  // -------------------------------------------------------------------------

  /** A steel plate rings; bigger ones lower. */
  targetPing(at: THREE.Vector3, kind: TargetPingKind, pitchScale = 1): void {
    this.playAt('steel', 0.8, at, (kind === 'gong' ? 0.55 : kind === 'torso' ? 0.8 : 1.05) * pitchScale);
  }

  /** Dull thunk when the reset switch is pressed (follow with resetBeep). */
  resetClunk(): void {
    const t = this.now + 0.001;
    this.tone('sine', 130, 58, 0.12, 0.55, t, 0.16, 0.002, 0.5);
    this.noiseBurst(t, 0.05, { type: 'bandpass', freq: 900, q: 1.1, peak: 0.32, wet: 0.2, attack: 0.001 });
  }

  /** A device counting down somewhere. */
  beep(at: THREE.Vector3): void {
    if (!this.ctx) return;
    this.tone('square', 1960, 1960, 0.06, 0.05 * this.nearness(at) ** 1.5, this.now + 0.01, 0.3, 0.003, 0.9);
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

  /** Our own feet, or someone else's at a point. */
  footstep(surface: FootstepSurface, sprint: boolean, at?: THREE.Vector3, muffled = false): void {
    const soft = surface === 'rubber';
    const near = at ? this.nearness(at) * 1.3 : 1;
    // Running lands harder and shorter.
    this.play('step', near * (sprint ? 0.62 : 0.36) * (0.85 + Math.random() * 0.3) * (soft ? 0.6 : 1), (sprint ? 1.08 : 0.97) * (soft ? 0.86 : 1), 0.22, 0, at, true, muffled);
  }

  impact(surface: ImpactSurface, at: THREE.Vector3): void {
    const voice = surface === 'plywood' ? 'wood' : surface === 'rubber' ? 'body' : surface;
    this.playAt(voice, surface === 'metal' ? 0.45 : 0.6, at, surface === 'rubber' ? 1.2 : 1);
  }

  glassBreak(at: THREE.Vector3): void {
    this.playAt('glass', 0.8, at);
  }

  /** Crates and plywood barricades. */
  woodBreak(at: THREE.Vector3): void {
    this.playAt('break', 0.9, at, 0.85);
  }

  /** A blue drum taking a round. */
  drumDent(at: THREE.Vector3): void {
    this.playAt('drum', 0.8, at);
  }

  /** Red drum explosion: a 12 gauge slowed to a third, over a pressure wave. */
  drumBlast(at: THREE.Vector3): void {
    this.playAt('r870', 1.6, at, 0.34);
    this.playAt('drum', 0.9, at, 0.5);
    this.tone('sine', 92, 26, 0.55, 0.9 / (1 + at.distanceTo(this.ear) * 0.05), this.now + 0.001, 0.4, 0.002, 0.4);
  }

  /** Short electrical buzz and crackle for shot-out signs and lamp sparks. */
  sparkZap(at: THREE.Vector3): void {
    if (!this.ctx) return;
    const distance = at.distanceTo(this.ear);
    const t = this.now + Math.min(0.25, distance / 343) + 0.001;
    const v = 1 / (1 + distance * 0.07);
    this.tone('square', 145 + Math.random() * 60, 62, 0.12, 0.16 * v, t, 0.2, 0.001, 0.4);
    this.tone('sawtooth', 2400 + Math.random() * 900, 520, 0.07, 0.09 * v, t, 0.25, 0.001, 0.7);
    for (let i = 0; i < 3; i++) {
      const when = t + i * (0.018 + Math.random() * 0.022);
      this.noiseBurst(when, 0.025, { type: 'highpass', freq: 3200 + Math.random() * 1800, q: 0.9, peak: (0.22 + Math.random() * 0.12) * v, wet: 0.25, attack: 0.0008 });
    }
  }

  /** A case bouncing on concrete. */
  shellTinkle(volume: number, pitch: number, at: THREE.Vector3): void {
    this.playAt('casing', volume * 1.7, at, pitch);
  }

  /** A door at a point: what it sounds like depends on what was done to it. */
  door(what: 'open' | 'shut' | 'creak' | 'rattle' | 'latch' | 'kick', at: THREE.Vector3, steel: boolean): void {
    if (what === 'kick') {
      this.playAt('break', 1, at, 0.72);
      this.playAt(steel ? 'drum' : 'shut', 1, at, 0.7);
      return;
    }
    this.playAt(what, { open: 0.5, shut: 0.55, creak: 0.35, rattle: 0.5, latch: 0.4 }[what], at, steel ? 0.8 : 1);
  }

  /** Someone's voice, in the building or, without a place, in our ear. */
  voice(who: 'police' | 'officer_down' | 'toc_clear' | 'toc_secured' | 'scream' | 'yell', at?: THREE.Vector3, rate = 1, muffled = false): void {
    this.play(who, 0.75 * (at ? this.nearness(at) * 1.2 : 0.6), rate, at ? 0.35 : 0.02, 0, at, true, muffled);
  }

  /** A flashbang. `ears` 0..1: how much of it we got ourselves. */
  bang(at: THREE.Vector3, ears: number): void {
    this.playAt('r870', 1.9, at, 0.62);
    this.playAt('ak47', 1.4, at, 0.8);
    if (!this.ctx || ears < 0.1) return;
    this.tone('sine', 5200, 5100, 1.4 + 2.6 * ears, 0.05 * ears, this.now + 0.05, 0, 0.05, 1);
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

      this.ambientStarted = false;
    }
  }
}
