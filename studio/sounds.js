// Object sounds: what a thing itself sounds like, so a headphone does not
// sound like a bell and a car goes "brum brum". A motion step names one with
// `sfx: "engine"`; it then replaces the verb's own sound for that step.
//
// Each preset is (s, t, dur): s has tone() and noise() (see audio.js),
// t is the start in seconds, dur is how long the step's motion lasts.

const rnd = (a, b) => a + Math.random() * (b - a);
const notes = (s, t, freqs, step, { type = "triangle", gain = 0.22, dur = 0.22 } = {}) =>
  freqs.forEach((f, i) => s.tone(t + i * step, f, dur, { type, gain, attack: 0.006 }));

export const presets = {
  // ---- vehicles ----
  engine(s, t, dur) {
    // Two revs: a pulsing low sawtooth rising then falling, over a rumble.
    const revs = dur > 0.7 ? 2 : 1, len = Math.min(0.5, dur / revs);
    for (let r = 0; r < revs; r++) {
      const t0 = t + r * (len + 0.06);
      for (let i = 0, n = Math.round(len / 0.032); i < n; i++) {
        const k = i / n, f = 62 + 46 * Math.sin(Math.PI * k);
        s.tone(t0 + i * 0.032, f, 0.03, { type: "sawtooth", gain: 0.16, attack: 0.002 });
      }
      s.noise(t0, len, { filter: "lowpass", f: 240, f2: 420, gain: 0.22, attack: 0.03 });
    }
  },
  horn(s, t) {
    [0, 0.3].forEach((d) => { s.tone(t + d, 392, 0.22, { type: "square", gain: 0.09 }); s.tone(t + d, 494, 0.22, { type: "square", gain: 0.07 }); });
  },
  "bike-bell"(s, t) {
    [0, 0.16].forEach((d) => { s.tone(t + d, 2100, 0.35, { gain: 0.16 }); s.tone(t + d, 2950, 0.25, { gain: 0.06 }); });
  },
  train(s, t, dur) {
    for (let i = 0; i < 4; i++) s.noise(t + i * 0.16, 0.1, { f: 900, q: 0.6, gain: 0.16, attack: 0.01 });
    s.tone(t + Math.min(0.7, dur), 698, 0.45, { gain: 0.14 }); s.tone(t + Math.min(0.7, dur), 880, 0.45, { gain: 0.1 });
  },
  siren(s, t) {
    for (let i = 0; i < 4; i++) s.tone(t + i * 0.22, i % 2 ? 960 : 720, 0.22, { type: "triangle", gain: 0.16, attack: 0.02 });
  },
  "ship-horn"(s, t) {
    s.tone(t, 98, 0.9, { type: "sawtooth", gain: 0.12, attack: 0.08 }); s.tone(t, 147, 0.9, { type: "sawtooth", gain: 0.07, attack: 0.08 });
  },
  rotor(s, t, dur) {
    for (let i = 0, n = Math.round(Math.max(0.7, dur) / 0.07); i < n; i++) s.noise(t + i * 0.07, 0.045, { filter: "lowpass", f: 600, gain: 0.3, attack: 0.005 });
  },
  "tram-bell"(s, t) { [0, 0.2].forEach((d) => { s.tone(t + d, 1250, 0.5, { gain: 0.15 }); s.tone(t + d, 3450, 0.2, { gain: 0.04 }); }); },
  skate(s, t, dur) {
    s.noise(t, Math.max(0.5, dur * 0.7), { filter: "lowpass", f: 350, gain: 0.18, attack: 0.03 });
    s.noise(t + Math.max(0.5, dur * 0.7), 0.04, { filter: "bandpass", f: 900, gain: 0.35 });
  },
  jet(s, t, dur) {
    s.noise(t, Math.max(0.6, dur), { filter: "lowpass", f: 300, f2: 2400, q: 0.7, gain: 0.2, attack: 0.15 });
  },

  // ---- devices & media ----
  beep(s, t) {
    [0, 0.12].forEach((d) => s.tone(t + d, 1250, 0.07, { type: "square", gain: 0.06 }));
  },
  boot(s, t) { notes(s, t, [523, 659, 784, 1047], 0.07, { type: "sine", gain: 0.18, dur: 0.3 }); },
  music(s, t) { notes(s, t, [523, 659, 784, 659, 1047], 0.11); },
  strum(s, t) {
    [196, 247, 294, 392, 494].forEach((f, i) => s.tone(t + i * 0.018, f, 0.7, { type: "triangle", gain: 0.12, attack: 0.002 }));
  },
  typing(s, t, dur) {
    for (let i = 0, n = Math.max(4, Math.round(dur / 0.09)); i < n; i++) s.noise(t + i * rnd(0.06, 0.11), 0.015, { filter: "highpass", f: 2500, gain: 0.25 });
  },
  shutter(s, t) {
    s.noise(t, 0.02, { filter: "highpass", f: 1800, gain: 0.35 }); s.noise(t + 0.09, 0.03, { filter: "bandpass", f: 1200, gain: 0.3 });
  },
  "phone-ring"(s, t) {
    for (let i = 0; i < 10; i++) s.tone(t + i * 0.04, i % 2 ? 1300 : 1000, 0.04, { gain: 0.12 });
  },
  jingle(s, t) {
    // Many small bells shaken together: a crowd of short, high rings that thins out.
    // Each hit is one bell; the pitches do not line up, which is what makes it a jingle.
    const bells = [2710, 3080, 3390, 3720, 4180, 4650];
    for (const [t0, n, loud] of [[0, 9, 1], [0.21, 8, 0.8], [0.43, 6, 0.5]]) {
      for (let i = 0; i < n; i++) {
        const f = bells[Math.floor(rnd(0, bells.length))] * rnd(0.985, 1.015), at = t + t0 + (i / n) ** 1.4 * 0.17, g = loud * rnd(0.5, 1) * (1 - i / (n * 1.6));
        s.tone(at, f, rnd(0.16, 0.34), { gain: 0.15 * g, attack: 0.001 });
        s.tone(at, f * 1.53, 0.1, { gain: 0.06 * g, attack: 0.001 });
      }
      s.noise(t + t0, 0.12, { filter: "highpass", f: 6500, gain: 0.05 * loud, attack: 0.004 });
    }
  },
  coin(s, t) {
    s.tone(t, 1900, 0.12, { gain: 0.16 }); s.tone(t + 0.08, 2850, 0.45, { gain: 0.16 });
  },
  sparkle(s, t) { for (let i = 0; i < 5; i++) s.tone(t + i * 0.06, rnd(2400, 4200), 0.18, { gain: 0.06 }); },
  success(s, t) { notes(s, t, [784, 1175], 0.1, { type: "sine", gain: 0.2, dur: 0.3 }); },

  // ---- nature ----
  thunder(s, t, dur) {
    s.noise(t, 0.08, { filter: "highpass", f: 1500, gain: 0.25 });
    s.noise(t + 0.05, Math.max(1, dur), { filter: "lowpass", f: 180, f2: 70, gain: 0.5, attack: 0.05 });
  },
  rain(s, t, dur) { for (let i = 0; i < 24; i++) s.noise(t + rnd(0, Math.max(0.6, dur)), 0.01, { filter: "highpass", f: rnd(2500, 5000), gain: rnd(0.08, 0.2) }); },
  wind(s, t, dur) { s.noise(t, Math.max(0.7, dur), { filter: "bandpass", f: 400, f2: 1100, q: 2, gain: 0.14, attack: 0.25 }); },
  rustle(s, t) { for (let i = 0; i < 7; i++) s.noise(t + i * rnd(0.03, 0.06), 0.05, { f: rnd(1800, 3600), q: 0.8, gain: 0.12 }); },
  fire(s, t, dur) {
    s.noise(t, Math.max(0.6, dur), { filter: "lowpass", f: 500, gain: 0.12, attack: 0.1 });
    for (let i = 0; i < 10; i++) s.noise(t + rnd(0, Math.max(0.6, dur)), 0.008, { filter: "highpass", f: 3000, gain: rnd(0.15, 0.35) });
  },
  water(s, t) {
    s.noise(t, 0.25, { f: 1400, f2: 500, q: 1.2, gain: 0.2 });
    for (let i = 0; i < 4; i++) s.tone(t + 0.1 + i * 0.07, rnd(500, 900), 0.06, { to: rnd(1200, 1800), gain: 0.08 });
  },
  bubble(s, t) { for (let i = 0; i < 4; i++) s.tone(t + i * 0.09, 400 + i * 150, 0.07, { to: 900 + i * 200, gain: 0.12 }); },
  steam(s, t, dur) { s.noise(t, Math.max(0.5, dur * 0.8), { filter: "highpass", f: 2500, f2: 5000, gain: 0.14, attack: 0.04 }); },
  ice(s, t, dur) { for (let i = 0, n = Math.max(6, Math.round(dur / 0.07)); i < n; i++) s.tone(t + i * rnd(0.05, 0.09), rnd(2500, 4200), 0.03, { gain: rnd(0.05, 0.1) }); },
  cheer(s, t, dur) {
    s.noise(t, Math.max(0.9, dur), { filter: "bandpass", f: 1100, q: 0.6, gain: 0.2, attack: 0.15 });
    for (let i = 0; i < 14; i++) s.noise(t + rnd(0, Math.max(0.9, dur)), 0.02, { filter: "bandpass", f: rnd(1500, 3000), gain: rnd(0.1, 0.25) });
  },
  sizzle(s, t, dur) { s.noise(t, Math.max(0.6, dur), { filter: "highpass", f: 4000, gain: 0.12, attack: 0.05 }); },

  // ---- creatures & toys ----
  squeak(s, t) { s.tone(t, 950, 0.12, { to: 1900, gain: 0.2 }); s.tone(t + 0.14, 1700, 0.1, { to: 1100, gain: 0.14 }); },
  chirp(s, t) { [0, 0.12, 0.22].forEach((d) => s.tone(t + d, 2600, 0.07, { to: 4100, gain: 0.1 })); },
  meow(s, t) { s.tone(t, 520, 0.45, { to: 820, type: "triangle", gain: 0.16, attack: 0.05 }); },
  woof(s, t) {
    [0, 0.22].forEach((d) => { s.tone(t + d, 210, 0.12, { to: 120, type: "sawtooth", gain: 0.12 }); s.noise(t + d, 0.1, { filter: "bandpass", f: 500, gain: 0.2 }); });
  },
  heartbeat(s, t) { [0, 0.18].forEach((d, i) => s.tone(t + d, 90, 0.16, { to: 50, gain: i ? 0.45 : 0.6 })); },
  boing(s, t) { s.tone(t, 180, 0.4, { to: 620, type: "triangle", gain: 0.18 }); },
  whistle(s, t) { for (let i = 0; i < 6; i++) s.tone(t + i * 0.05, i % 2 ? 2700 : 2950, 0.05, { gain: 0.1 }); },
  // ---- animal calls ----
  hoot(s, t) { [0, 0.34].forEach((d) => s.tone(t + d, 410, 0.26, { to: 360, gain: 0.2, attack: 0.04 })); }, // owl: hoo hoo
  buzz(s, t, dur) { s.tone(t, 220, Math.max(0.4, dur * 0.8), { type: "sawtooth", gain: 0.06, attack: 0.03, detune: 18 }); s.tone(t, 223, Math.max(0.4, dur * 0.8), { type: "square", gain: 0.03, attack: 0.03 }); },
  roar(s, t) {
    // Lion: a rough low swell that rises and falls.
    s.tone(t, 110, 0.7, { to: 80, type: "sawtooth", gain: 0.14, attack: 0.12, detune: 25 });
    s.noise(t, 0.7, { filter: "lowpass", f: 600, f2: 250, gain: 0.22, attack: 0.12 });
  },
  trumpet(s, t) { s.tone(t, 440, 0.5, { to: 700, type: "sawtooth", gain: 0.1, attack: 0.03 }); s.tone(t, 445, 0.5, { to: 710, type: "square", gain: 0.05, attack: 0.03 }); }, // elephant
  croak(s, t) { [0, 0.26].forEach((d) => { for (let i = 0; i < 5; i++) s.tone(t + d + i * 0.03, 150, 0.025, { type: "square", gain: 0.12, attack: 0.002 }); }); }, // frog: ribbit ribbit
  moo(s, t) { s.tone(t, 160, 0.8, { to: 120, type: "sawtooth", gain: 0.1, attack: 0.12 }); s.noise(t, 0.8, { filter: "lowpass", f: 500, gain: 0.08, attack: 0.12 }); },
  baa(s, t) { for (let i = 0; i < 8; i++) s.tone(t + i * 0.055, i % 2 ? 470 : 500, 0.055, { type: "sawtooth", gain: 0.08, attack: 0.004 }); }, // sheep: a bleating vibrato
  oink(s, t) { [0, 0.2].forEach((d) => { s.tone(t + d, 330, 0.12, { to: 240, type: "square", gain: 0.07 }); s.noise(t + d, 0.12, { filter: "bandpass", f: 700, q: 2, gain: 0.14 }); }); },
  cluck(s, t) { [0, 0.12, 0.24, 0.5].forEach((d, i) => s.tone(t + d, i === 3 ? 900 : 700, i === 3 ? 0.2 : 0.06, { to: i === 3 ? 600 : 500, type: "square", gain: 0.07, attack: 0.003 })); },
  neigh(s, t) { for (let i = 0; i < 9; i++) s.tone(t + i * 0.05, 900 - i * 45 + (i % 2) * 120, 0.05, { type: "sawtooth", gain: 0.07, attack: 0.004 }); }, // horse: a falling whinny
  quack(s, t) { [0, 0.22].forEach((d) => { s.tone(t + d, 520, 0.14, { to: 380, type: "sawtooth", gain: 0.09 }); s.noise(t + d, 0.12, { filter: "bandpass", f: 1200, q: 3, gain: 0.12 }); }); },
  // ---- mechanical ----
  click(s, t) { s.noise(t, 0.018, { f: 3800, q: 2, gain: 0.26, attack: 0.001 }); s.tone(t, 1500, 0.02, { gain: 0.08, attack: 0.001 }); }, // a latch or button
  snip(s, t) { // scissor blades meeting: a bright metal slice with a short ring
    s.noise(t, 0.05, { filter: "highpass", f: 4200, gain: 0.2, attack: 0.002 }); s.tone(t + 0.03, 3300, 0.12, { gain: 0.06, attack: 0.002 });
  },
  // ---- food & textures ----
  chop(s, t) {
    // Knife through food onto a board: a woody knock with a short bright edge, twice.
    [0, 0.2].forEach((d, i) => { s.tone(t + d, 210 - i * 20, 0.07, { to: 120, gain: 0.26, attack: 0.002 }); s.noise(t + d, 0.03, { f: 2400, q: 1, gain: 0.14, attack: 0.001 }); });
  },
  clink(s, t) {
    // Metal or glass tapping: two high, slightly detuned partials that ring short.
    [0, 0.14].forEach((d) => { s.tone(t + d, 2650, 0.22, { gain: 0.12, attack: 0.002 }); s.tone(t + d, 3920, 0.14, { gain: 0.06, attack: 0.002, detune: 12 }); });
  },
  rasp(s, t, dur) {
    // Grating: a fast train of rough noise scrapes over the motion.
    const n = Math.max(4, Math.min(10, Math.round(dur / 0.06)));
    for (let i = 0; i < n; i++) s.noise(t + i * 0.055, 0.04, { f: rnd(1400, 2200), q: 3, gain: 0.13, attack: 0.004 });
  },
  crunch(s, t) {
    // Three dry bites: short bright noise bursts, each a little different.
    for (let i = 0; i < 3; i++) s.noise(t + i * rnd(0.07, 0.09), 0.05, { filter: "highpass", f: rnd(1800, 2600), gain: 0.2, attack: 0.002 });
  },
  crack(s, t) {
    // A sharp snap with a small low knock, then a smaller second snap.
    s.noise(t, 0.035, { f: 3200, q: 1.2, gain: 0.3, attack: 0.001 }); s.tone(t, 180, 0.08, { to: 90, gain: 0.18, attack: 0.002 });
    s.noise(t + 0.11, 0.025, { f: 2600, q: 1.2, gain: 0.16, attack: 0.001 });
  },
  slurp(s, t) {
    // Air pulled through liquid: a rising wet sweep with a wobbling tone under it.
    s.noise(t, 0.32, { f: 400, f2: 1500, q: 2.5, gain: 0.16, attack: 0.03 });
    s.tone(t, 260, 0.3, { to: 620, type: "triangle", gain: 0.08, attack: 0.03, detune: 30 });
  },
  squish(s, t) {
    // Something soft pressed flat: a falling muffled squelch.
    s.noise(t, 0.2, { filter: "lowpass", f: 900, f2: 200, gain: 0.24, attack: 0.01 });
    s.tone(t, 320, 0.18, { to: 120, gain: 0.14, attack: 0.01 });
  },
  pop(s, t) { s.tone(t, 520, 0.09, { to: 980, gain: 0.3 }); },
  // Silent: the step moves without any sound (for a second flap, a quiet part).
  none() {},
  swoosh(s, t) { s.noise(t, 0.3, { f: 600, f2: 2200, q: 0.8, gain: 0.12, attack: 0.05 }); },
};

export const presetNames = Object.keys(presets);
