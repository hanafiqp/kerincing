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
//   i.sample  a recording the icon brings along (sample.js); only roar plays one
// s already shifts pitch and tempo per icon and follows the motion left and right,
// so a preset only gives `pan` when it wants a place of its own.

import { seconds } from "./sample.js";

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
// Bigger animals call lower: 1 at the usual size, never more than half again higher or lower.
const bySize = (i, usual, by) => Math.max(0.67, Math.min(1.5, ((i.object.size || usual) / usual) ** -by));
const at = (b) => (b.x == null ? {} : { pan: b.x, panTo: b.x });

// A soft mallet on a wooden bar: the note, its fourth octave for a moment, and the touch itself.
// On a sign, one low thump goes under the first of them (thump, audio.js).
function mallet(s, t, f, { d = 0.2, gain = 0.2, to, ...place } = {}) {
  s.tone(t, f, d, { gain, attack: 0.002, ...(to && { to }), ...place });
  s.tone(t, f * 4, d * 0.3, { gain: gain * 0.3, attack: 0.001, ...place });
  s.noise(t, 0.016, { f: 4600, q: 0.7, gain: gain * 0.95, attack: 0.001, ...place }); // the air around the touch
}
// A small dry touch: a key, a tick, a fingertip.
function tick(s, t, { f = 300, gain = 0.2, ...place } = {}) {
  s.tone(t, f, 0.055, { to: f * 0.8, gain, attack: 0.0015, ...place });
  s.tone(t, f * 5.1, 0.022, { gain: gain * 0.5, attack: 0.001, ...place });
  s.noise(t, 0.016, { f: 4200, q: 0.8, gain: gain * 1.1, ...place });
}
const L = { pan: -0.5 }, R = { pan: 0.5 };
// How many corners a shape has: one tap for each.
const CORNERS = { shapes: 3, triangle: 3, "cone": 3, "pyramid-shape": 3, pentagon: 5, hexagon: 6, octagon: 8, badge: 6, "star-four": 4, "star-six": 6, burst: 7 };

// Shapes are one family, but a square is no rhombus: each has its own note, in half steps from the square or the circle.
const HALF = {
  square: 0, rectangle: 3, "rectangle-vertical": 5, "square-dashed": 7, rhombus: -2, trapezoid: 2, parallelogram: -4, cube: -5, "cross-shape": 9, triangle: 4, cone: 7, "pyramid-shape": -3, badge: 5,
  circle: 0, oval: 3, capsule: 1, squircle: 5, semicircle: 7, "quarter-circle": 11, "circle-half": -4, "ring-shape": -5, crescent: 12, cylinder: -7, "flower-shape": 8,
  alpha: 0, beta: 2, delta: 4, theta: 5, lambda: 7, mu: 9, pi: -2, sigma: -7, phi: 11, omega: -5, partial: -1, spade: 3, kanban: -4, "kanban-square": -4, "layout-kanban": -4, "sort-ascending": -5, "sort-descending": -5, pilcrow: 7, // letters, cards and lists too
};
const own = (i) => 2 ** ((HALF[i.object.name] ?? 0) / 12);
// Where an arrow goes, read from its name: corner-left-down goes left, then down.
const ways = (i) => (i.object.name ?? "").split("-").filter((w) => ["up", "down", "left", "right"].includes(w));
const NOTE = { up: 659, down: 330, left: 494, right: 494 }, SIDE = { left: -0.8, right: 0.8 };

export const presets = {
  // ---- signs: what a sign means, not what it looks like ----
  // Same meaning, same sound. All in one key, all over within a third of a second, never moved in pitch
  // or pace per icon (EXACT). tools/sound/scheme.mjs says which sign gets which.
  touch(s, t, dur, i = plain) { if (i.obj) i.obj.tap(t, { gain: 1.1, pitch: 0.6 }); else tick(s, t); }, // a finger on the thing: its own material
  key(s, t, dur, i = plain) { const k = own(i); tick(s, t, { f: 250 * k, gain: 0.3 }); tick(s, t + 0.075, { f: 390 * k, gain: 0.08 }); }, // one key down, and up again
  erase(s, t) { tick(s, t, { f: 235, gain: 0.32, pan: 0 }); s.noise(t + 0.05, 0.13, { f: 2100, f2: 700, q: 1.8, gain: 0.16, attack: 0.03, pan: 0.2, panTo: -0.8 }); }, // one key, and the letter is swept off to the left
  pair(s, t, dur, i = plain) { const f = [["braces", 294], ["brackets", 370], ["parentheses", 440], ["quote", 494]].find(([n]) => i.object.name?.includes(n))?.[1] ?? 330; tick(s, t, { f, gain: 0.24, ...L }); tick(s, t + 0.085, { f: f * 0.84, gain: 0.24, ...R }); }, // open on the left, close on the right
  same(s, t) { mallet(s, t, 523, { d: 0.13, ...L }); mallet(s, t + 0.11, 523, { d: 0.18, ...R }); }, // twice the very same
  clash(s, t) { mallet(s, t, 523, { d: 0.13, ...L }); mallet(s, t + 0.11, 370, { d: 0.22, ...R }); s.tone(t + 0.11, 392, 0.22, { gain: 0.18, attack: 0.002, ...R }); }, // the second does not fit the first
  split(s, t) { mallet(s, t, 392, { d: 0.1, gain: 0.24 }); mallet(s, t + 0.1, 784, { d: 0.18, gain: 0.15, pan: -0.8 }); mallet(s, t + 0.125, 784, { d: 0.18, gain: 0.15, pan: 0.8 }); }, // one becomes two
  updown(s, t) { mallet(s, t, 587, { d: 0.09 }); mallet(s, t + 0.075, 880, { d: 0.11 }); mallet(s, t + 0.17, 494, { d: 0.17 }); }, // plus, then minus
  near(s, t) { s.tone(t, 523, 0.3, { to: 545, gain: 0.15, attack: 0.012, pan: -0.5 }); s.tone(t + 0.03, 545, 0.28, { to: 523, gain: 0.15, attack: 0.012, pan: 0.5 }); }, // two notes that almost meet
  grow(s, t) { s.tone(t, 330, 0.22, { to: 660, gain: 0.19, attack: 0.03 }); s.noise(t, 0.2, { f: 700, f2: 2400, q: 1.8, gain: 0.09, attack: 0.08, pan: 0 }); mallet(s, t + 0.16, 660, { d: 0.15, gain: 0.15 }); },
  shrink(s, t) { s.tone(t, 660, 0.2, { to: 330, gain: 0.17, attack: 0.012 }); s.noise(t, 0.17, { f: 2400, f2: 700, q: 1.8, gain: 0.09, attack: 0.03, pan: 0 }); tick(s, t + 0.17, { f: 247, gain: 0.22 }); },
  count(s, t, dur, i = plain) { [392, 440, 494, 587].forEach((f, k) => mallet(s, t + k * 0.05, f * own(i), { d: k === 3 ? 0.17 : 0.07, gain: 0.13 + k * 0.025, pan: k * 0.3 - 0.45 })); }, // one on top of the other
  rows(s, t) { [0, 1, 2].forEach((k) => tick(s, t + k * 0.06, { f: 440 - k * 70, gain: 0.2, pan: k * 0.3 - 0.3 })); }, // line, line, line
  dots(s, t) { [587, 659, 587].forEach((f, k) => mallet(s, t + k * 0.075, f, { d: 0.08, gain: 0.15, pan: k * 0.6 - 0.6 })); },
  loop(s, t, dur, i = plain) { const back = /^(undo|rotate-left)/.test(i.object.name) ? -1 : 1; [[440, 0], [587, -0.8], [440, 0], [587, 0.8]].forEach(([f, pan], k) => s.tone(t + k * 0.06, back < 0 ? 1027 - f : f, 0.14, { gain: 0.11 + k * 0.02, attack: 0.012, pan: pan * back })); }, // round and round the head, out on the right; back again starts high and goes out on the left
  rise(s, t) { s.noise(t, 0.2, { f: 600, f2: 2600, q: 2.2, gain: 0.17, attack: 0.07 }); s.tone(t, 392, 0.17, { to: 740, gain: 0.1, attack: 0.03 }); mallet(s, t + 0.13, 784, { d: 0.17, gain: 0.15 }); }, // up
  fall(s, t) { s.noise(t, 0.18, { f: 2300, f2: 560, q: 2.2, gain: 0.16, attack: 0.05 }); s.tone(t, 587, 0.17, { to: 311, gain: 0.1, attack: 0.02 }); mallet(s, t + 0.13, 294, { d: 0.17, gain: 0.24 }); }, // down
  glide(s, t) { s.noise(t, 0.2, { f: 900, f2: 1700, q: 2.2, gain: 0.18, attack: 0.06 }); mallet(s, t + 0.12, 523, { d: 0.17, gain: 0.16 }); }, // to the side: it is heard on that side
  step(s, t) { tick(s, t, { f: 370, gain: 0.26 }); }, // one place on
  stepup(s, t) { tick(s, t, { f: 330, gain: 0.18 }); tick(s, t + 0.06, { f: 494, gain: 0.24 }); },
  stepdown(s, t) { tick(s, t, { f: 494, gain: 0.18 }); tick(s, t + 0.06, { f: 330, gain: 0.26 }); },
  corners(s, t, dur, i = plain) { const n = CORNERS[i.object.name] ?? 4, note = own(i), gap = Math.min(0.055, 0.21 / n); for (let k = 0; k < n; k++) { const a = (k / n) * 2 * Math.PI; tick(s, t + k * gap, { f: (392 - 60 * Math.cos(a)) * note, gain: k === n - 1 ? 0.26 : 0.17, pan: 0.65 * Math.sin(a) }); } }, // a tap on every corner, going round
  round(s, t, dur, i = plain) { mallet(s, t, 440 * own(i), { d: 0.3, gain: 0.22 }); }, // no corners: one round note
  stamp(s, t) { s.tone(t, 185, 0.12, { to: 105, gain: 0.42, attack: 0.002 }); s.noise(t, 0.05, { filter: "lowpass", f: 1300, gain: 0.24, attack: 0.001 }); s.noise(t + 0.11, 0.05, { f: 2300, q: 0.8, gain: 0.06, attack: 0.015 }); }, // pressed on paper
  swipe(s, t) { s.noise(t, 0.16, { f: 1100, f2: 4200, q: 1.6, gain: 0.36, attack: 0.05, pan: -0.6, panTo: 0.6 }); s.tone(t + 0.11, 1319, 0.12, { gain: 0.05, attack: 0.002, pan: 0.5 }); }, // one cut from side to side
  play(s, t) { mallet(s, t, 392, { d: 0.09, gain: 0.2 }); mallet(s, t + 0.075, 523, { d: 0.24, gain: 0.2 }); },
  pause(s, t) { tick(s, t, { f: 392, gain: 0.26, pan: -0.4 }); tick(s, t + 0.09, { f: 392, gain: 0.26, pan: 0.4 }); },
  halt(s, t) { s.tone(t, 220, 0.14, { to: 147, gain: 0.4, attack: 0.002 }); tick(s, t, { f: 330, gain: 0.16 }); },
  ping(s, t) { mallet(s, t, 784, { d: 0.3, gain: 0.2 }); },
  look(s, t) { s.noise(t, 0.13, { f: 800, f2: 1900, q: 2.6, gain: 0.6, attack: 0.05, pan: -0.6, panTo: 0.3 }); s.noise(t + 0.12, 0.13, { f: 1900, f2: 1000, q: 2.6, gain: 0.52, attack: 0.05, pan: 0.5, panTo: -0.2 }); }, // this way, that way
  write(s, t) { [[0, 1700, 2500], [0.085, 2300, 1500], [0.16, 1800, 2700]].forEach(([d, f, f2], k) => { s.noise(t + d, 0.065, { f, f2, q: 1.6, gain: 0.34, attack: 0.018, pan: k * 0.3 - 0.3 }); s.tone(t + d, 260 - k * 14, 0.04, { gain: 0.05, attack: 0.008 }); }); }, // three strokes of a pencil
  signal(s, t) { [587, 784, 1047].forEach((f, k) => s.tone(t + k * 0.065, f, 0.11, { gain: 0.12 + k * 0.02, attack: 0.006, pan: (k % 2 ? 1 : -1) * k * 0.35 })); }, // waves going out
  level(s, t, dur, i = plain) { // one note for every bar that is there, always up the same stair
    const n = { low: 1, medium: 2, high: 3, full: 4 }[i.object.name?.split("-").pop()] ?? 3;
    [392, 494, 587, 784].slice(0, n).forEach((f, k) => mallet(s, t + k * 0.065, f, { d: k === n - 1 ? 0.17 : 0.08, gain: 0.18, pan: k * 0.3 - 0.45 }));
  },
  off(s, t) { tick(s, t, { f: 330, gain: 0.24 }); s.tone(t + 0.03, 392, 0.25, { to: 131, gain: 0.2, attack: 0.012 }); }, // a click, and the power sinks away
  cog(s, t) { for (let k = 0; k < 5; k++) tick(s, t + k * 0.045, { f: k % 2 ? 430 : 360, gain: 0.17 - k * 0.012, pan: Math.sin(k * 1.5) * 0.5 }); }, // teeth passing
  latch(s, t) { tick(s, t, { f: 520, gain: 0.15 }); tick(s, t + 0.07, { f: 262, gain: 0.32 }); s.tone(t + 0.07, 1570, 0.06, { gain: 0.05, attack: 0.001 }); }, // in, and shut
  vibrate(s, t) { [0, 0.16].forEach((d, k) => s.voiced(t + d, 0.12, { f: [152, 160, 156], formants: [[170, 1.2, 1], [480, 1.8, 0.4], [1500, 2, 0.14]], env: [0, 1, 1, 0.9, 0], am: [31, 0.55], gain: 0.3, pan: k ? 0.35 : -0.35 })); }, // a phone on a table
  zap(s, t) { // a spark jumps
    s.voiced(t, 0.2, { f: [100, 104, 98], formants: [[900, 1.2, 0.5], [2600, 1.6, 0.8], [5200, 1.6, 0.4]], env: [1, 0.4, 0.8, 0.2, 0.4, 0], am: [47, 0.8], rough: 0.4, gain: 0.24 });
    s.tone(t, 1760, 0.09, { to: 330, gain: 0.12, attack: 0.001 }); s.tone(t, 165, 0.12, { to: 98, gain: 0.26, attack: 0.002 });
  },
  hum(s, t, dur) { s.voiced(t, Math.max(0.35, Math.min(0.7, dur * 0.7)), { f: [100, 100, 100], formants: [[200, 1.4, 1], [410, 2, 0.5], [1200, 2, 0.12]], env: [0, 0.8, 1, 0.8, 0], gain: 0.28 }); }, // a transformer
  charge(s, t) { s.tone(t, 262, 0.26, { to: 523, gain: 0.17, attack: 0.03 }); mallet(s, t + 0.2, 784, { d: 0.15, gain: 0.16 }); },
  clasp(s, t) { s.noise(t, 0.09, { f: 620, f2: 420, q: 1.6, gain: 0.2, attack: 0.025 }); tick(s, t + 0.08, { f: 310, gain: 0.3 }); s.tone(t + 0.08, 1850, 0.05, { gain: 0.06, attack: 0.001 }); }, // leather gives, the clasp snaps
  // Two of a thing is not one of it: two ticks, two hops.
  checks(s, t) { [[0, 740, 1175, -0.4], [0.17, 880, 1480, 0.4]].forEach(([d, a, b, pan]) => { mallet(s, t + d, a, { d: 0.06, gain: 0.2, pan }); mallet(s, t + d + 0.05, b, { d: 0.13, gain: 0.2, pan }); }); }, // da-ding, da-ding
  leapup(s, t) { [[0, 330], [0.045, 494], [0.13, 440], [0.175, 659]].forEach(([d, f], k) => tick(s, t + d, { f, gain: k % 2 ? 0.25 : 0.18 })); },
  leapdown(s, t) { [[0, 659], [0.045, 440], [0.13, 494], [0.175, 330]].forEach(([d, f], k) => tick(s, t + d, { f, gain: k % 2 ? 0.25 : 0.18 })); },
  leap(s, t) { [0, 0.09].forEach((d, k) => tick(s, t + d, { f: 370 + k * 74, gain: 0.26 })); }, // one place on, and another
  // Letters above and below the line, a root, a percent
  sup(s, t) { tick(s, t, { f: 262, gain: 0.28 }); mallet(s, t + 0.09, 1047, { d: 0.14, gain: 0.13 }); },
  sub(s, t) { tick(s, t, { f: 440, gain: 0.2 }); mallet(s, t + 0.09, 262, { d: 0.18, gain: 0.26 }); },
  root(s, t) { tick(s, t, { f: 392, gain: 0.18 }); tick(s, t + 0.05, { f: 262, gain: 0.28 }); mallet(s, t + 0.11, 784, { d: 0.24, gain: 0.17 }); }, // down, up, and a long roof
  percent(s, t) { mallet(s, t, 784, { d: 0.08, gain: 0.17, pan: -0.6 }); s.noise(t + 0.05, 0.1, { f: 3600, f2: 1300, q: 1.6, gain: 0.26, attack: 0.03, pan: 0 }); mallet(s, t + 0.16, 392, { d: 0.14, gain: 0.22, pan: 0.6 }); }, // dot, stroke, dot
  hash(s, t) { [[0, 330, -0.2], [0.045, 330, 0.2], [0.12, 494, -0.2], [0.165, 494, 0.2]].forEach(([d, f, pan]) => tick(s, t + d, { f, gain: 0.23, pan })); }, // two strokes down, two across
  greater(s, t) { mallet(s, t, 330, { d: 0.14, gain: 0.3 }); mallet(s, t + 0.12, 659, { d: 0.13, gain: 0.11 }); }, // the big one first
  lesser(s, t) { mallet(s, t, 659, { d: 0.1, gain: 0.11 }); mallet(s, t + 0.12, 330, { d: 0.18, gain: 0.3 }); },
  spread(s, t) { mallet(s, t, 523, { d: 0.1, gain: 0.24, pan: -0.6 }); mallet(s, t + 0.09, 659, { d: 0.18, gain: 0.16, pan: 0.5 }); mallet(s, t + 0.13, 784, { d: 0.2, gain: 0.16, pan: 0.8 }); }, // one tells the others
  countdown(s, t, dur, i = plain) { [587, 494, 440, 392].forEach((f, k) => mallet(s, t + k * 0.05, f * own(i), { d: k === 3 ? 0.17 : 0.07, gain: 0.14 + k * 0.025, pan: 0.45 - k * 0.3 })); }, // count, from the top
  swap(s, t) { s.tone(t, 392, 0.17, { to: 659, gain: 0.17, attack: 0.012, pan: -0.5, panTo: 0.5 }); s.tone(t + 0.12, 659, 0.17, { to: 392, gain: 0.17, attack: 0.012, pan: 0.5, panTo: -0.5 }); }, // one goes up while the other comes down
  endless(s, t) { [[440, 659, -0.7, 0], [659, 440, 0, 0.7], [440, 659, 0.7, 0], [659, 440, 0, -0.7]].forEach(([f, to, pan, panTo], k) => s.tone(t + k * 0.075, f, 0.12, { to, gain: 0.15, attack: 0.02, pan, panTo })); }, // round one side, round the other
  merge(s, t) { mallet(s, t, 659, { d: 0.09, gain: 0.15, pan: -0.8 }); mallet(s, t + 0.03, 784, { d: 0.09, gain: 0.15, pan: 0.8 }); mallet(s, t + 0.13, 392, { d: 0.22, gain: 0.26, pan: 0 }); }, // two become one
  nudge(s, t, dur, i = plain) { // from edge to edge: across, up and down, or both
    const n = i.object.name ?? "", across = /vertical/.test(n) ? 0 : 0.8, [a, b] = /vertical/.test(n) ? [587, 392] : /diagonal-2/.test(n) ? [330, 659] : /diagonal/.test(n) ? [659, 330] : [494, 494];
    tick(s, t, { f: a, gain: 0.22, pan: -across }); s.noise(t + 0.03, 0.12, { f: 900, f2: 1500, q: 1.6, gain: 0.24, attack: 0.04, pan: -across * 0.75, panTo: across * 0.75 }); tick(s, t + 0.15, { f: b, gain: 0.22, pan: across });
  },
  greek(s, t, dur, i = plain) { const k = own(i); s.tone(t, 523 * k, 0.3, { gain: 0.17, attack: 0.006 }); s.tone(t + 0.05, 784 * k, 0.26, { gain: 0.12, attack: 0.01 }); }, // a letter from an old book: an open fifth
  twirl(s, t) { [659, 784, 988].forEach((f, k) => tick(s, t + k * 0.05, { f, gain: 0.2, pan: [-0.5, 0.5, 0][k] })); }, // three arms of an asterisk
  tie(s, t) { s.tone(t, 330, 0.24, { to: 494, gain: 0.18, attack: 0.015, pan: -0.7, panTo: 0 }); s.tone(t, 740, 0.24, { to: 494, gain: 0.15, attack: 0.015, pan: 0.7, panTo: 0 }); tick(s, t + 0.2, { f: 494, gain: 0.2 }); }, // this and that
  dashes(s, t) { for (let k = 0; k < 6; k++) tick(s, t + k * 0.045, { f: 523, gain: 0.15, pan: 0.7 * Math.sin((k / 6) * 2 * Math.PI) }); }, // dash by dash round the ring
  drip(s, t) { s.tone(t, 1319, 0.06, { to: 740, gain: 0.14, attack: 0.004 }); s.tone(t + 0.09, 466, 0.13, { to: 1109, gain: 0.26, attack: 0.004 }); }, // plop
  view(s, t) { s.tone(t, 392, 0.17, { to: 784, gain: 0.17, attack: 0.02, pan: -0.5, panTo: 0 }); s.tone(t + 0.15, 784, 0.2, { to: 587, gain: 0.17, attack: 0.02, pan: 0, panTo: 0.5 }); }, // the sun hops over the hills
  // Arrows with a story: off from a line, up against a line, round a corner, and back
  depart(s, t, dur, i = plain) { const [w] = ways(i), f = { up: 392, down: 587 }[w] ?? 494, to = { up: 784, down: 294 }[w] ?? 587, pan = SIDE[w] ?? 0; tick(s, t, { f: 262, gain: 0.3 }); s.noise(t + 0.03, 0.16, { f: w === "down" ? 2200 : 800, f2: w === "down" ? 700 : 2400, q: 2, gain: 0.2, attack: 0.03, pan: pan * 0.3, panTo: pan }); s.tone(t + 0.04, f, 0.2, { to, gain: 0.16, attack: 0.012, pan: pan * 0.5, panTo: pan }); },
  arrive(s, t, dur, i = plain) { const w = ways(i)[0] ?? { first: "left", last: "right", top: "up", bottom: "down" }[(i.object.name ?? "").split("-").pop()], pan = SIDE[w] ?? 0; s.noise(t, 0.12, { f: w === "down" ? 2200 : 900, f2: w === "down" ? 800 : 2200, q: 2, gain: 0.2, attack: 0.05, pan: 0, panTo: pan }); tick(s, t + 0.11, { f: { up: 440, down: 262 }[w] ?? 330, gain: 0.36, pan }); s.tone(t + 0.11, 1570, 0.05, { gain: 0.05, attack: 0.001, pan }); },
  bend(s, t, dur, i = plain) { const w = ways(i), [a, b] = w.length > 1 ? w : [null, w[0]]; mallet(s, t, NOTE[a] ?? 440, { d: 0.08, gain: 0.18, pan: SIDE[a] ?? 0 }); mallet(s, t + 0.1, (NOTE[b] ?? 494) * (a ? 1 : 1.19), { d: 0.2, gain: 0.21, pan: SIDE[b] ?? (SIDE[a] ?? 0) * 0.6 }); }, // one way, then the other
  uturn(s, t, dur, i = plain) { const [w] = ways(i), far = w === "down" ? 740 : w === "up" ? 330 : 659, end = { up: 740, down: 294 }[w] ?? 440, pan = SIDE[w] ?? 0; s.tone(t, 440, 0.14, { to: far, gain: 0.09, attack: 0.012, pan: -pan * 0.6, panTo: 0 }); s.tone(t + 0.12, far, 0.2, { to: end, gain: 0.2, attack: 0.02, pan: pan * 0.5, panTo: pan }); }, // round the bend, and out where the head points,
  // A few things everybody has on a screen
  on(s, t) { tick(s, t, { f: 330, gain: 0.24 }); s.tone(t + 0.03, 131, 0.28, { to: 392, gain: 0.24, attack: 0.03 }); }, // a click, and the power comes up: the other way round is off
  rec(s, t) { s.tone(t, 988, 0.17, { gain: 0.15, attack: 0.006 }); s.tone(t, 1976, 0.1, { gain: 0.03, attack: 0.006 }); s.tone(t, 247, 0.12, { gain: 0.2, attack: 0.004 }); }, // beep, it runs
  glow(s, t) { tick(s, t, { f: 520, gain: 0.2 }); s.tone(t + 0.05, 659, 0.28, { gain: 0.13, attack: 0.07 }); s.tone(t + 0.07, 988, 0.26, { gain: 0.09, attack: 0.09 }); }, // the switch, and warm light
  greet(s, t) { s.tone(t, 392, 0.12, { to: 494, gain: 0.2, attack: 0.018 }); s.tone(t + 0.12, 523, 0.2, { to: 440, gain: 0.2, attack: 0.018 }); }, // hel-lo
  turn(s, t) { [0, 0.035, 0.07].forEach((d, k) => { tick(s, t + d, { f: 700 + k * 60, gain: 0.12, pan: k * 0.2 - 0.2 }); }); tick(s, t + 0.16, { f: 294, gain: 0.34 }); s.tone(t + 0.16, 2100, 0.05, { gain: 0.05, attack: 0.001 }); }, // teeth of a key, and the bolt
  knock(s, t) { [0, 0.12].forEach((d) => { s.tone(t + d, 262, 0.09, { to: 208, gain: 0.34, attack: 0.0015 }); s.tone(t + d, 690, 0.04, { gain: 0.12, attack: 0.001 }); s.noise(t + d, 0.02, { f: 1800, q: 0.8, gain: 0.2 }); }); }, // somebody at the door
  flap(s, t) { [0, 0.09, 0.18].forEach((d, k) => s.noise(t + d, 0.1, { f: 520 + k * 60, f2: 1100, q: 1.1, gain: 0.42 - k * 0.07, attack: 0.03, pan: k * 0.35 - 0.35 })); }, // cloth in the wind
  tuck(s, t) { s.noise(t, 0.11, { f: 3000, f2: 1200, q: 1.1, gain: 0.24, attack: 0.02 }); tick(s, t + 0.1, { f: 294, gain: 0.3 }); }, // a ribbon slides between the pages
  card(s, t, dur, i = plain) { s.noise(t, 0.05, { f: 3400, q: 0.8, gain: 0.3, attack: 0.004, pan: -0.3 }); tick(s, t + 0.06, { f: 349 * own(i), gain: 0.26, pan: 0.2 }); }, // a playing card snaps down
  tune(s, t) { [[0, 392, -0.6], [0.075, 587, 0], [0.15, 466, 0.6]].forEach(([d, f, pan]) => { s.tone(t + d, f * 0.9, 0.09, { to: f, gain: 0.17, attack: 0.008, pan }); tick(s, t + d + 0.03, { f, gain: 0.12, pan }); }); }, // every knob to its own height
  connect(s, t) { s.tone(t, 988, 0.09, { gain: 0.14, attack: 0.005, pan: -0.6 }); s.tone(t + 0.08, 659, 0.09, { gain: 0.15, attack: 0.005, pan: 0.6 }); s.tone(t + 0.17, 988, 0.18, { gain: 0.13, attack: 0.005, pan: 0 }); s.tone(t + 0.17, 659, 0.18, { gain: 0.13, attack: 0.005, pan: 0 }); }, // one calls, the other answers, then both
  // ---- vehicles ----
  engine(s, t, dur, i = plain) {
    // The motor turns over and revs: one unbroken growl through the bonnet, twice if there is time.
    const revs = dur > 0.7 ? 2 : 1, d = Math.max(0.55, Math.min(1.2, dur)), low = 1 / Math.max(0.8, i.object.size ** 0.25);
    const f = revs === 2 ? [52, 74, 104, 66, 78, 122, 92, 60] : [52, 78, 118, 88, 58];
    s.voiced(t, d, { f: f.map((hz) => hz * low * 1.7), formants: [[150, 1.1, 0.7], [310, 1.5, 0.9], [820, 1.7, 0.5], [2300, 1.4, 0.16]], env: revs === 2 ? [0.2, 0.75, 1, 0.6, 0.8, 1, 0.6, 0] : [0.2, 0.8, 1, 0.7, 0], rough: 0.32, breath: 0.12, sub: 0.45, gain: 0.34 });
  },
  horn(s, t) {
    [0, 0.3].forEach((d) => [392, 494].forEach((f, k) => s.voiced(t + d, 0.24, { f: [f * 0.985, f, f, f], formants: [[620, 1.4, 0.8], [1500, 2, 0.5], [2900, 2, 0.2]], env: [0, 1, 0.95, 0.9, 0], gain: k ? 0.12 : 0.15 })));
  },
  "bike-bell"(s, t) {
    [0, 0.16].forEach((d) => { s.tone(t + d, 2100, 0.35, { gain: 0.16 }); s.tone(t + d, 2950, 0.25, { gain: 0.06 }); });
  },
  train(s, t, dur) {
    for (let i = 0; i < 4; i++) s.noise(t + i * 0.16, 0.1, { f: 900, q: 0.6, gain: 0.16, attack: 0.01 });
    s.tone(t + Math.min(0.7, dur), 698, 0.45, { gain: 0.14 }); s.tone(t + Math.min(0.7, dur), 880, 0.45, { gain: 0.1 });
  },
  siren(s, t) {
    s.voiced(t, 1, { f: [690, 900, 960, 760, 700, 900, 960, 760, 700], formants: [[850, 1.2, 0.9], [1900, 1.6, 0.35], [3400, 2, 0.12]], env: [0, 1, 1, 1, 1, 0.9, 0.7, 0], gain: 0.2 });
  },
  "ship-horn"(s, t) {
    [98, 147, 196].forEach((f, k) => s.voiced(t, 1.1, { f: [f * 0.97, f, f, f * 0.99], formants: [[210, 1.2, 1], [480, 1.5, 0.6], [1100, 1.6, 0.2]], env: [0, 0.9, 1, 1, 0.8, 0], gain: 0.17 / (1 + k * 0.6), breath: 0.05 }));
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
    // Keys bottoming out: a short low knock with a small bright edge, each a little different.
    for (let i = 0, n = Math.max(3, Math.min(6, Math.round(dur / 0.13))); i < n; i++) {
      const at = t + i * 0.095 + rnd(0, 0.03), f = rnd(270, 390), g = rnd(0.7, 1);
      s.tone(at, f, 0.05, { to: f * 0.8, gain: 0.2 * g, attack: 0.0015 }); s.tone(at, f * 5.3, 0.018, { gain: 0.06 * g, attack: 0.001 });
      s.noise(at, 0.014, { f: 3600, q: 1.1, gain: 0.1 * g });
    }
  },
  shutter(s, t) {
    // Mirror up, curtain across, mirror down: small metal and plastic, not hiss.
    [[0, 1, 1], [0.075, 0.82, 0.8]].forEach(([d, k, g]) => {
      s.tone(t + d, 1250 * k, 0.035, { gain: 0.14 * g, attack: 0.001 }); s.tone(t + d, 3150 * k, 0.02, { gain: 0.08 * g, attack: 0.001 }); s.tone(t + d, 210 * k, 0.05, { to: 150, gain: 0.2 * g, attack: 0.002 });
      s.noise(t + d, 0.02, { f: 4200 * k, q: 0.9, gain: 0.16 * g });
    });
    s.noise(t + 0.02, 0.05, { f: 5200, q: 1.4, gain: 0.05, attack: 0.012 });
  },
  "phone-ring"(s, t) {
    s.voiced(t, 0.42, { f: 1000, wave: "sine", formants: [[1100, 0.6, 1], [2400, 1, 0.3]], am: [21, 0.7], env: [0, 1, 1, 1, 0], gain: 0.16 });
    s.voiced(t, 0.42, { f: 1300, wave: "sine", formants: [[1400, 0.6, 1], [2700, 1, 0.3]], am: [21, 0.7], env: [0, 1, 1, 1, 0], gain: 0.12 });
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
    s.tone(b.t, 1900, 0.12, { gain: 0.16, ...at(b) }); s.tone(b.t + 0.08, 2850, 0.3, { gain: 0.16, ...at(b) });
  },
  sparkle(s, t) { for (let i = 0; i < 5; i++) s.tone(t + i * 0.06, rnd(2400, 4200), 0.18, { gain: 0.06 }); },
  success(s, t) { [587, 740, 1175].forEach((f, k) => mallet(s, t + k * 0.065, f, { d: k === 2 ? 0.2 : 0.1, gain: 0.17 + k * 0.02, pan: k * 0.35 - 0.35 })); }, // done, always the same three notes
  // ---- on-screen answers: short, soft and clearly different from each other ----
  add(s, t) { mallet(s, t, 587, { d: 0.12 }); mallet(s, t + 0.075, 880, { d: 0.24 }); }, // two steps up
  remove(s, t) { mallet(s, t, 784, { d: 0.12, gain: 0.18, to: 740 }); mallet(s, t + 0.085, 494, { d: 0.24, to: 466 }); }, // two steps down
  deny(s, t) { [0, 0.13].forEach((d) => s.voiced(t + d, 0.1, { f: [196, 185], formants: [[420, 1.2, 0.9], [1100, 1.6, 0.4], [2600, 2, 0.12]], env: [0, 1, 0.9, 0], gain: 0.24 })); }, // no, no
  alert(s, t) { [0, 0.1, 0.2].forEach((d, k) => { s.tone(t + d, k % 2 ? 740 : 988, 0.12, { gain: 0.2, attack: 0.005 }); s.tone(t + d, k % 2 ? 2220 : 2964, 0.06, { gain: 0.03, attack: 0.003 }); }); },
  query(s, t) { s.tone(t, 523, 0.1, { gain: 0.18, attack: 0.008 }); s.tone(t + 0.085, 622, 0.24, { to: 831, gain: 0.19, attack: 0.02 }); }, // the voice goes up: a question
  sent(s, t) { s.noise(t, 0.22, { f: 700, f2: 3200, q: 2.6, gain: 0.26, attack: 0.08 }); s.tone(t + 0.02, 392, 0.18, { to: 1175, gain: 0.13, attack: 0.03 }); s.tone(t + 0.17, 1568, 0.16, { gain: 0.09, attack: 0.003 }); }, // away it goes
  drop(s, t) { s.tone(t, 1175, 0.15, { to: 440, gain: 0.12, attack: 0.02 }); s.tone(t + 0.14, 294, 0.18, { to: 247, gain: 0.3, attack: 0.002 }); s.tone(t + 0.14, 880, 0.06, { gain: 0.08, attack: 0.001 }); }, // falls and lands
  // ---- nature ----
  thunder(s, t, dur) {
    s.noise(t, 0.08, { filter: "highpass", f: 1500, gain: 0.25 });
    s.noise(t + 0.05, Math.max(1, dur), { filter: "lowpass", f: 180, f2: 70, gain: 0.5, attack: 0.05 });
  },
  rain(s, t, dur) {
    const d = Math.max(0.8, dur);
    s.noise(t, d, { f: 3800, q: 0.5, gain: 0.05, attack: d * 0.35 });
    for (let k = 0; k < 18; k++) { const f = rnd(1500, 4200), at = t + rnd(0, d * 0.9); s.tone(at, f, rnd(0.02, 0.05), { to: f * 1.35, gain: rnd(0.02, 0.06), attack: 0.0015 }); }
  },
  wind(s, t, dur) { const d = Math.max(0.9, dur); s.noise(t, d, { f: 420, f2: 980, q: 3.5, gain: 0.42, attack: d * 0.4 }); s.noise(t + d * 0.15, d * 0.8, { f: 1250, f2: 760, q: 4, gain: 0.18, attack: d * 0.4 }); },
  rustle(s, t, dur, i = plain) {
    // Paper crackles, cloth brushes, leaves whisper, a plastic bag crinkles: the body decides (bodies.js).
    if (i.obj) return i.obj.rustle(t, Math.max(0.2, Math.min(0.75, dur * 0.6)));
    for (let k = 0; k < 7; k++) s.noise(t + k * rnd(0.03, 0.06), 0.05, { f: rnd(1800, 3600), q: 0.8, gain: 0.12 });
  },
  fire(s, t, dur) {
    const d = Math.max(0.7, dur);
    s.noise(t, d, { filter: "lowpass", f: 420, f2: 300, gain: 0.22, attack: d * 0.3 });
    s.noise(t, d, { f: 1500, q: 0.6, gain: 0.03, attack: d * 0.4 });
    for (let k = 0; k < 8; k++) { const f = rnd(700, 2600), at = t + rnd(0.03, d * 0.85); s.tone(at, f, rnd(0.008, 0.022), { to: f * 0.7, gain: rnd(0.08, 0.2), attack: 0.001 }); s.noise(at, 0.01, { f: f * 2, q: 1, gain: rnd(0.05, 0.12) }); }
  },
  water(s, t) {
    s.noise(t, 0.25, { f: 1400, f2: 500, q: 1.2, gain: 0.2 });
    for (let i = 0; i < 4; i++) s.tone(t + 0.1 + i * 0.07, rnd(500, 900), 0.06, { to: rnd(1200, 1800), gain: 0.08 });
  },
  bubble(s, t) { for (let i = 0; i < 4; i++) s.tone(t + i * 0.09, 400 + i * 150, 0.07, { to: 900 + i * 200, gain: 0.12 }); },
  steam(s, t, dur) { s.noise(t, Math.max(0.5, dur * 0.8), { filter: "highpass", f: 2500, f2: 5000, gain: 0.14, attack: 0.04 }); },
  ice(s, t, dur) { for (let i = 0, n = Math.max(6, Math.round(dur / 0.07)); i < n; i++) s.tone(t + i * rnd(0.05, 0.09), rnd(2500, 4200), 0.03, { gain: rnd(0.05, 0.1) }); },
  cheer(s, t, dur) {
    // A small crowd: several voices calling out, not one wall of noise.
    const d = Math.max(0.95, dur);
    for (let k = 0; k < 7; k++) {
      const f = [175, 220, 262, 330, 392, 440, 523][k] * rnd(0.96, 1.05), w = rnd(0, 0.16);
      s.voiced(t + w, d - w, { f: [f, f * 1.18, f * 1.22, f * 1.05], formants: [[rnd(680, 860), 4, 1], [rnd(1100, 1400), 5, 0.6], [rnd(2500, 2900), 6, 0.25]], env: [0, 0.9, 1, 0.7, 0], vib: [rnd(4.5, 6.5), 0.012], breath: 0.35, rough: 0.08, gain: 0.06, pan: (k - 3) * 0.26 });
    }
    s.noise(t, d, { f: 1700, q: 0.5, gain: 0.035, attack: d * 0.3 });
  },
  sizzle(s, t, dur) { s.noise(t, Math.max(0.6, dur), { filter: "highpass", f: 4000, gain: 0.12, attack: 0.05 }); },

  // ---- instruments ----
  brass(s, t, dur, i = plain) {
    // Trumpet, horn: the lips buzz, then the tone opens up; one blast per swing.
    beats(i, t, [0, 0.3], 2).forEach((b, k) => {
      const f = k ? 523 : 392;
      s.voiced(b.t, k ? 0.5 : 0.24, { f: [f * 0.965, f, f, f], formants: [[[600, 1250, 1300, 900], 1.3, 0.9], [[1300, 2500, 2600, 1700], 1.6, 0.45], [420, 1, 0.4], [4600, 1.2, 0.4]], env: [0, 1, 0.85, 0.75, 0], vib: k ? [5.4, 0.006] : null, gain: 0.26 * b.g, detune: 3, ...at(b) });
    });
  },
  reed(s, t, dur, i = plain) {
    // Accordion, harmonica, saxophone: two reeds a hair apart beat against each other, with some breath.
    const chord = choose(i.object.seed(), [[262, 330, 392], [294, 370, 440], [233, 294, 349]]), d = Math.max(0.45, Math.min(0.9, dur * 0.8));
    chord.forEach((f, k) => s.voiced(t + k * 0.03, d, { f, formants: [[820, 1.1, 0.8], [1900, 1.4, 0.4], [3300, 2, 0.12]], env: [0, 0.9, 1, 0.9, 0], detune: 8, breath: 0.05, gain: 0.12, pan: (k - 1) * 0.35 }));
  },
  flute(s, t, dur, i = plain) {
    const tune = choose(i.object.seed(), [[784, 988, 880, 1175], [880, 1047, 1319], [659, 784, 988, 784]]);
    tune.forEach((f, k) => { const w = k * 0.15; s.tone(t + w, f * 0.99, 0.2, { to: f, gain: 0.17, attack: 0.03 }); s.noise(t + w, 0.12, { f: f * 2, q: 3, gain: 0.05, attack: 0.02 }); });
  },
  bow(s, t, dur) {
    // Violin: hair pulled over a string, swelling, with a slow vibrato, on two notes.
    [[440, 0, 0.36], [659, 0.32, 0.6]].forEach(([f, w, d]) => s.voiced(t + w, d, { f: [f * 0.985, f, f, f], formants: [[290, 2, 0.5], [560, 2.2, 0.6], [1250, 2, 0.5], [2900, 2, 0.45], [5600, 1.2, 0.35]], env: [0, 0.6, 1, 0.8, 0], vib: [5.6, 0.007], breath: 0.06, detune: 2, gain: 0.24 }));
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
    // Drill, mixer: winds up, whines, runs down, in one breath.
    const f = 150 * i.object.size ** -0.4, d = Math.max(0.6, Math.min(1.2, dur));
    s.voiced(t, d, { f: [f * 0.5, f * 1.7, f * 2.1, f * 2.15, f * 1.6, f * 0.6], formants: [[430, 1.4, 0.7], [1150, 2, 0.55], [2700, 2, 0.28]], env: [0.2, 0.9, 1, 1, 0.7, 0], rough: 0.1, breath: 0.1, gain: 0.22 });
    s.voiced(t, d, { f: [f * 3, f * 10, f * 12.4, f * 12.6, f * 9, f * 3.5], wave: "sine", formants: [[2200, 0.7, 1]], env: [0, 0.6, 1, 1, 0.5, 0], gain: 0.05 });
  },
  // ---- creatures & toys ----
  squeak(s, t, dur, i = plain) {
    // A hinge creaks low and rough, a toy or wet glass squeaks high and clean.
    const next = i.object.seed(), rough = { wood: 1, metal: 1, leather: 1, stone: 1 }[i.object.body], f = (rough ? 420 : 950) * i.object.size ** -0.3 * (0.85 + 0.3 * next());
    if (rough) { // stick and slip: one creak that catches many times
      const catches = choose(next, [24, 31, 38]), up = choose(next, [1.5, 1.9, 0.7]);
      s.voiced(t, 0.4, { f: [f, f * up ** 0.4, f * up ** 0.7, f * up], formants: [[f * 2.1, 4, 0.8], [f * 4.3, 5, 0.6], [3100, 3, 0.2]], env: [0, 0.7, 1, 0.8, 0], am: [catches, 0.85], rough: 0.15, gain: 0.17 });
      return;
    }
    s.tone(t, f, 0.12, { to: f * 2, gain: 0.2 }); s.tone(t + 0.14, f * 1.8, 0.1, { to: f * choose(next, [1.15, 1.5, 2.3]), gain: 0.14 });
  },
  chirp(s, t) { [0, 0.12, 0.22].forEach((d, k) => { s.tone(t + d, 2500 + k * 120, 0.075, { to: 4100, gain: 0.12, attack: 0.008 }); s.tone(t + d + 0.05, 3900, 0.05, { to: 3000, gain: 0.05, attack: 0.008 }); }); },
  heartbeat(s, t) { [0, 0.18].forEach((d, i) => { s.tone(t + d, 120, 0.16, { to: 76, gain: i ? 0.42 : 0.55, attack: 0.008 }); s.tone(t + d, 236, 0.09, { to: 150, gain: i ? 0.1 : 0.14, attack: 0.006 }); }); },
  boing(s, t, dur, i = plain) {
    // A spring: how low, how far it bends and how it wobbles out depend on the thing that bounces.
    const next = i.object.seed(), f = 180 * i.object.size ** -0.45 * (0.8 + 0.4 * next()), bend = choose(next, [2.2, 2.8, 3.5]), wob = choose(next, [2, 3, 4]);
    s.tone(t, f, 0.3, { to: f * bend, type: "triangle", gain: 0.18 });
    for (let k = 0; k < wob; k++) s.tone(t + 0.2 + k * 0.075, f * bend * (k % 2 ? 0.82 : 1), 0.08, { to: f * bend * (k % 2 ? 1 : 0.82), type: "triangle", gain: 0.09 * 0.65 ** k });
  },
  whistle(s, t) { s.voiced(t, 0.42, { f: [2500, 2850, 2880, 2820], wave: "sine", formants: [[2850, 0.8, 1]], am: [30, 0.6], vib: [30, 0.012], breath: 0.12, env: [0, 1, 1, 0.9, 0], gain: 0.16 }); },
  // ---- animal calls ----
  // Each has its own throat (throat.js): how long it is, how the mouth moves, how rough the folds are.
  meow(s, t) { // m-i-a-o-w: the mouth opens wide, then closes to a round "oo"
    s.voiced(t, 0.78, { tube: 8.5, f: [520, 660, 760, 740, 670, 560, 440], mouth: [[430, 800, 1350, 1300, 1000, 700, 480], [2900, 2900, 2450, 2000, 1550, 1200, 950]], env: [0, 0.6, 1, 0.95, 0.75, 0.4, 0], breath: 0.1, tight: 0.55, vib: [5.5, 0.012], gain: 0.3 });
  },
  woof(s, t, dur, i = plain) { // two barks: the jaw drops, the pitch jumps up and falls
    const k = bySize(i, 1, 0.3);
    [[0, 0.21, 1], [0.27, 0.18, 0.93]].forEach(([d, l, h]) => s.voiced(t + d, l, { tube: 17 / k, f: [230, 430, 400, 300, 210, 150].map((f) => f * k * h), mouth: [[420, 900, 860, 640, 460, 380], [1100, 1650, 1500, 1200, 1000, 900]], env: [0.4, 1, 0.85, 0.45, 0.16, 0], breath: 0.35, rough: 0.4, split: 0.35, tight: 0.75, gain: h * 0.38 }));
  },
  howl(s, t) { // wolf: climbs, holds, sinks
    s.voiced(t, 1.5, { tube: 20, f: [270, 440, 590, 610, 600, 560, 450, 330], mouth: [[380, 560, 640, 640, 630, 600, 500, 400], [900, 1000, 1100, 1100, 1080, 1000, 900, 800]], env: [0, 0.6, 0.9, 1, 0.95, 0.75, 0.4, 0], breath: 0.1, tight: 0.35, vib: [5, 0.012], gain: 0.3 });
  },
  roar(s, t, dur, i = plain) { // lion: "rawr", the jaw drops wide and shuts again. Folds that rattle this low sound like an engine, so they stay smooth and the air is loud
    if (i.sample) return s.voiced(t, seconds(i.sample), { sample: i.sample, gain: 0.28 });
    const k = bySize(i, 3.4, 0.15);
    s.voiced(t, 1, { tube: 19 / k, f: [190, 270, 345, 350, 320, 260, 190].map((f) => f * k), mouth: [[380, 620, 920, 930, 780, 540, 380], [980, 1150, 1400, 1380, 1180, 920, 820]], env: [0, 0.75, 1, 0.97, 0.8, 0.42, 0], breath: 0.4, rough: 0.1, split: 0.12, tight: 0.5, gain: 0.34 });
  },
  growl(s, t, dur, i = plain) { // bear: a shorter, lower "hrrm" through a half-open mouth
    const k = bySize(i, 4, 0.18);
    s.voiced(t, 0.8, { tube: 24 / k, f: [150, 195, 215, 190, 140].map((f) => f * k), mouth: [[340, 480, 580, 480, 340], [900, 1050, 1150, 1000, 860]], env: [0, 0.85, 1, 0.75, 0], breath: 0.5, rough: 0.14, split: 0.12, tight: 0.5, gain: 0.34 });
  },
  arr(s, t) { // a pirate
    s.voiced(t, 0.75, { tube: 17.5, f: [120, 150, 142, 125, 108, 95], mouth: [[650, 780, 760, 620, 520, 460], [1150, 1200, 1250, 1350, 1400, 1380]], env: [0, 1, 0.95, 0.85, 0.5, 0], breath: 0.15, rough: 0.3, split: 0.3, tight: 0.7, gain: 0.36 });
  },
  moo(s, t) { // cow: lips shut on the "m", then open
    s.voiced(t, 1.2, { tube: 45, f: [104, 128, 150, 158, 154, 140, 112], mouth: [[220, 280, 480, 540, 510, 400, 260], [650, 740, 900, 960, 920, 800, 660]], env: [0, 0.55, 0.95, 1, 0.9, 0.6, 0], breath: 0.12, rough: 0.1, split: 0.15, tight: 0.65, vib: [4.5, 0.008], gain: 0.31 });
  },
  baa(s, t) { // sheep: a slow shake in the voice
    s.voiced(t, 0.8, { tube: 20, f: [225, 262, 258, 246, 232, 205], mouth: [[560, 820, 860, 820, 760, 620], [1500, 1650, 1700, 1680, 1600, 1500]], env: [0, 1, 0.95, 0.85, 0.6, 0], breath: 0.14, rough: 0.12, tight: 0.75, am: [8.5, 0.55], vib: [8.5, 0.028], gain: 0.34 });
  },
  bleat(s, t) { // goat: higher, faster and more nasal than a sheep
    s.voiced(t, 0.62, { tube: 14, f: [340, 420, 410, 385, 330], mouth: [[700, 1020, 1050, 980, 800], [1900, 2200, 2250, 2150, 1950]], env: [0, 1, 0.9, 0.7, 0], breath: 0.12, rough: 0.12, tight: 0.85, am: [14, 0.6], vib: [14, 0.035], gain: 0.3 });
  },
  oink(s, t) { // pig: two wet snorts, the second lifts
    [[0, 0.17, 1], [0.23, 0.22, 1.25]].forEach(([d, l, h]) => s.voiced(t + d, l, { tube: 21, f: [130 * h, 190 * h, 235 * h, 170 * h], mouth: [[430, 620, 780, 520], [1200, 1600, 1950, 1400]], env: [0.2, 1, 0.8, 0], breath: 0.6, rough: 0.7, split: 0.5, tight: 0.8, gain: 0.28 }));
  },
  neigh(s, t) { // horse: a high whinny that shakes its way down
    s.voiced(t, 1.05, { tube: 34, f: [560, 1020, 1080, 960, 820, 640, 460, 340], mouth: [[750, 1080, 1150, 1050, 950, 800, 640, 500], [1700, 2100, 2200, 2050, 1850, 1600, 1400, 1250]], env: [0, 0.9, 1, 0.9, 0.8, 0.6, 0.35, 0], breath: 0.22, rough: 0.18, split: 0.25, tight: 0.7, vib: [10.5, 0.065], am: [10.5, 0.45], gain: 0.3 });
  },
  quack(s, t) { // duck: short, tight and nasal
    [[0, 1], [0.25, 0.92]].forEach(([d, h]) => s.voiced(t + d, 0.19, { tube: 12, f: [250, 305, 280, 245, 205].map((f) => f * h), mouth: [[900, 1250, 1180, 1020, 850], [2300, 2600, 2500, 2400, 2200]], env: [0.3, 1, 0.9, 0.6, 0], breath: 0.12, rough: 0.2, split: 0.3, tight: 1, gain: h * 0.26 }));
  },
  cluck(s, t) { // hen: buk, buk, buk, ba-gawk
    [0, 0.14, 0.28, 0.5].forEach((d, k) => s.voiced(t + d, k === 3 ? 0.34 : 0.07, { tube: 9, f: k === 3 ? [430, 520, 820, 900, 700, 520] : [430, 560, 400], mouth: k === 3 ? [[800, 1000, 1500, 1550, 1250, 950], [2500, 2700, 3000, 3000, 2800, 2500]] : [950, 2500], env: k === 3 ? [0, 0.5, 1, 0.95, 0.5, 0] : [0.4, 1, 0], breath: 0.14, rough: 0.2, tight: 0.8, gain: k === 3 ? 0.32 : 0.24 }));
  },
  croak(s, t) { // frog: rib-bit, rib-bit, each a quick run of pops
    [0, 0.29].forEach((d) => s.voiced(t + d, 0.22, { tube: 8, f: [150, 170, 230, 260], mouth: [[620, 700, 1150, 1300], [1700, 1900, 2500, 2700]], env: [0.2, 0.9, 1, 0], breath: 0.1, split: 0.4, tight: 1, am: [38, 0.85], gain: 0.3 }));
  },
  trumpet(s, t) { // elephant: air blasted through the trunk
    s.voiced(t, 0.95, { tube: 30, f: [310, 520, 660, 690, 640, 480], mouth: [[700, 980, 1200, 1200, 1100, 850], [1600, 2000, 2300, 2300, 2150, 1800]], env: [0, 0.85, 1, 0.95, 0.75, 0], breath: 0.25, rough: 0.35, split: 0.45, tight: 1, vib: [7, 0.02], gain: 0.25 });
  },
  hoot(s, t) { [[0, 0.2], [0.32, 0.42]].forEach(([d, l]) => s.voiced(t + d, l, { f: [350, 405, 395, 350], wave: "sine", formants: [[420, 1.2, 1], [900, 2, 0.25]], env: [0, 0.8, 1, 0.6, 0], breath: 0.1, gain: 0.3 })); }, // owl: hoo hoooo
  buzz(s, t, dur) { const d = Math.max(0.5, dur * 0.85); s.voiced(t, d, { f: [205, 235, 215, 245, 220], formants: [[420, 1.4, 0.7], [1150, 2, 0.6], [3100, 2.5, 0.25]], env: [0, 0.8, 1, 0.8, 0], vib: [7, 0.02], rough: 0.08, detune: 14, gain: 0.17 }); },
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
    s.noise(t, d * 1.15, { f, f2: f * 3.2, q: 2 + q * 0.4, gain: 0.3, attack: d * 0.38 });
    s.noise(t + d * 0.12, d, { f: f * 2.6, f2: f * 5.4, q: 2.2, gain: 0.1, attack: d * 0.35 });
    s.tone(t, f * 0.32, d, { to: f * 0.62, gain: 0.05, attack: d * 0.4 }); // the body of the air
  },
};

// Sounds of the motion, not of the thing itself: its material is heard under them when it lands.
export const LAYERED = new Set(["swoosh", "boing", "squeak", "squish", "pop", "crunch", "rasp", "sparkle", "water", "steam"]);

// The signs and answers: always exactly the same, whatever the icon is called, so a meaning can be learned.
export const EXACT = new Set(["touch", "key", "erase", "pair", "same", "clash", "split", "updown", "near", "grow", "shrink", "count", "rows", "dots", "loop", "rise", "fall", "glide", "step", "stepup", "stepdown", "corners", "round", "stamp", "swipe", "play", "pause", "halt", "ping", "look", "write", "signal", "level", "off", "cog", "latch", "vibrate", "zap", "charge", "clasp", "success", "add", "remove", "deny", "alert", "query", "sent", "drop", "coin", "checks", "leapup", "leapdown", "leap", "sup", "sub", "root", "percent", "hash", "greater", "lesser", "countdown", "swap", "endless", "merge", "nudge", "depart", "arrive", "bend", "uturn", "on", "rec", "glow", "greet", "turn", "knock", "flap", "tuck", "card", "tune", "connect", "greek", "twirl", "tie", "dashes", "drip", "view", "spread"]);

export const presetNames = Object.keys(presets);
