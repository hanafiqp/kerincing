// node --test tools/sound/scheme.test.mjs    The sound scheme (scheme.mjs), checked on every icon.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { CREATURES, FOR_SIGNS, OWN, SOUNDS, STEPS, THINGS } from "./scheme.mjs";
import { isSign, timeFor } from "../../studio/bodies.js";
import { EXACT, presets } from "../../studio/sounds.js";
globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
const { runIcon } = await import("../../studio/verbs.js"), { PACKS } = await import("../../studio/audio.js"), { PRESS } = await import("../../studio/player.js");

const dir = new URL("../../studio/icons/", import.meta.url), icons = {};
for (const f of readdirSync(dir)) if (f.endsWith(".js") && f !== "index.js" && f !== "kit.js") { const i = (await import(new URL(f, dir))).default; icons[i.name] = i; }
const sounds = (name) => (icons[name].motion ?? []).map((m) => m.sfx).filter((s) => s && s !== "none");
// Everything an icon does: when each part starts and stops moving, and every sound with its time.
// tone: how much longer that tone lets a note and a hiss ring (audio.js).
function played(icon, tone = PACKS.crisp) {
  let moves = 0, rings = 0, faded = Infinity;
  const heard = [], long = { tone: tone.decay, noise: Math.sqrt(tone.decay), voiced: 1 }, note = (kind) => (t, a, b) => { const d = (kind === "tone" ? b : a) * long[kind]; rings = Math.max(rings, t + d); heard.push([kind, +t.toFixed(3), kind === "tone" ? Math.round(a) : 0]); };
  const end = runIcon({ part: () => null, anim: (_, __, o) => { moves = Math.max(moves, (o.delay ?? 0) + (o.duration ?? 0)); }, sound: { fade: (_, to) => { faded = to; }, pack: tone, tone: note("tone"), noise: note("noise"), voiced: note("voiced") } }, icon);
  return { moves, rings: Math.min(rings, faded) * 1000, end, heard };
}

test("every icon is quick: it waits less, and moves at most a quarter faster", () => {
  const slow = [];
  for (const i of Object.values(icons)) {
    const p = played(i), most = timeFor(i);
    assert.ok(p.moves <= p.end + 1, `${i.name} still moves after ${Math.round(p.end)} ms`);
    assert.ok(p.end <= most * 1.7, `${i.name} takes ${Math.round(p.end)} ms, should take ${most}`);
    if (p.end > most + 1) slow.push(i.name);
    if (!i.sample) assert.ok(p.rings <= Math.max(p.end, most) + 500, `${i.name} sounds ${Math.round(p.rings)} ms`);
  }
  assert.ok(slow.length < 250, `${slow.length} icons are over their time`);
  assert.ok(PRESS.duration <= 1000, `the press itself takes ${PRESS.duration} ms`);
  assert.ok(Object.values(icons).filter((i) => i.time).length <= 3, "a time of its own is for a rare icon");
});
test("a sound is never played faster to fit", () => {
  // A swoosh inside a long icon keeps the length it has in a short one.
  const swoosh = (hold) => { const ds = []; runIcon({ part: () => null, anim() {}, sound: { tone() {}, voiced() {}, noise: (_, d) => ds.push(+d.toFixed(3)), fade() {} } }, { name: "a", group: "Basics", motion: [{ verb: "slide", part: "x", by: [4, 0], hold, material: "whoosh" }] }); return ds; };
  assert.deepEqual(swoosh(3000), swoosh(60));
});
test("a pressed icon answers at once", () => {
  const late = Object.values(icons).filter((i) => { const h = played(i).heard; return h.length && Math.min(...h.map((e) => e[1])) > 0.2; }).map((i) => i.name);
  assert.deepEqual(late, []);
});
test("an animal is heard only where the animal is", () => {
  for (const i of Object.values(icons)) for (const s of sounds(i.name)) if (CREATURES[s]) assert.ok(CREATURES[s].split(" ").includes(i.name), `${i.name} sounds like ${s}`);
});
test("the icons sound as the table says", () => {
  for (const [name, want] of Object.entries(SOUNDS)) { assert.ok(icons[name], `no icon ${name}`); assert.ok(presets[want], `no sound ${want}`); assert.deepEqual(sounds(name), [want], name); }
  for (const [name, want] of Object.entries(STEPS)) assert.deepEqual(sounds(name), want, name);
});
test("basic signs use the sounds made for signs", () => {
  for (const s of FOR_SIGNS) assert.ok(presets[s], `no sound ${s}`);
  for (const i of Object.values(icons)) if (i.group.startsWith("Basic")) for (const s of sounds(i.name)) assert.ok(FOR_SIGNS.has(s), `${i.name} (${i.group}) sounds like ${s}`);
});
test("the other signs too, unless they show a real thing", () => {
  // Quiet by its own setting, or a sound made for signs. A letter rings its own note; Interface has bins, locks and hearts.
  const made = (m) => (m.sfx ? FOR_SIGNS.has(m.sfx) : m.verb === "slide" ? m.material === "none" : ["ring", "light", "pop"].includes(m.verb) && m.tone === "none");
  const other = Object.values(icons).filter((i) => isSign(i.group) && !i.group.startsWith("Basic") && !["Letters", "Interface"].includes(i.group) && !OWN.has(i.name));
  assert.deepEqual(other.filter((i) => !i.motion.every(made)).map((i) => `${i.name}: ${i.motion.map((m) => m.sfx ?? m.verb)}`), []);
  for (const n of OWN) assert.ok(icons[n], n);
});
test("family members sound alike, opposites do not", () => {
  const heard = (n) => JSON.stringify(played(icons[n]).heard), same = (...names) => { for (const n of names) assert.deepEqual(sounds(n), sounds(names[0]), `${n} and ${names[0]}`); };
  same("align-left", "align-center", "align-right", "align-justify");
  same("hash-tag", "hash-square", "hash-circle"); same("code-slash", "code-square", "code-circle"); same("move-drag", "move-circle");
  for (const [a, b] of [["undo", "redo"], ["rotate-left", "rotate-right"], ["panel-left-open", "panel-left-close"], ["zoom-in", "zoom-out"], ["toggle-on", "toggle-off"], ["bring-to-front", "send-to-back"], ["chart-up", "chart-down"]]) assert.notEqual(heard(a), heard(b), `${a} and ${b}`);
});
test("in Basic, signs that mean something else share no sound", () => {
  // Not one note more or less: none of the sounds of the one is in the other.
  const apart = (...names) => names.forEach((a, k) => names.slice(k + 1).forEach((b) => assert.ok(!sounds(a).some((s) => sounds(b).includes(s)), `${a} and ${b} both sound like ${sounds(a)}`)));
  apart("check", "check-double"); apart("chevron-up", "chevrons-up"); apart("chevron-down", "chevrons-down"); apart("chevron-left", "chevrons-left");
  apart("info-square", "record-square", "user-square", "bulb"); apart("key-square", "lock-square", "arrows-merge", "ampersand"); apart("power", "battery-charging");
  apart("chevron-up", "superscript"); apart("chevron-down", "subscript", "square-root", "bookmark"); apart("refresh", "infinity", "pi", "circle-dashed"); apart("search", "move-horizontal");
  apart("sort", "plus-minus"); apart("sort-ascending", "sort-descending"); apart("sigma", "hash-square"); apart("percent", "quote"); apart("wifi", "bluetooth"); apart("home-square", "circle"); apart("flag", "mail-square"); apart("star", "asterisk");
  apart("greater-than", "arrows-out"); apart("less-than", "arrows-in"); apart("arrow-down", "arrow-down-to-dot", "arrow-down-from-line", "corner-left-down", "u-turn-down", "teardrop");
});
test("arrows and shapes that share a sound still have their own notes", () => {
  const heard = (n) => JSON.stringify(played(icons[n]).heard), differ = (...names) => assert.equal(new Set(names.map(heard)).size, names.length, names.join(" "));
  differ("arrow-up-from-line", "arrow-down-from-line", "arrow-left-from-line"); differ("arrow-down-to-dot", "arrow-left-to-line"); differ("u-turn-up", "u-turn-down", "u-turn-left");
  differ("corner-left-up", "corner-left-down", "corner-down-left", "corner-up-right"); differ("square", "triangle", "pentagon", "hexagon", "octagon");
  const shapes = ["square", "rectangle", "rectangle-vertical", "rhombus", "trapezoid", "parallelogram", "square-dashed", "cube"]; assert.ok(new Set(shapes.map(heard)).size >= 5, "four corners, one note");
});
test("a sign has one length and one pitch, short, on every icon", () => {
  for (const s of EXACT) {
    let end = 0;
    const note = (t, d) => { end = Math.max(end, t + d); };
    presets[s]({ tone: (t, _, d) => note(t, d), noise: note, voiced: note }, 0, 0.6);
    assert.ok(end > 0.03 && end <= 0.4, `${s} lasts ${end.toFixed(2)} s`);
  }
});
test("same meaning, same sound; another meaning, another sound", () => {
  const of = (n) => JSON.stringify(sounds(n));
  for (const sign of ["plus", "minus", "x", "check", "equal", "divide", "slash", "more", "percent"]) for (const on of ["square", "circle"]) if (icons[sign] && icons[`${sign}-${on}`]) assert.equal(of(`${sign}-${on}`), of(sign), `${sign} on a ${on}`);
  // The notes themselves, not only the name of the sound. Sparkles fall as they like; a letter or digit keeps its own note.
  const notes = (n) => [...new Set(played(icons[n]).heard.filter((e) => e[0] === "tone").map((e) => e[2]))].sort((x, y) => x - y);
  let pairs = 0;
  for (const name of Object.keys(icons)) {
    const m = name.match(/^(.+)-(square|circle)$/), bare = m && [m[1], `${m[1]}-sign`].find((n) => icons[n]);
    if (!bare || name.startsWith("message") || THINGS.has(bare)) continue;
    pairs++;
    if (/^(letter|number)-/.test(name)) { const own = Math.max(...icons[bare].motion.map((s) => s.pitch)); assert.ok(own > 0 && notes(name).includes(own) && notes(bare).includes(own), `${name} has another note than ${bare}`); } else {
      assert.equal(sounds(name).join(), sounds(bare).join(), `${name} and ${bare}`);
      if (!sounds(bare).some((s) => ["sparkle", "rustle"].includes(s))) assert.deepEqual(notes(name), notes(bare), `${name} and ${bare}`);
    }
  }
  assert.ok(pairs > 100, `${pairs} pairs`);
  const five = ["backspace", "braces", "divide", "not-equal", "plus-minus", "plus", "minus", "equal", "x", "check"].map(of);
  assert.equal(new Set(five).size, five.length, five.join(" "));
  // Not only by name: what is played differs too.
  const print = (n) => JSON.stringify(played(icons[n]).heard);
  assert.notEqual(print("backspace"), print("braces"));
});
test("signs know they are signs", () => { assert.ok(isSign("Basic arrows") && isSign("Math") && !isSign("Animals")); });
