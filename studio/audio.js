// Studio audio: synthesized sounds with clean re-triggering.
//
// Every play gets its own Voice (a gain bus). Playing the same icon again
// fades the old voice out in ~30 ms and stops its sources, so rapid clicks
// never stack up into a long tail. A compressor on the master keeps many
// icons at once from clipping.

// Tones: the same motions, voiced differently. A tone shapes each sound as it is made
// (pitch, how fast it starts, how long it rings, an extra octave on top) and then the
// whole mix (low and high shelf in dB, a cutoff, and how much of the small room is heard).
const TONE = { pitch: 1, gain: 1, attack: 1, decay: 1, octave: 0, low: 0, high: 0, cut: 20000, from: 30, room: 0.1 };
export const PACKS = {
  crisp: { ...TONE, label: "Crisp", gain: 1, decay: 0.85, octave: 0.08, low: -2, high: 3, from: 80, room: 0.08 },
  soft: { ...TONE, label: "Soft", gain: 1.15, attack: 5, decay: 1.25, low: 2, high: -7, cut: 3200, room: 0.28 },
  muted: { ...TONE, label: "Muted", gain: 1.9, pitch: 0.72, attack: 2, decay: 0.6, low: 1, high: -9, cut: 1700, room: 0.03 },
  bright: { ...TONE, label: "Bright", gain: 0.76, decay: 1.35, octave: 0.45, low: -8, high: 10, from: 260, room: 0.2 },
  felt: { ...TONE, label: "Felt", pitch: 0.82, gain: 1.5, attack: 3, decay: 0.8, low: 2, high: -5, cut: 2300, room: 0.12 },
  glass: { ...TONE, label: "Glass", pitch: 1.45, gain: 0.85, decay: 1.5, octave: 0.18, low: -8, high: 3, from: 420, room: 0.34 },
  arcade: { ...TONE, label: "Arcade", gain: 0.55, type: "square", decay: 0.8, cut: 4200, room: 0 },
};
let pack = PACKS.crisp;
export function setPack(name) {
  pack = PACKS[name] ?? PACKS.crisp;
  live?.shape(pack);
}

// The mixing desk for one audio context: every voice goes through it.
//   voices -> low cut -> shelves -> high cut -> (dry + room) -> compressor -> ceiling -> out
// The room comes after each voice's own left/right position, so a sound keeps its side.
function desk(c) {
  const input = c.createGain();
  const filter = (type, f) => {
    const b = c.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    return b;
  };
  const from = filter("highpass", 30), low = filter("lowshelf", 260), high = filter("highshelf", 3200), cut = filter("lowpass", 20000);
  const room = c.createConvolver(), send = c.createGain();
  room.buffer = smallRoom(c);
  const comp = c.createDynamicsCompressor();
  // A low threshold evens out the set: a camera click is not lost next to a drum.
  comp.threshold.value = -30;
  comp.knee.value = 12;
  comp.ratio.value = 4;
  comp.attack.value = 0.002;
  comp.release.value = 0.12;
  const out = c.createGain();
  out.gain.value = 1.1;
  input.connect(from).connect(low).connect(high).connect(cut);
  cut.connect(comp);
  cut.connect(send).connect(room).connect(comp);
  // The compressor lets the first instant of a hard hit through; this rounds it off below full scale.
  const ceiling = c.createWaveShaper();
  ceiling.curve = Float32Array.from({ length: 1025 }, (_, i) => {
    const x = i / 512 - 1, a = Math.abs(x);
    return Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.35 * Math.tanh((a - 0.6) / 0.35));
  });
  comp.connect(out).connect(ceiling).connect(c.destination);
  const scope = c.createAnalyser(); // what is sounding right now, for drawing it
  scope.fftSize = 2048;
  ceiling.connect(scope);

  const noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  return {
    c, input, noise, scope,
    shape(p) {
      from.frequency.value = p.from;
      low.gain.value = p.low;
      high.gain.value = p.high;
      cut.frequency.value = Math.min(p.cut, c.sampleRate / 2);
      send.gain.value = p.room;
    },
  };
}

// A short stereo echo, generated: noise that dies away in a third of a second, darker as it goes.
function smallRoom(c) {
  const n = Math.round(c.sampleRate * 0.34);
  const buf = c.createBuffer(2, n, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n;
      last += (Math.random() * 2 - 1 - last) * (0.85 - 0.6 * k);
      d[i] = last * (1 - k) ** 3;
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
    this.t0 = c.currentTime + 0.005;
    this.sources = [];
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
    const o = c.createOscillator();
    const g = c.createGain();
    freq *= pack.pitch;
    if (to) to *= pack.pitch;
    gain *= pack.gain;
    attack *= pack.attack;
    dur *= pack.decay;
    o.type = pack.type ?? type;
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
    f *= pack.pitch;
    if (f2) f2 *= pack.pitch;
    gain *= pack.gain;
    attack *= pack.attack;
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
