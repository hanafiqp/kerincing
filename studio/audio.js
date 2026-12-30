// Studio audio: sounds made as they play, with clean re-triggering.
//
// Every play gets its own Voice (a gain bus). Playing the same icon again
// fades the old voice out in ~30 ms and stops its sources, so rapid clicks
// never stack up into a long tail. A compressor on the master keeps many
// icons at once from clipping.

import { unpack } from "./sample.js";
import { throat } from "./throat.js";

// Tones: the same motions, voiced differently. A tone shapes each sound as it is made
// (pitch, how fast it starts, how long it rings, an extra octave on top) and then the
// whole mix (low and high shelf in dB, a cutoff, how wide it is, and how much of the hall is heard).
// body: how much chest a note has, the low knock a close microphone hears under it.
const TONE = { pitch: 1, gain: 1, attack: 1, decay: 1, octave: 0, body: 0, low: 0, high: 0, cut: 20000, from: 30, wide: 0.4, room: 0.1 };
export const PACKS = {
  crisp: { ...TONE, label: "Crisp", gain: 0.9, decay: 0.95, octave: 0.05, body: 0.75, low: 2, high: 4, from: 68, wide: 0.5, room: 0.34 },
  soft: { ...TONE, label: "Soft", gain: 1.15, attack: 5, decay: 1.25, body: 0.6, from: 68, low: 2, high: -7, cut: 3800, wide: 0.6, room: 0.46 },
  muted: { ...TONE, label: "Muted", gain: 1.9, pitch: 0.72, from: 68, attack: 2, decay: 0.6, body: 0.5, low: 1, high: -9, cut: 1700, wide: 0.3, room: 0.08 },
  bright: { ...TONE, label: "Bright", gain: 0.76, decay: 1.35, octave: 0.45, body: 0.2, low: -8, high: 10, from: 200, wide: 0.6, room: 0.32 },
  felt: { ...TONE, label: "Felt", pitch: 0.82, from: 68, gain: 1.5, attack: 3, decay: 0.8, body: 0.6, low: 2, high: -5, cut: 2300, wide: 0.45, room: 0.26 },
  glass: { ...TONE, label: "Glass", pitch: 1.45, gain: 0.85, decay: 1.5, octave: 0.18, body: 0.12, low: -8, high: 3, from: 300, wide: 0.7, room: 0.5 },
  arcade: { ...TONE, label: "Arcade", gain: 0.55, type: "square", decay: 0.8, cut: 4200, wide: 0, room: 0 },
};
let pack = PACKS.crisp;
export function setPack(name) {
  pack = PACKS[name] ?? PACKS.crisp;
  live?.shape(pack);
}

// The mixing desk for one audio context: every voice goes through it.
//   voices -> low cut -> shelves -> high cut -> (dry + sides + hall) -> compressor -> ceiling -> out
// The hall comes after each voice's own left/right position, so a sound keeps its side.
function desk(c) {
  const input = c.createGain();
  const filter = (type, f) => {
    const b = c.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    return b;
  };
  const from = filter("highpass", 30), low = filter("lowshelf", 260), high = filter("highshelf", 4200), cut = filter("lowpass", 20000);
  const hall = c.createConvolver(), send = c.createGain(), clear = filter("highpass", 170);
  hall.buffer = bigHall(c);
  const comp = c.createDynamicsCompressor();
  // Evens out the set a little, so a camera click is not lost next to a drum. Gentle and not too
  // fast: squeezed harder, every hit loses its body and the tail pumps up behind it.
  comp.threshold.value = -26;
  comp.knee.value = 16;
  comp.ratio.value = 2.6;
  comp.attack.value = 0.006;
  comp.release.value = 0.2;
  const out = c.createGain();
  out.gain.value = 1;
  input.connect(from).connect(low).connect(high).connect(cut);
  cut.connect(comp);
  cut.connect(send).connect(clear).connect(hall).connect(comp); // no lows in the hall: they stay tight and in the middle
  // The sides: a late, thin copy of the sound that is added on the left and taken away on the right.
  // It wraps the sound around the listener, and on one speaker the two cancel, so nothing is lost there.
  const sides = c.createGain(), mono = c.createGain(), thin = filter("highpass", 240), pair = c.createChannelMerger(2);
  mono.channelCount = 1;
  mono.channelCountMode = "explicit";
  sides.gain.value = 0;
  cut.connect(mono).connect(thin);
  for (const [late, level] of [[0.0083, 0.62], [0.0191, -0.44], [0.0317, 0.3]]) {
    const wait = c.createDelay(0.05), plus = c.createGain(), minus = c.createGain();
    wait.delayTime.value = late;
    plus.gain.value = level;
    minus.gain.value = -level;
    thin.connect(wait);
    wait.connect(plus).connect(pair, 0, 0);
    wait.connect(minus).connect(pair, 0, 1);
  }
  pair.connect(sides).connect(comp);
  // The compressor lets the first instant of a hard hit through; this rounds it off below full scale.
  const ceiling = c.createWaveShaper();
  ceiling.curve = Float32Array.from({ length: 1025 }, (_, i) => {
    const x = i / 512 - 1, a = Math.abs(x);
    return Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.35 * Math.tanh((a - 0.6) / 0.35));
  });
  ceiling.oversample = "4x"; // rounding off makes overtones; without this they fold back as grit
  comp.connect(out).connect(ceiling).connect(c.destination);
  const scope = c.createAnalyser(); // what is sounding right now, for drawing it
  scope.fftSize = 2048;
  ceiling.connect(scope);

  // Half white, half pink: plain white noise is what a badly tuned radio sounds like.
  const noise = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0, a = 0, b = 0, e = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1;
    a = 0.99765 * a + w * 0.099; b = 0.963 * b + w * 0.2965; e = 0.57 * e + w * 1.0527;
    d[i] = 0.42 * w + 0.16 * (a + b + e + w * 0.1848);
  }
  // Waves with the overtones of real things: they get weaker faster than in a raw sawtooth or
  // square, which buzz like a torn speaker. `round` is a sine with a little body.
  const wave = (level) => { const n = 40, im = new Float32Array(n); for (let k = 1; k < n; k++) im[k] = level(k); return c.createPeriodicWave(new Float32Array(n), im); };
  const waves = {
    sawtooth: wave((k) => k ** -1.45),
    square: wave((k) => (k % 2 ? k ** -1.6 : 0.04 / k)),
    sine: wave((k) => [0, 1, 0.055, 0.022, 0.008][k] ?? 0),
    reed: wave((k) => k ** -1.05), // the raw source for voiced(), shaped by its resonances
  };

  return {
    c, input, noise, waves, scope,
    shape(p) {
      from.frequency.value = p.from;
      low.gain.value = p.low;
      high.gain.value = p.high;
      cut.frequency.value = Math.min(p.cut, c.sampleRate / 2);
      send.gain.value = p.room;
      sides.gain.value = p.wide ?? 0;
    },
  };
}

// A big quiet hall, like a cinema: the walls answer from both sides, one after the other, and then a
// dark tail sinks away under it. It says how big the place is, it does not echo. Four channels, so
// what comes from the left is answered first on the left and later on the right:
// left to left, left to right, right to left, right to right.
function bigHall(c) {
  const rate = c.sampleRate, n = Math.round(rate * 1.25), buf = c.createBuffer(4, n, rate);
  const near = [[11.3, 0.5], [19.7, -0.36], [31.1, 0.3], [47.9, -0.2], [66.7, 0.14]], far = [[16.9, 0.46], [27.1, 0.34], [41.3, -0.27], [58.7, 0.18], [79.3, -0.12]];
  for (let ch = 0; ch < 4; ch++) {
    const d = buf.getChannelData(ch), start = 0.024;
    let low = 0, low2 = 0;
    for (let i = Math.round(rate * start); i < n; i++) {
      const sec = i / rate - start, open = 0.5 * Math.exp(-sec * 4) + 0.05; // the air eats the highs first
      low += (Math.random() * 2 - 1 - low) * open;
      low2 += (low - low2) * (open + 0.25);
      d[i] = low2 * Math.exp(-sec * 6.2) * Math.min(1, sec / 0.045) * (1 - i / n) * 0.5;
    }
    for (const [ms, g] of ch === 0 || ch === 3 ? near : far) {
      const at = Math.round((ms * (ch > 1 ? 1.07 : 1) / 1000) * rate); // the two halves of a room are never quite alike
      for (let k = 0; k < 30; k++) d[at + k] += g * 0.3 * Math.exp(-k / 6); // each answer is a little dull
    }
  }
  return buf;
}

let live;
function liveDesk() {
  if (!live) {
    live = desk(new AudioContext());
    live.shape(pack);
  }
  if (live.c.state === "suspended") live.c.resume();
  return live;
}

// Browsers keep audio off until the visitor clicks, taps or presses a key. Until then a
// sound would wait and go off late, so ask audioReady() before playing one on hover.
export const audioReady = () => live?.c.state === "running";
// Call from a click or key press. Resolves to true once sound can be heard.
export async function unlockAudio() {
  const { c } = liveDesk();
  if (c.state !== "running") await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 400))]);
  return c.state === "running";
}
// The AnalyserNode behind the speakers, or null before the first sound.
export const scope = () => live?.scope ?? null;

// Play into memory instead of the speakers: play(voice) makes the sounds, and the result is
// an AudioBuffer (for drawing a waveform, or checking a sound without hearing it).
// tone: a name from PACKS, or an object shaped like one.
export function render(play, { tone, pan = 0, seconds = 2, rate = 44100 } = {}) {
  const c = new OfflineAudioContext(2, Math.ceil(seconds * rate), rate);
  const d = desk(c), p = tone?.label ? tone : PACKS[tone] ?? pack;
  d.shape(p);
  play(new Voice(pan, d, p));
  return c.startRendering();
}

const FADE = 0.03;
const MATERIALS = {
  metal: [[1, 1, 1], [2.76, 0.42, 0.62], [5.4, 0.2, 0.34], [8.93, 0.08, 0.18]],
  bell: [[0.5, 0.22, 1.1], [1, 1, 1], [1.19, 0.3, 0.8], [2, 0.34, 0.6], [2.74, 0.16, 0.42], [4.07, 0.07, 0.25]],
  wood: [[1, 1, 1], [2.57, 0.4, 0.5], [4.95, 0.18, 0.28]],
  skin: [[1, 1, 1], [1.59, 0.45, 0.6], [2.14, 0.28, 0.45], [2.92, 0.14, 0.3]],
  string: [[1, 1, 1], [2.003, 0.5, 0.7], [3.01, 0.28, 0.5], [4.02, 0.14, 0.36], [5.04, 0.07, 0.24]],
};

// Play an AudioBuffer made by render(). Returns a function that stops it.
export function playBuffer(buffer) {
  const { c, scope } = liveDesk(), src = c.createBufferSource(), g = c.createGain();
  src.buffer = buffer;
  src.connect(g).connect(c.destination);
  g.connect(scope);
  src.start();
  return () => {
    g.gain.setTargetAtTime(0, c.currentTime, FADE / 3);
    src.stop(c.currentTime + FADE * 2);
  };
}

export class Voice {
  constructor(pan = 0, to = liveDesk(), tone = pack, volume = 1) {
    const c = to.c;
    this.c = c;
    this.desk = to;
    this.pack = tone;
    // No two plays are quite the same, like a real object. One shift for the whole
    // play, so the notes inside it stay in tune with each other.
    this.drift = (Math.random() * 2 - 1) * 9;
    this.t0 = c.currentTime + 0.012; // building the sound takes a few ms; started late, its first hit would be cut
    this.sources = [];
    this._knocked = -1; // from when the next low knock may sound (see tone)
    this.bus = c.createGain();
    this.bus.gain.value = volume;
    this.panner = c.createStereoPanner();
    this.panner.pan.value = clamp(pan);
    this.bus.connect(this.panner).connect(to.input);
    this.end = this.t0;
  }

  // Something struck: a tick of noise, then its partials [ratio, loudness, length], each dying
  // away on its own. The partials are what tell metal from wood from skin.
  strike(sec, freq, dur, material, { gain = 0.3, tick = 0.3 } = {}) {
    if (tick) this.noise(sec, 0.008, { filter: "highpass", f: Math.min(freq * 3, 6000), gain: gain * tick, attack: 0.0005 });
    for (const [ratio, loud, long] of MATERIALS[material]) this.tone(sec, freq * ratio, dur * long, { gain: gain * loud, attack: 0.001 });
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

  // Where one sound sits (pan, -1 left .. 1 right) and where it has moved to when it ends (panTo).
  _side(node, t, dur, pan, panTo) {
    if (pan == null && panTo == null) return node.connect(this.bus);
    const p = this.c.createStereoPanner();
    p.pan.setValueAtTime(clamp(pan ?? 0), t);
    if (panTo != null && panTo !== pan) p.pan.linearRampToValueAtTime(clamp(panTo), t + dur);
    node.connect(p).connect(this.bus);
  }

  tone(sec, freq, dur, { to, type = "sine", gain = 0.4, attack = 0.004, detune = 0, pan, panTo } = {}) {
    const c = this.c, t = this.at(sec), pack = this.pack;
    if (pack.octave && freq < 5000 && !this._upper) {
      this._upper = true; // the octave does not get an octave of its own
      this.tone(sec, freq * 2, dur * 0.6, { to: to && to * 2, gain: gain * pack.octave, attack, detune: detune + 4, pan, panTo });
      this._upper = false;
    }
    // The body: a short low knock in tune with the note. At most one at a time, or a run of notes turns to mud.
    if (pack.body && freq > 300 && gain >= 0.07 && dur >= 0.04 && !this._upper && sec >= this._knocked) {
      this._knocked = sec + 0.07;
      let f = freq;
      while (f > 290) f /= 2;
      this._upper = true; // plain: no octave, no knock of its own
      this.tone(sec, f * 1.12, 0.11, { to: f, gain: Math.min(0.24, gain) * pack.body, attack: 0.003, pan: pan && pan * 0.4 });
      this._upper = false;
    }
    const o = c.createOscillator();
    const g = c.createGain();
    freq *= pack.pitch;
    if (to) to *= pack.pitch;
    gain *= pack.gain;
    attack *= pack.attack;
    dur *= pack.decay;
    if (pack.type) o.type = pack.type;
    else if (this.desk.waves[type]) o.setPeriodicWave(this.desk.waves[type]);
    else o.type = type;
    o.detune.value = detune + this.drift;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + Math.max(dur * 0.8, 0.01));
    envelope(g.gain, t, gain, attack, dur);
    o.connect(g);
    this._side(g, t, dur, pan, panTo);
    o.start(t);
    o.stop(t + dur + 0.02);
    this._track(o, t + dur + 0.02);
  }

  noise(sec, dur, { filter = "bandpass", f = 1000, f2, q = 1, gain = 0.3, attack = 0.002, pan, panTo } = {}) {
    const c = this.c, t = this.at(sec), pack = this.pack;
    const src = c.createBufferSource();
    src.buffer = this.desk.noise;
    src.loop = true; // it starts anywhere in 3 s of noise, so a long hiss would run out and stop dead
    f *= pack.pitch;
    if (f2) f2 *= pack.pitch;
    gain *= pack.gain;
    attack = Math.max(attack, Math.min(0.0022, dur * 0.18)) * pack.attack; // a hard edge on noise is a crackle
    dur *= Math.sqrt(pack.decay); // gently: a hiss that is cut short stops sounding like the thing
    const flt = c.createBiquadFilter();
    flt.type = filter;
    flt.frequency.setValueAtTime(f, t);
    if (f2) flt.frequency.exponentialRampToValueAtTime(f2, t + dur);
    flt.Q.value = q;
    const g = c.createGain();
    envelope(g.gain, t, gain, attack, dur);
    src.connect(flt).connect(g);
    this._side(g, t, dur, pan, panTo);
    src.start(t, Math.random() * 2);
    src.stop(t + dur + 0.02);
    this._track(src, t + dur + 0.02);
  }

  // One unbroken voice: an engine, a call, a bowed string. A buzzing source goes through a few
  // resonances (a mouth, a horn, a bonnet), and pitch and resonances glide while it sounds.
  //   f          pitch in Hz: a number, or points spread evenly over the time
  //   formants   [[Hz or points, q, level], ...]
  //   env        loudness points, evenly spread
  //   vib, am    [times per second, depth 0..1] wobble of pitch, of loudness
  //   rough      0..1 growl. breath: 0..1 air through the same resonances. sub: level of an octave below
  // With `mouth` it is a living voice instead, with its own settings: see throat.js.
  // With `sample` it is a recording (sample.js); of the rest only gain and place count then.
  voiced(sec, dur, spec = {}) {
    if (spec.sample) this._recorded(sec, spec);
    else if (spec.mouth) this._throat(sec, dur, spec);
    else this._reed(sec, dur, spec);
  }

  _recorded(sec, { sample, gain = 0.3, pan, panTo }) {
    const { c, pack } = this, t = this.at(sec), src = c.createBufferSource(), g = c.createGain();
    let x = unpack(sample);
    // The arcade tone: few steps in time and in loudness, like an old game.
    if (pack.type === "square") x = x.map((_, k) => Math.round(x[k - (k % 5)] * 9) / 9);
    const tape = c.createBuffer(1, x.length, sample.rate);
    tape.copyToChannel(x, 0); // filled before it is handed over: not every engine looks at it again
    src.buffer = tape;
    // Pitch, throat and pace all move together in a recording, so it gets half of a tone's shift.
    const speed = Math.sqrt(pack.pitch) * 2 ** (this.drift / 1200), dur = x.length / sample.rate / speed;
    src.playbackRate.value = speed;
    g.gain.value = gain * pack.gain;
    src.connect(g);
    this._side(g, t, dur, pan, panTo);
    src.start(t);
    this._track(src, t + dur);
  }

  _throat(sec, dur, { gain = 0.3, pan, panTo, ...spec }) {
    const { c, pack } = this, t = this.at(sec), src = c.createBufferSource(), g = c.createGain();
    const shift = (v, k) => (Array.isArray(v) ? v.map((x) => x * k) : v * k), pitch = pack.pitch * 2 ** (this.drift / 1200);
    const samples = throat(c.sampleRate, dur, { ...spec, f: shift(spec.f ?? 200, pitch), mouth: spec.mouth.map((v) => shift(v, pitch ** 0.5)), square: pack.type === "square" });
    const tape = c.createBuffer(1, samples.length, c.sampleRate);
    tape.copyToChannel(samples, 0);
    src.buffer = tape;
    g.gain.value = gain * pack.gain;
    src.connect(g);
    this._side(g, t, dur, pan, panTo);
    src.start(t);
    this._track(src, t + dur);
  }

  _reed(sec, dur, { f = 200, formants = [[600, 2, 1]], env = [0, 1, 0.9, 0], vib, am, rough = 0, breath = 0, sub = 0, detune = 6, gain = 0.3, wave = "reed", pan, panTo } = {}) {
    const c = this.c, t = this.at(sec), pack = this.pack, stop = t + dur + 0.03;
    const list = (v) => (Array.isArray(v) ? v : [v, v]);
    const glide = (param, points, k = 1) => {
      const p = list(points);
      param.setValueAtTime(p[0] * k, t);
      for (let i = 1; i < p.length; i++) param.linearRampToValueAtTime(p[i] * k, t + (dur * i) / (p.length - 1));
    };
    const run = (src, at) => { at == null ? src.start(t) : src.start(t, at); src.stop(stop); this._track(src, stop); return src; };
    const amp = (v) => { const g = c.createGain(); g.gain.value = v; return g; };
    const src = amp(1), out = amp(0), wobble = amp(1);
    const osc = (k, level, cents) => {
      const o = c.createOscillator();
      if (pack.type) o.type = pack.type; else o.setPeriodicWave(this.desk.waves[wave] ?? this.desk.waves.reed);
      o.detune.value = cents + this.drift;
      glide(o.frequency, f, k * pack.pitch);
      o.connect(amp(level)).connect(src);
      return run(o);
    };
    const main = [osc(1, 0.55, -detune), osc(1, 0.45, detune)];
    if (sub) osc(0.5, sub, 0);
    if (vib) { const l = c.createOscillator(); l.frequency.value = vib[0]; const d = amp(vib[1] * 1731); l.connect(d); for (const o of main) d.connect(o.detune); run(l); }
    if (am) { const l = c.createOscillator(); l.frequency.value = am[0]; wobble.gain.value = 1 - am[1] / 2; l.connect(amp(am[1] / 2)).connect(wobble.gain); run(l); }
    if (rough) { const n = c.createBufferSource(), lp = c.createBiquadFilter(); n.buffer = this.desk.noise; n.loop = true; lp.type = "lowpass"; lp.frequency.value = 70; n.connect(lp).connect(amp(rough * 9)).connect(wobble.gain); run(n, Math.random() * 2); }
    if (breath) { const n = c.createBufferSource(); n.buffer = this.desk.noise; n.loop = true; n.connect(amp(breath * 0.5)).connect(src); run(n, Math.random() * 2); }
    for (const [hz, q, level] of formants) {
      const b = c.createBiquadFilter();
      b.type = "bandpass";
      b.Q.value = q;
      glide(b.frequency, hz, pack.pitch ** 0.5);
      src.connect(b).connect(amp(level * Math.sqrt(q))).connect(wobble);
    }
    wobble.connect(out);
    const e = list(env), top = gain * pack.gain;
    out.gain.setValueAtTime(e[0] * top, t);
    for (let i = 1; i < e.length; i++) out.gain.linearRampToValueAtTime(e[i] * top, t + (dur * i) / (e.length - 1));
    out.gain.linearRampToValueAtTime(0, stop - 0.005);
    this._side(out, t, dur, pan, panTo);
  }

  setPan(v) {
    this.panner.pan.setTargetAtTime(clamp(v), this.c.currentTime, 0.02);
  }

  // Turn the whole play down between these two moments (seconds from its start).
  fade(from, to) {
    const g = this.bus.gain;
    g.setValueAtTime(g.value, this.at(from));
    g.setTargetAtTime(0, this.at(from), (to - from) / 4);
    for (const s of this.sources) s.stop(this.at(to) + 0.05);
    this.end = Math.min(this.end, this.at(to) + 0.05);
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
