// node --test tools/plain/plain.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { all } from "../../studio/icons/index.js";
import { inkOf, weight } from "../../studio/variants.js";
import { stillOf } from "../../site/src/scripts/still.js";
import { cell } from "../draw/cell.mjs";
import { from, plain } from "./all.mjs";
import { problems } from "./check.mjs";
import { PEN } from "./kit.mjs";
import { fileOf, simple } from "./simple.mjs";
import wanted from "./wanted.json" with { type: "json" };
import { createRequire } from "node:module";
const sharp = createRequire(new URL("../../site/package.json", import.meta.url))("sharp");

const byName = new Map(all.map((i) => [i.name, i])), drawn = all.filter((i) => i.simple);

test("the icon files are what the drawings in tools/plain/sets give (else run tools/plain/run.mjs)", () => {
  assert.deepEqual(drawn.map((i) => i.simple).sort(), [...from.keys()].sort());
  for (const i of drawn) assert.equal(readFileSync(new URL(`../../studio/icons/${i.name}.js`, import.meta.url), "utf8"), fileOf(simple(byName.get(i.simple))), i.name);
});
test("each simple icon fills the square, uses only what the styles know, and moves in every layer", () => {
  for (const i of drawn) assert.deepEqual(problems(i, byName.get(i.simple)), [], i.name);
});
test("the layers use only classes the styles paint", () => {
  const known = { line: "s ac lt liq n pt", glyph: "b i pt ko gap o n" };
  for (const i of drawn) for (const [layer, names] of Object.entries(known)) for (const [, c] of i[layer].matchAll(/class="([^"]*)"/g)) for (const k of c.split(" ")) assert.ok(names.split(" ").includes(k), `${i.name} ${layer}: ${k}`);
});
test("every icon on the list of wanted ones is drawn", () => {
  for (const [set, names] of Object.entries(wanted)) for (const n of names) assert.ok(plain[n.name ?? n], `${set}: ${n.name ?? n}`);
});
test("the pen of the drawings is the pen of the style, and no line is thinner than a pixel", () => {
  assert.equal(+weight("line", 24, true), PEN);
  for (const style of ["line", "solid", "outline", "fun"]) for (const px of [12, 16, 20, 24, 48]) assert.ok((weight(style, px, true) * px) / 48 >= 0.99);
});
test("simple icons take the color of the text in the styles of an app; the others keep their own", () => {
  const plus = byName.get("plus"), signed = byName.get("plus-simple");
  for (const s of ["line", "solid", "outline", "duotone"]) { assert.equal(inkOf(s, signed), "currentColor"); assert.equal(inkOf(s, plus), plus.color); }
  assert.equal(inkOf("fun", signed), signed.color);
});
test("holes in solid are open: what is behind the icon shows through", async () => {
  const look = async (png) => { const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return (x, y) => data[(Math.round(y) * info.width + Math.round(x)) * 4 + 3]; };
  const { png, side, pad } = await cell(byName.get("check-circle-simple"), "solid", 48, null, 4), at = await look(png), k = side / (48 + pad * 2);
  assert.ok(at((24 + pad) * k, (9 + pad) * k) > 250, "the disc is full"); // above the check
  const gone = (pick) => { let n = 0; for (let x = 8; x < 40; x++) for (let y = 12; y < 36; y++) if (pick(x, y) < 5) n++; return n; };
  assert.ok(gone((x, y) => at((x + pad) * k, (y + pad) * k)) > 40, "the check is a hole");
  const file = await look(await sharp(Buffer.from(stillOf(byName.get("check-circle-simple"), "solid", "#123456")), { density: 288 }).png().toBuffer());
  assert.ok(gone((x, y) => file(x * 2, y * 2)) > 40, "also in the file");
});
test("the picture file of a simple icon stands on its own", () => {
  for (const i of drawn) for (const s of ["line", "outline", "duotone", "solid"]) { const t = stillOf(i, s); assert.doesNotMatch(t, /class=|data-part|var\(|undefined/, `${i.name} ${s}`); assert.match(t, /currentColor/); assert.match(t, /<(path|circle)/, i.name); }
  assert.equal(stillOf(byName.get("plus"), "line"), null);
  assert.equal(stillOf(byName.get("plus-simple"), "glass"), null);
});
