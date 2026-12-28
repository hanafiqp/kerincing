// Kerincing sounds. Nothing is recorded: each sound is built from
// oscillators and noise with the Web Audio API the moment it plays,
// so it adds almost nothing to the app and works offline.
//
// A "pack" changes the timbre of every sound (same icons, different
// feel). Every sound goes through a stereo panner that the motion moves.
//
// Keep recipe names in sync with Sounds in internal/icon/icon.go.

export const packs = {
  felt: { label: "Felt — soft and warm", wave: "sine", cutoff: 1800, decay: 0.85, echo: 0, gain: 0.9 },
  chime: { label: "Chime — clear and bright", wave: "triangle", cutoff: 9000, decay: 1.35, echo: 0.22, gain: 0.8 },
  arcade: { label: "Arcade — square and playful", wave: "square", cutoff: 3800, decay: 0.6, echo: 0, gain: 0.35 },
};

let ctx;
let noiseBuf;

function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

// Envelope: quick attack, exponential decay to silence.
function env(param, t, peak, attack, dur) {
  param.setValueAtTime(0.0001, t);
  param.linearRampToValueAtTime(peak, t + attack);
  param.exponentialRampToValueAtTime(0.0001, t + dur);
}

function makeVoice(out, pack) {
  const ac = ctx;
  return {
    // A pitched tone. type "pack" uses the pack's waveform.
    tone(t, freq, dur, { to, type = "pack", gain = 0.5, attack = 0.005, vibrato } = {}) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type === "pack" ? pack.wave : type;
      o.frequency.setValueAtTime(freq, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur * 0.8);
      if (vibrato) {
        const lfo = ac.createOscillator();
        const depth = ac.createGain();
        lfo.frequency.value = vibrato.rate;
        depth.gain.value = vibrato.depth;
        lfo.connect(depth).connect(o.frequency);
        lfo.start(t);
        lfo.stop(t + dur);
      }
      env(g.gain, t, gain, attack, dur);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + dur + 0.05);
    },
    // Filtered noise. f -> f2 sweeps the filter.
    noise(t, dur, { filter = "bandpass", f = 1000, f2, q = 1, gain = 0.4, attack = 0.003 } = {}) {
      const src = ac.createBufferSource();
      src.buffer = noiseBuf;
      const flt = ac.createBiquadFilter();
      flt.type = filter;
      flt.frequency.setValueAtTime(f, t);
      if (f2) flt.frequency.exponentialRampToValueAtTime(f2, t + dur);
      flt.Q.value = q;
      const g = ac.createGain();
      env(g.gain, t, gain, attack, dur);
      src.connect(flt).connect(g).connect(out);
      src.start(t, Math.random() * 0.5);
      src.stop(t + dur + 0.05);
    },
  };
}

const recipes = {
  thud: (v, t, p) => {
    v.tone(t, 120, 0.25 * p.decay, { to: 55, type: "sine", gain: 0.9 });
    v.noise(t, 0.08, { filter: "lowpass", f: 500, gain: 0.45 });
  },
  whoosh: (v, t) => {
    v.noise(t, 0.6, { f: 300, f2: 2600, q: 1.4, gain: 0.7, attack: 0.22 });
  },
  chime: (v, t, p) => {
    const f = 1318.5; // E6
    [[1, 0.45], [2.76, 0.16], [5.4, 0.07]].forEach(([r, g]) =>
      v.tone(t, f * r, 1.5 * p.decay, { type: "sine", gain: g, attack: 0.002 }),
    );
    v.noise(t, 0.02, { filter: "highpass", f: 4000, gain: 0.2 });
  },
  beep: (v, t) => {
    v.tone(t, 1760, 0.09, { gain: 0.3 });
    v.tone(t + 0.11, 2349, 0.14, { gain: 0.3 });
  },
  flip: (v, t) => {
    [0, 0.05, 0.11].forEach((d, i) => v.noise(t + d, 0.05, { f: 2200 + i * 500, q: 0.8, gain: 0.35 }));
  },
  drop: (v, t, p) => {
    v.tone(t, 1100, 0.18, { to: 380, gain: 0.35 });
    v.tone(t + 0.17, 140, 0.18 * p.decay, { to: 70, type: "sine", gain: 0.7 });
  },
  whirr: (v, t) => {
    let d = 0;
    for (let i = 0; i < 12; i++) {
      v.noise(t + d, 0.018, { f: 3600, q: 5, gain: 0.45 });
      d += 0.025 + i * i * 0.0012; // ticks slow down like a spinning globe
    }
  },
  shutter: (v, t) => {
    v.noise(t, 0.025, { filter: "highpass", f: 2500, gain: 0.55 });
    v.tone(t, 2200, 0.03, { type: "sine", gain: 0.15 });
    v.noise(t + 0.08, 0.03, { filter: "highpass", f: 1800, gain: 0.45 });
  },
  boing: (v, t, p) => {
    v.tone(t, 160, 0.5 * p.decay, { to: 280, gain: 0.45, vibrato: { rate: 9, depth: 35 } });
  },
  stamp: (v, t) => {
    v.noise(t, 0.03, { filter: "highpass", f: 1500, gain: 0.4 });
    v.tone(t, 170, 0.12, { to: 80, type: "sine", gain: 0.8 });
  },
};

/**
 * Play a sound. pan is -1 (left) .. 1 (right).
 * Returns { setPan(p) } so the motion can move the sound.
 */
export function play(name, { pan = 0, pack = "felt" } = {}) {
  const recipe = recipes[name];
  if (!recipe) return { setPan() {} };
  const ac = audio();
  const p = packs[pack] ?? packs.felt;
  const t = ac.currentTime + 0.01;

  const panner = ac.createStereoPanner();
  panner.pan.value = clamp(pan);
  const master = ac.createGain();
  master.gain.value = p.gain;
  const tone = ac.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = p.cutoff;
  tone.connect(master).connect(panner).connect(ac.destination);

  if (p.echo > 0) {
    const delay = ac.createDelay();
    delay.delayTime.value = 0.13;
    const fb = ac.createGain();
    fb.gain.value = p.echo;
    master.connect(delay).connect(fb).connect(delay);
    fb.connect(panner);
    // Break the feedback loop once the echo has faded.
    setTimeout(() => {
      fb.disconnect();
      delay.disconnect();
    }, 4000);
  }

  recipe(makeVoice(tone, p), t, p);
  return {
    setPan(v) {
      panner.pan.setTargetAtTime(clamp(v), ac.currentTime, 0.02);
    },
  };
}

const clamp = (v) => (Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
