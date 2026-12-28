// Sounds for the v2 icons. All built live with Web Audio, nothing recorded.

let ctx, out, noiseBuf;

function ac() {
  if (!ctx) {
    ctx = new AudioContext();
    // A gentle compressor keeps stacked sounds from clipping.
    out = ctx.createDynamicsCompressor();
    out.threshold.value = -14;
    out.ratio.value = 4;
    out.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function bus(pan) {
  const p = ctx.createStereoPanner();
  p.pan.value = Number.isFinite(pan) ? Math.max(-1, Math.min(1, pan)) : 0;
  p.connect(out);
  return p;
}

function env(g, t, peak, attack, dur) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, attack + 0.005));
}

function tone(dest, t, freq, dur, { to, type = "sine", gain = 0.3, attack = 0.003 } = {}) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur * 0.85);
  env(g, t, gain, attack, dur);
  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(dest, t, dur, { filter = "bandpass", f = 1000, f2, q = 1, gain = 0.3, attack = 0.002 } = {}) {
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  const b = ctx.createBiquadFilter();
  b.type = filter;
  b.frequency.setValueAtTime(f, t);
  if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur);
  b.Q.value = q;
  const g = ctx.createGain();
  env(g, t, gain, attack, dur);
  s.connect(b).connect(g).connect(dest);
  s.start(t, Math.random() * 1.5);
  s.stop(t + dur + 0.05);
}

const now = () => ac().currentTime + 0.005;

const sounds = {
  // Paper tearing: many tiny noise grains, rising in pitch, plus a soft body.
  tear(pan = 0, delay = 0) {
    const t0 = now() + delay;
    const d = bus(pan);
    let t = t0;
    for (let i = 0; i < 26; i++) {
      noise(d, t, 0.006 + Math.random() * 0.01, { f: 1800 + i * 90 + Math.random() * 1800, q: 1.6, gain: 0.18 + Math.random() * 0.3 });
      t += 0.006 + Math.random() * 0.009;
    }
    noise(d, t0, t - t0 + 0.03, { f: 700, f2: 1400, q: 0.7, gain: 0.12, attack: 0.02 });
  },
  // Soft paper tap when the halves meet again.
  tap(pan = 0, delay = 0) {
    const t = now() + delay;
    const d = bus(pan);
    noise(d, t, 0.018, { filter: "highpass", f: 2200, gain: 0.22 });
    tone(d, t, 620, 0.05, { gain: 0.08 });
  },
  // Desk bell: bright partials with a long ring.
  chime(pan = 0, delay = 0) {
    const t = now() + delay;
    const d = bus(pan);
    const f = 1568; // G6
    for (const [r, g, dur] of [[1, 0.32, 1.8], [2.0, 0.05, 0.9], [2.76, 0.11, 1.1], [5.4, 0.04, 0.5]]) {
      tone(d, t, f * r, dur, { gain: g, attack: 0.001 });
    }
    noise(d, t, 0.015, { filter: "highpass", f: 5000, gain: 0.18 });
  },
  // Small metal latch.
  click(pan = 0, delay = 0) {
    const t = now() + delay;
    const d = bus(pan);
    noise(d, t, 0.012, { filter: "highpass", f: 3200, gain: 0.45 });
    tone(d, t, 2100, 0.025, { gain: 0.08 });
  },
  // Lid moving through air.
  swish(pan = 0, delay = 0) {
    const t = now() + delay;
    noise(bus(pan), t, 0.2, { f: 500, f2: 1300, q: 0.9, gain: 0.08, attack: 0.06 });
  },
  // Lid closing.
  thud(pan = 0, delay = 0) {
    const t = now() + delay;
    const d = bus(pan);
    tone(d, t, 140, 0.24, { to: 58, gain: 0.7 });
    noise(d, t, 0.06, { filter: "lowpass", f: 500, gain: 0.3 });
  },
};

// Mute switch: every sound checks it before touching the audio graph.
export const settings = { muted: false };
export const sfx = Object.fromEntries(
  Object.entries(sounds).map(([k, fn]) => [k, (...a) => (settings.muted ? undefined : fn(...a))]),
);
