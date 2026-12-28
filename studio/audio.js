// Studio audio: synthesized sounds with clean re-triggering.
//
// Every play gets its own Voice (a gain bus). Playing the same icon again
// fades the old voice out in ~30 ms and stops its sources, so rapid clicks
// never stack up into a long tail. A compressor on the master keeps many
// icons at once from clipping.

let ctx, master, noiseBuf, shaper;

// Sound packs: the same motions, voiced differently. Each pack shifts pitch,
// can force a waveform, and colors the whole mix with one filter.
export const PACKS = {
  crisp: { label: "Crisp", pitch: 1, gain: 1, filter: ["allpass", 1000] },
  felt: { label: "Felt", pitch: 0.82, gain: 1.25, filter: ["lowpass", 1300, 0.6] },
  glass: { label: "Glass", pitch: 1.45, gain: 0.9, filter: ["highpass", 450, 0.7] },
  arcade: { label: "Arcade", pitch: 1, gain: 0.45, type: "square", filter: ["lowpass", 4200, 0.7] },
};
let pack = PACKS.crisp;
export function setPack(name) {
  pack = PACKS[name] ?? PACKS.crisp;
  if (shaper) applyShaper();
}
function applyShaper() {
  const [type, f, q = 0.7] = pack.filter;
  shaper.type = type;
  shaper.frequency.value = f;
  shaper.Q.value = q;
}

function ac() {
  if (!ctx) {
    ctx = new AudioContext();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 6;
    master = ctx.createGain();
    master.gain.value = 0.8;
    shaper = ctx.createBiquadFilter();
    applyShaper();
    master.connect(shaper).connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

const FADE = 0.03;

export class Voice {
  constructor(pan = 0) {
    const c = ac();
    this.c = c;
    this.t0 = c.currentTime + 0.005;
    this.sources = [];
    this.bus = c.createGain();
    this.panner = c.createStereoPanner();
    this.panner.pan.value = clamp(pan);
    this.bus.connect(this.panner).connect(master);
    this.end = this.t0;
  }

  // Time in seconds from the start of this voice.
  at(sec) {
    return this.t0 + sec;
  }

  _track(src, stopAt) {
    this.sources.push(src);
    this.end = Math.max(this.end, stopAt);
    src.onended = () => {
      this.sources = this.sources.filter((s) => s !== src);
      if (!this.sources.length) {
        // Free the whole chain, panner included.
        this.bus.disconnect();
        this.panner.disconnect();
        this.onDone?.();
      }
    };
  }

  tone(sec, freq, dur, { to, type = "sine", gain = 0.4, attack = 0.004, detune = 0 } = {}) {
    const c = this.c, t = this.at(sec);
    const o = c.createOscillator();
    const g = c.createGain();
    freq *= pack.pitch;
    if (to) to *= pack.pitch;
    gain *= pack.gain;
    o.type = pack.type ?? type;
    o.detune.value = detune;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + Math.max(dur * 0.8, 0.01));
    envelope(g.gain, t, gain, attack, dur);
    o.connect(g).connect(this.bus);
    o.start(t);
    o.stop(t + dur + 0.02);
    this._track(o, t + dur + 0.02);
  }

  noise(sec, dur, { filter = "bandpass", f = 1000, f2, q = 1, gain = 0.3, attack = 0.002 } = {}) {
    const c = this.c, t = this.at(sec);
    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    f *= pack.pitch;
    if (f2) f2 *= pack.pitch;
    gain *= pack.gain;
    const flt = c.createBiquadFilter();
    flt.type = filter;
    flt.frequency.setValueAtTime(f, t);
    if (f2) flt.frequency.exponentialRampToValueAtTime(f2, t + dur);
    flt.Q.value = q;
    const g = c.createGain();
    envelope(g.gain, t, gain, attack, dur);
    src.connect(flt).connect(g).connect(this.bus);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.02);
    this._track(src, t + dur + 0.02);
  }

  setPan(v) {
    this.panner.pan.setTargetAtTime(clamp(v), this.c.currentTime, 0.02);
  }

  // Fade out fast and stop everything still scheduled.
  stop() {
    const now = this.c.currentTime;
    this.bus.gain.cancelScheduledValues(now);
    this.bus.gain.setValueAtTime(this.bus.gain.value, now);
    this.bus.gain.linearRampToValueAtTime(0, now + FADE);
    for (const s of this.sources) {
      try {
        s.stop(now + FADE + 0.005);
      } catch {
        // already stopped
      }
    }
  }
}

function envelope(param, t, peak, attack, dur) {
  const a = Math.min(attack, dur * 0.5);
  param.setValueAtTime(0.0001, t);
  param.linearRampToValueAtTime(peak, t + a);
  param.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, a + 0.005));
}

const clamp = (v) => (Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
