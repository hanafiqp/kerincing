// node --test tools/sound/sound.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { placed, objectOf } from "../../studio/bodies.js";
globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
const { Voice } = await import("../../studio/audio.js");
const { presets } = await import("../../studio/sounds.js");

const heard = () => { const ev = []; return { ev, tone: (t, f, d, p) => ev.push({ t, ...p }), noise: (t, f, p) => ev.push({ t, ...p }), voiced: (t, d, p) => ev.push({ t, ...p }) }; };

test("a named sound lands when the part lands, whatever the icon's tempo", () => {
  for (const name of ["bank", "slot-machine", "cutting-board", "bell", "door"]) {
    const s = heard(), hits = [{ t: 0.3, x: 0, hit: true, gain: 1 }, { t: 0.9, x: 0, hit: true, gain: 1 }];
    const p = placed(s, "clink", objectOf({ name, body: "metal", size: 1 }), hits, 0, 1);
    for (const h of p.hits) p.tone(h.t, 440, 0.1);
    s.ev.forEach((e, i) => assert.ok(Math.abs(e.t - hits[i].t) < 0.001, `${name}: ${e.t} instead of ${hits[i].t}`));
  }
});
test("a sound that says where it is stays there", () => {
  const s = heard(), p = placed(s, "strum", objectOf({ name: "guitar" }), [], 0, 1);
  p.tone(0, 440, 0.3, { pan: -0.6 });
  assert.equal(s.ev[0].panTo, -0.6);
});
test("a long hiss cannot run out of noise", () => {
  // A stand-in for the browser's audio: every node answers any call, and sources are kept.
  const sources = [];
  const node = (keep) => { const own = {}; return new Proxy(function () {}, { get: (_, k) => (k in own ? own[k] : k === Symbol.toPrimitive ? () => 0 : (own[k] = node())), set: (_, k, v) => { own[k] = v; return true; }, apply: () => keep ?? node() }); };
  const c = new Proxy({ currentTime: 0, sampleRate: 48000 }, { get: (o, k) => (k in o ? o[k] : k === "createBufferSource" ? () => { const n = { connect: () => node(), start() {}, stop() {}, playbackRate: node() }; sources.push(n); return n; } : () => node()) });
  const tone = { pitch: 1, gain: 1, attack: 1, decay: 1, room: 0 };
  new Voice(0, { c, input: node(), noise: { duration: 3 }, waves: {}, scope: node() }, tone).noise(0, 3.5, { f: 800 });
  assert.ok(sources.length && sources.every((s) => s.loop), "3.5 s of hiss from 3 s of noise must loop");
});

// How much of a sound lies above a pitch, 0..1.
const above = (x, hz, rate) => {
  let low = 0, low2 = 0, top = 0, all = 0;
  const k = 1 - Math.exp((-2 * Math.PI * hz) / rate);
  for (const v of x) { low += (v - low) * k; low2 += (low - low2) * k; top += (v - low2) ** 2; all += v * v; }
  return top / all;
};
test("animals do not sound as if a hand covers the microphone", async () => {
  const { throat } = await import("../../studio/throat.js");
  let seed = 7;
  const dice = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const name of ["meow", "woof", "roar", "growl", "howl", "arr", "moo", "baa", "bleat", "oink", "neigh", "quack", "cluck", "croak", "trumpet"]) {
    const calls = [];
    presets[name]({ voiced: (t, d, p) => calls.push([d, p]), tone() {}, noise() {} }, 0, 1, { object: { size: 1, seed: () => () => 0.5 }, hits: [] });
    for (const [d, p] of calls) {
      assert.ok(p.mouth, `${name} does not use the throat`);
      const x = throat(44100, d, p, dice), peak = Math.max(...x.map(Math.abs));
      assert.ok(x.every(Number.isFinite) && peak > 0.1 && peak < 3, `${name}: peak ${peak}`);
      assert.equal(Math.abs(x[0]) + Math.abs(x.at(-1)), 0, `${name} clicks at an end`);
      const chip = throat(44100, d, { ...p, square: true }, dice); // the arcade tone
      assert.ok(chip.every(Number.isFinite) && Math.max(...chip.map(Math.abs)) > 0.1, `${name}: arcade`);
      assert.ok(above(x, 3000, 44100) > 0.02, `${name}: too little above 3 kHz (${above(x, 3000, 44100).toFixed(4)})`);
    }
  }
});

// A stand-in for the browser's audio that keeps every source it makes.
const desk = () => {
  const sources = [], node = () => { const own = {}; return new Proxy(function () {}, { get: (_, k) => (k in own ? own[k] : k === Symbol.toPrimitive ? () => 0 : (own[k] = node())), set: (_, k, v) => { own[k] = v; return true; }, apply: () => node() }); };
  const make = { createBufferSource: () => { const n = { connect: (to) => to, playbackRate: {}, start(t) { n.at = t; }, stop(t) { n.stopped = t; } }; sources.push(n); return n; }, createBuffer: (_, length, rate) => ({ length, rate, copyToChannel(x) { this.x = x; } }) };
  const c = new Proxy({ currentTime: 0, sampleRate: 48000 }, { get: (o, k) => (k in o ? o[k] : make[k] ?? (() => node())) });
  return { sources, to: { c, input: node(), noise: {}, waves: {}, scope: node() } };
};
test("the lion plays its recording, other roars are made", async () => {
  const { runMotion } = await import("../../studio/verbs.js"), { unpack } = await import("../../studio/sample.js"), { PACKS } = await import("../../studio/audio.js");
  const icon = async (name) => (await import(`../../studio/icons/${name}.js`)).default;
  const lion = await icon("lion"), x = unpack(lion.sample), len = x.length / lion.sample.rate;
  assert.ok(len > 1.5 && len < 3, `${len} s`);
  assert.ok(x.every((v) => v >= -1 && v <= 1) && Math.max(...x) > 0.5);
  assert.ok(Math.abs(x[0]) < 0.01 && Math.abs(x.at(-1)) < 0.01, "clicks at an end");
  assert.ok(x.slice(0, lion.sample.rate * 0.06).some((v) => Math.abs(v) > 0.1), "late after the press");

  const play = (i, pack) => { const d = desk(), v = new Voice(0, d.to, PACKS[pack]); runMotion({ part: () => null, anim() {}, sound: v }, i.motion, i); return { ...d, v }; };
  for (const pack of Object.keys(PACKS)) {
    const { sources, v } = play(lion, pack);
    assert.equal(sources.length, 1, pack);
    assert.equal(sources[0].buffer.length, x.length);
    assert.ok(sources[0].buffer.x.every(Number.isFinite) && sources[0].playbackRate.value > 0.7 && sources[0].playbackRate.value < 1.3, pack);
    assert.ok(v.end - v.t0 >= len / 1.3, `${pack}: ends too soon`);
    v.stop(); // pressed again
    assert.ok(sources[0].stopped < 0.1, `${pack}: rings on after a new press`);
  }
  for (const name of ["tiger", "dragon", "zodiac-leo"]) { const i = await icon(name); assert.ok(!i.sample && play(i, "crisp").sources.every((s) => s.buffer.length !== x.length), name); }
});

// Every note an icon really plays, in the given tone.
const notesOf = async (icon, pack) => {
  const { runIcon } = await import("../../studio/verbs.js"), v = new Voice(0, desk().to, pack), notes = [], tone = v.tone;
  v.tone = function (sec, f, dur, p = {}) { notes.push({ sec, hz: f * pack.pitch, to: p.to * pack.pitch, dur, gain: p.gain ?? 0.4 }); return tone.call(this, sec, f, dur, p); };
  runIcon({ part: () => null, anim() {}, sound: v }, icon);
  return notes;
};
const isThump = (n) => Math.abs(n.hz - 98) < 0.01 && Math.abs(n.to - 82) < 0.01 && n.gain > 0.03 && n.dur === 0.09;
test("a sign has one low thump, under its first clear note; a thing has none", async () => {
  const { PACKS } = await import("../../studio/audio.js"), { isSign } = await import("../../studio/bodies.js"), { readdirSync } = await import("node:fs");
  const dir = new URL("../../studio/icons/", import.meta.url);
  const without = new Set(); // sounds of Basic signs that get no thump
  let signs = 0;
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".js") || f === "index.js" || f === "kit.js") continue;
    const icon = (await import(new URL(f, dir))).default, notes = await notesOf(icon, PACKS.crisp), low = notes.filter(isThump);
    if (!isSign(icon.group)) { assert.equal(low.length, 0, `${icon.name} is a thing`); continue; }
    const clear = notes.filter((n) => n.hz > 240 && n.gain >= 0.07 && n.dur >= 0.04);
    assert.equal(low.length, clear.length ? 1 : 0, icon.name);
    if (!low.length && icon.group.startsWith("Basic")) for (const m of icon.motion) if (m.sfx && !["none", "touch"].includes(m.sfx)) without.add(m.sfx);
    if (low.length) { signs++; assert.equal(low[0].sec, Math.min(...clear.map((n) => n.sec)), `${icon.name}: the thump is late`); }
  }
  assert.ok(signs > 500, `${signs} signs with a thump`);
  // Only air, or low already. A sound that joins this list has lost its weight by accident.
  assert.deepEqual([...without].sort(), "clink crunch deny erase flap heartbeat look motor phone-ring rattle shutter sparkle stamp swipe vibrate write".split(" "));
  const plus = (await import("../../studio/icons/plus.js")).default;
  for (const [name, p] of Object.entries(PACKS)) assert.equal((await notesOf(plus, p)).filter(isThump).length, p.body ? 1 : 0, name);
  // One key goes down: the weight is under the press, not under the release.
  assert.deepEqual((await notesOf({ name: "k", group: "Basics", motion: [{ verb: "press", part: "x", sfx: "key" }] }, PACKS.crisp)).filter(isThump).map((n) => n.sec), [0]);
  const own = { name: "own", group: "Basics", play: ({ sound }) => sound.tone(0.1, 500, 0.2, { gain: 0.2 }) }; // one with a play() of its own
  assert.deepEqual((await notesOf(own, PACKS.crisp)).filter(isThump).map((n) => n.sec), [0.1]);
});
test("the desk adds no late copies: they carve holes in a sound and make it nasal", async () => {
  const { render } = await import("../../studio/audio.js"), made = [];
  const node = () => { const own = {}; return new Proxy(function () {}, { get: (_, k) => (k in own ? own[k] : k === Symbol.toPrimitive ? () => 0 : (own[k] = node())), set: (_, k, v) => { own[k] = v; return true; }, apply: () => node() }); };
  const buffer = (_, length) => ({ length, getChannelData: () => new Float32Array(length) }), before = globalThis.OfflineAudioContext;
  globalThis.OfflineAudioContext = function () { return new Proxy({ currentTime: 0, sampleRate: 8000 }, { get: (o, k) => (k in o ? o[k] : k === "createBuffer" ? buffer : () => { made.push(k); return node(); }) }); };
  try { render(() => {}, { tone: "crisp" }); } finally { globalThis.OfflineAudioContext = before; }
  assert.ok(made.includes("createDynamicsCompressor"));
  assert.ok(!made.includes("createDelay"), "the desk delays the sound");
});
// An unknown name is silent: the player falls back to the verb's own sound, or to none.
test("every sound an icon asks for exists", async () => {
  const { all } = await import("../../studio/icons/index.js"), { verbs } = await import("../../studio/verbs.js");
  const wrong = all.flatMap((i) => (i.motion ?? []).flatMap((m) => [verbs[m.verb] ? [] : `${i.name}: verb ${m.verb}`, m.sfx == null || presets[m.sfx] ? [] : `${i.name}: ${m.sfx}`].flat()));
  assert.deepEqual(wrong, []);
});
