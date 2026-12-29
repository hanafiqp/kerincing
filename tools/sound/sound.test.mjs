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
