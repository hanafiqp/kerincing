// node --test site/guide.test.mjs
// The guide tells AI assistants what to write, so what it names has to exist.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { find } from "../npm/src/catalog.js";
import { WRAPPERS } from "../npm/src/wrappers.js";
import * as audio from "../studio/audio.js";
import { styles, tones, questions } from "./src/catalog.js";
import { guide, promises } from "./src/guide.js";

const table = [...guide.matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]);
test("the table lists exactly the props of the components", () => {
  const own = WRAPPERS.react.source.match(/function Kerincing\(\{ (.*?), \.\.\.rest/)[1].split(", ").map((p) => p.split(" ")[0]);
  assert.deepEqual([...table].sort(), own.sort());
  for (const w of [WRAPPERS.vue, WRAPPERS.svelte]) for (const p of own) assert.match(w.source, new RegExp(`\\b${p}\\b`));
});
test("every prop in an example is a real one", () => {
  const text = [guide, ...questions.flat(), ...promises.flat()].join("\n");
  const used = [...text.matchAll(/<Kerincing ([^>]*)/g)].flatMap((m) => [...m[1].matchAll(/([\w-]+)=/g)].map((a) => a[1]));
  const loose = [...text.matchAll(/(?<![\w-])(\w+)=\{(?:false|!muted)\}/g)].map((m) => m[1]);
  assert.ok(used.length > 3 && loose.length > 3);
  for (const p of [...used, ...loose]) assert.ok([...table, "aria-label", "onClick"].includes(p), p);
});
test("play() is there for whoever follows the guide", () => {
  assert.match(guide, /const \{ play \} = mount\(/);
  assert.match(readFileSync(new URL("../studio/mount.js", import.meta.url), "utf8"), /return \{ svg, play, destroy \}/);
});
test("the styles, tones and icons it names exist", () => {
  for (const s of styles) assert.ok(guide.includes(`\`${s}\``), s);
  for (const t of tones) assert.ok(guide.includes(t), t);
  assert.equal(typeof audio.setPack, "function");
  assert.ok(guide.match(/setPack\("(\w+)"\)/)[1] in audio.PACKS);
  for (const [, names] of guide.matchAll(/kerincing add ((?:[a-z-]+ )*?[a-z-]+)(?= {2}| --)/g)) for (const n of names.split(" ")) assert.ok(find(n), n);
});
