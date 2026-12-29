// Object sounds: what a thing itself sounds like, so a headphone does not
// sound like a bell and a car goes "brum brum". A motion step names one with
// `sfx: "engine"`; it then replaces the verb's own sound for that step.
//
// Each preset is (s, t, dur, i): s has tone() and noise() (see audio.js),
// t is the start in seconds, dur is how long the step's motion lasts.
// i is the icon's object and its motion (bodies.js):
//   i.object  what it is made of (body), how big (size), and its own fixed random row (seed())
//   i.hits    when and where something lands in the motion: [{ t, x, gain }]
//   i.obj     sounds of that material: hit, tap, rub, rustle, chime
// s already shifts pitch and tempo per icon and follows the motion left and right,
// so a preset only gives `pan` when it wants a place of its own.

const rnd = (a, b) => a + Math.random() * (b - a);
const notes = (s, t, freqs, step, { type = "triangle", gain = 0.22, dur = 0.22 } = {}) =>
  freqs.forEach((f, i) => s.tone(t + i * step, f, dur, { type, gain, attack: 0.006 }));

const plain = { object: { body: "plastic", size: 1, seed: () => () => 0.5 }, hits: [], obj: null };

// When the strikes of a preset fall: on the hits of the motion, or on its own rhythm if there are none.
function beats(i, t, own, most = 4) {
  const hits = [];
  for (const h of i.hits) if (!hits.length || h.t - hits[hits.length - 1].t > 0.06) hits.push(h);
  // More hits than wanted: keep the strongest, in order.
  while (hits.length > most) hits.splice(hits.reduce((w, h, k) => (h.gain < hits[w].gain ? k : w), 0), 1);
  return hits.length ? hits.map((h) => ({ t: t + h.t, g: Math.max(0.35, Math.min(1, h.gain)), x: h.x })) : own.map((d, k) => ({ t: t + d, g: 1 - k * 0.15, x: undefined }));
}
const choose = (next, list) => list[Math.min(list.length - 1, Math.floor(next() * list.length))];
const at = (b) => (b.x == null ? {} : { pan: b.x, panTo: b.x });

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
  beep(s, t, dur, i = plain) {
    // Every device has its own beep: how many, which interval, how long, how sharp.
    const next = i.object.seed(), f = choose(next, [880, 1050, 1250, 1480, 1760]), up = choose(next, [1, 1, 1.25, 1.335, 1.5, 0.75]);
    const n = choose(next, [1, 2, 2, 3]), len = choose(next, [0.05, 0.07, 0.11]), type = choose(next, ["square", "square", "sine", "triangle"]);
    const start = i.hits[0]?.t ?? 0;
    for (let k = 0; k < n; k++) s.tone(t + start + k * (len + 0.05), k === n - 1 ? f * up : f, k === n - 1 ? len * 1.5 : len, { type, gain: type === "square" ? 0.085 : 0.22 });
  },
  boot(s, t, dur, i = plain) { notes(s, t, choose(i.object.seed(), [[523, 659, 784, 1047], [392, 587, 784], [523, 784, 698, 1047], [440, 554, 659, 880]]), 0.07, { type: "sine", gain: 0.18, dur: 0.3 }); },
  music(s, t, dur, i = plain) {
    const next = i.object.seed(), step = choose(next, [0.09, 0.11, 0.14]);
    const tune = choose(next, [[523, 659, 784, 659, 1047], [587, 784, 880, 1175], [784, 659, 523, 587, 784], [523, 587, 659, 784, 880, 1047], [659, 523, 784, 523, 1047]]);
    tune.forEach((f, k) => s.tone(t + k * step, f, 0.24, { type: "triangle", gain: 0.22, attack: 0.006, pan: (k / (tune.length - 1) - 0.5) * 0.9 }));
  },
  strum(s, t) {
    [196, 247, 294, 392, 494].forEach((f, k) => s.tone(t + k * 0.018, f, 0.7, { type: "triangle", gain: 0.12, attack: 0.002, pan: (k - 2) * 0.16 }));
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
  coin(s, t, dur, i = plain) {
    const b = beats(i, t, [0], 1)[0]; // it lands once, on the drop
    s.tone(b.t, 1900, 0.12, { gain: 0.16, ...at(b) }); s.tone(b.t + 0.08, 2850, 0.45, { gain: 0.16, ...at(b) });
  },
  sparkle(s, t) { for (let i = 0; i < 5; i++) s.tone(t + i * 0.06, rnd(2400, 4200), 0.18, { gain: 0.06 }); },
  success(s, t, dur, i = plain) { notes(s, t, choose(i.object.seed(), [[784, 1175], [659, 988], [784, 988, 1175], [880, 1319], [587, 784, 1175]]), 0.1, { type: "sine", gain: 0.2, dur: 0.3 }); },
  // ---- nature ----
  thunder(s, t, dur) {
    s.noise(t, 0.08, { filter: "highpass", f: 1500, gain: 0.25 });
    s.noise(t + 0.05, Math.max(1, dur), { filter: "lowpass", f: 180, f2: 70, gain: 0.5, attack: 0.05 });
  },
  rain(s, t, dur) { for (let i = 0; i < 24; i++) s.noise(t + rnd(0, Math.max(0.6, dur)), 0.01, { filter: "highpass", f: rnd(2500, 5000), gain: rnd(0.08, 0.2) }); },
  wind(s, t, dur) { s.noise(t, Math.max(0.7, dur), { filter: "bandpass", f: 400, f2: 1100, q: 2, gain: 0.14, attack: 0.25 }); },
  rustle(s, t, dur, i = plain) {
    // Paper crackles, cloth brushes, leaves whisper, a plastic bag crinkles: the body decides (bodies.js).
    if (i.obj) return i.obj.rustle(t, Math.max(0.2, Math.min(0.75, dur * 0.6)));
    for (let k = 0; k < 7; k++) s.noise(t + k * rnd(0.03, 0.06), 0.05, { f: rnd(1800, 3600), q: 0.8, gain: 0.12 });
  },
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

  // ---- instruments ----
  brass(s, t, dur, i = plain) {
    // Trumpet, horn: the tone opens up after the lips buzz; one blast per swing.
    beats(i, t, [0, 0.3], 2).forEach((b, k) => [[1, 0.1, "sawtooth"], [2, 0.05, "sawtooth"], [3.01, 0.03, "square"]].forEach(([r, g, type], n) => {
      s.tone(b.t, (k ? 523 : 392) * r * 0.985, k ? 0.42 : 0.2, { to: (k ? 523 : 392) * r, type, gain: g * b.g, attack: 0.02 + n * 0.02, ...at(b) });
    }));
  },
  reed(s, t, dur, i = plain) {
    // Accordion, harmonica, saxophone: two reeds a hair apart beat against each other, with some breath.
    const chord = choose(i.object.seed(), [[262, 330, 392], [294, 370, 440], [233, 294, 349]]), d = Math.max(0.35, Math.min(0.8, dur * 0.7));
    chord.forEach((f, k) => [-7, 7].forEach((detune) => s.tone(t + k * 0.03, f, d, { type: "square", gain: 0.032, attack: 0.05, detune, pan: (k - 1) * 0.35 })));
    s.noise(t, d, { f: 1800, q: 0.8, gain: 0.025, attack: 0.05 });
  },
  flute(s, t, dur, i = plain) {
    const tune = choose(i.object.seed(), [[784, 988, 880, 1175], [880, 1047, 1319], [659, 784, 988, 784]]);
    tune.forEach((f, k) => { const w = k * 0.15; s.tone(t + w, f * 0.99, 0.2, { to: f, gain: 0.17, attack: 0.03 }); s.noise(t + w, 0.12, { f: f * 2, q: 3, gain: 0.05, attack: 0.02 }); });
  },
  bow(s, t, dur) {
    // Violin: hair pulled over a string, swelling, with a slow vibrato, on two notes.
    [[440, 0], [659, 0.32]].forEach(([f, w]) => {
      for (let k = 0; k < 5; k++) [1, 2, 3].forEach((r) => s.tone(t + w + k * 0.07, f * r * (k % 2 ? 1.006 : 0.996), 0.1, { type: "sawtooth", gain: (0.05 / r) * Math.sin((Math.PI * (k + 1)) / 6), attack: 0.025 }));
      s.noise(t + w, 0.3, { f: 3200, q: 0.7, gain: 0.025, attack: 0.05 });
    });
  },
  crash(s, t, dur, i = plain) {
    // Cymbal: a wash of metal, bright first, dark after.
    const b = beats(i, t, [0], 1)[0];
    s.noise(b.t, 1.3, { filter: "highpass", f: 4200, f2: 6800, gain: 0.2, attack: 0.002, pan: -0.5, panTo: 0.2 });
    s.noise(b.t + 0.01, 1.1, { f: 2600, f2: 1500, q: 0.6, gain: 0.1, attack: 0.004, pan: 0.5, panTo: -0.2 });
    [1, 1.34, 1.79, 2.41].forEach((r, k) => s.tone(b.t, 640 * r, 0.7 - k * 0.1, { type: "square", gain: 0.014, attack: 0.002 }));
  },
  shaker(s, t, dur, i = plain) {
    // Maracas: the seeds land on every turn, each time on the other side.
    for (const b of beats(i, t, [0, 0.14, 0.28, 0.42], 8)) for (let k = 0; k < 6; k++) s.noise(b.t + k * rnd(0.004, 0.011), 0.014, { filter: "highpass", f: rnd(4500, 7500), gain: 0.13 * b.g, attack: 0.001, ...at(b) });
  },
  rattle(s, t, dur) {
    // Dice, seeds in a pod: hard little knocks that slow down and settle.
    let d = 0;
    for (let k = 0; k < 9 && d < Math.max(0.5, dur); k++) { const f = rnd(850, 1700), pan = rnd(-0.5, 0.5); s.tone(t + d, f, 0.03, { gain: 0.2 - k * 0.015, attack: 0.001, pan }); s.noise(t + d, 0.012, { f: 3000, q: 1, gain: 0.16, attack: 0.001, pan }); d += 0.035 + k * 0.012; }
  },
  motor(s, t, dur, i = plain) {
    // Drill, mixer: winds up, whines, runs down.
    const f = 170 * i.object.size ** -0.4, d = Math.max(0.45, Math.min(1, dur));
    [[1, 0.09], [2.02, 0.05], [5.1, 0.02]].forEach(([r, g]) => { s.tone(t, f * r, d * 0.6, { to: f * r * 2.3, type: "sawtooth", gain: g, attack: 0.03 }); s.tone(t + d * 0.45, f * r * 2.3, d * 0.55, { to: f * r * 0.8, type: "sawtooth", gain: g, attack: 0.05 }); });
    s.noise(t, d, { f: 2400, f2: 3400, q: 1, gain: 0.07, attack: 0.06 });
  },
  bleat(s, t) { // goat: higher, faster and more nasal than a sheep
    for (let k = 0; k < 11; k++) { const f = (k % 2 ? 640 : 560) * (1 - k * 0.012); s.tone(t + k * 0.042, f, 0.045, { type: "sawtooth", gain: 0.075, attack: 0.003 }); s.noise(t + k * 0.042, 0.04, { f: f * 3, q: 4, gain: 0.06, attack: 0.003 }); }
  },
  // ---- creatures & toys ----
  squeak(s, t, dur, i = plain) {
    // A hinge creaks low and rough, a toy or wet glass squeaks high and clean.
    const next = i.object.seed(), rough = { wood: 1, metal: 1, leather: 1, stone: 1 }[i.object.body], f = (rough ? 420 : 950) * i.object.size ** -0.3 * (0.85 + 0.3 * next());
    if (rough) {
      const n = choose(next, [7, 9, 12]), up = choose(next, [1.5, 1.9, 0.7]);
      for (let k = 0; k < n; k++) s.tone(t + (k / n) ** 0.8 * 0.36, f * up ** (k / n), 0.03, { type: "sawtooth", gain: 0.055 + 0.03 * Math.sin((Math.PI * k) / n), attack: 0.003 });
      return;
    }
    s.tone(t, f, 0.12, { to: f * 2, gain: 0.2 }); s.tone(t + 0.14, f * 1.8, 0.1, { to: f * choose(next, [1.15, 1.5, 2.3]), gain: 0.14 });
  },
  chirp(s, t) { [0, 0.12, 0.22].forEach((d) => s.tone(t + d, 2600, 0.07, { to: 4100, gain: 0.1 })); },
  meow(s, t) { s.tone(t, 520, 0.45, { to: 820, type: "triangle", gain: 0.16, attack: 0.05 }); },
  woof(s, t) {
    [0, 0.22].forEach((d) => { s.tone(t + d, 210, 0.12, { to: 120, type: "sawtooth", gain: 0.12 }); s.noise(t + d, 0.1, { filter: "bandpass", f: 500, gain: 0.2 }); });
  },
  heartbeat(s, t) { [0, 0.18].forEach((d, i) => s.tone(t + d, 90, 0.16, { to: 50, gain: i ? 0.45 : 0.6 })); },
  boing(s, t, dur, i = plain) {
    // A spring: how low, how far it bends and how it wobbles out depend on the thing that bounces.
    const next = i.object.seed(), f = 180 * i.object.size ** -0.45 * (0.8 + 0.4 * next()), bend = choose(next, [2.2, 2.8, 3.5]), wob = choose(next, [2, 3, 4]);
    s.tone(t, f, 0.3, { to: f * bend, type: "triangle", gain: 0.18 });
    for (let k = 0; k < wob; k++) s.tone(t + 0.2 + k * 0.075, f * bend * (k % 2 ? 0.82 : 1), 0.08, { to: f * bend * (k % 2 ? 1 : 0.82), type: "triangle", gain: 0.09 * 0.65 ** k });
  },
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
  click(s, t, dur, i = plain) { // a latch or button
    for (const b of beats(i, t, [0], 2)) { s.noise(b.t, 0.018, { f: 3800, q: 2, gain: 0.26 * b.g, attack: 0.001, ...at(b) }); s.tone(b.t, 1500, 0.02, { gain: 0.08 * b.g, attack: 0.001, ...at(b) }); }
  },
  snip(s, t) { // scissor blades meeting: a bright metal slice with a short ring
    s.noise(t, 0.05, { filter: "highpass", f: 4200, gain: 0.2, attack: 0.002 }); s.tone(t + 0.03, 3300, 0.12, { gain: 0.06, attack: 0.002 });
  },
  // ---- food & textures ----
  chop(s, t, dur, i = plain) {
    // Knife through food onto a board: a woody knock with a short bright edge.
    beats(i, t, [0, 0.2], 3).forEach((b, k) => { s.tone(b.t, 210 - k * 20, 0.07, { to: 120, gain: 0.26 * b.g, attack: 0.002, ...at(b) }); s.noise(b.t, 0.03, { f: 2400, q: 1, gain: 0.14 * b.g, attack: 0.001, ...at(b) }); });
  },
  clink(s, t, dur, i = plain) {
    // Metal, glass or china tapping: high partials that ring short, tuned by what it is made of.
    const [r, d] = { glass: [2.32, 1.5], ceramic: [2.15, 0.6], wood: [2.42, 0.35], stone: [2.9, 0.3] }[i.object.body] ?? [1.48, 1];
    const f = i.object.body === "wood" || i.object.body === "stone" ? 1300 : 2650;
    for (const b of beats(i, t, [0, 0.14], 3)) { s.tone(b.t, f, 0.22 * d, { gain: 0.13 * b.g, attack: 0.002, ...at(b) }); s.tone(b.t, f * r, 0.14 * d, { gain: 0.06 * b.g, attack: 0.002, detune: 12, ...at(b) }); }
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
  crack(s, t, dur, i = plain) {
    // A sharp snap with a small low knock.
    for (const b of beats(i, t, [0, 0.11], 2)) { s.noise(b.t, 0.035, { f: 3200, q: 1.2, gain: 0.3 * b.g, attack: 0.001, ...at(b) }); s.tone(b.t, 180, 0.08, { to: 90, gain: 0.18 * b.g, attack: 0.002, ...at(b) }); }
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
  swoosh(s, t, dur, i = plain) {
    // Air pushed aside: big things low and slow, small ones quick and high; cloth soft, metal thin.
    const [hz, q] = i.object.mat?.rub ?? [900, 0.8], k = i.object.size ** -0.35, d = Math.max(0.2, Math.min(0.55, 0.3 / k));
    const f = 640 * k * (hz / 900) ** 0.55;
    s.noise(t, d, { f, f2: f * 3.4, q: 0.5 + q * 0.4, gain: 0.13, attack: d * 0.3 });
    s.noise(t + d * 0.3, d * 0.8, { f: f * 3.6, f2: f * 1.7, q: 0.6, gain: 0.05, attack: d * 0.2 });
  },
};

// Sounds of the motion, not of the thing itself: its material is heard under them when it lands.
export const LAYERED = new Set(["swoosh", "boing", "squeak", "squish", "pop", "crunch", "rasp", "sparkle", "water", "steam"]);

export const presetNames = Object.keys(presets);
