// node --test tools/plain/plain.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { all } from "../../studio/icons/index.js";
import { STYLES, funMarkup, inkOf, seeMarkup, stickerMarkup, weight } from "../../studio/variants.js";
globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
const { nameOf } = await import("../../studio/mount.js");
import { stillOf } from "../../site/src/scripts/still.js";
import { cell } from "../draw/cell.mjs";
import { parse } from "../draw/tree.mjs";
import { PARTS, from, plain } from "./all.mjs";
import { problems } from "./check.mjs";
import { PEN } from "./kit.mjs";
import { fileOf, simple } from "./simple.mjs";
import { alike } from "./twins.mjs";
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
test("no simple icon is the same picture as its icon in every style (else take its drawing out of sets/, or put it in PARTS, all.mjs)", async () => {
  for (const n of PARTS) { assert.ok(byName.has(n), n); assert.ok(!byName.has(`${n}-simple`), n); }
  const same = []; for (const i of drawn) if (await alike(i, byName.get(i.simple))) same.push(i.name); assert.deepEqual(same, []);
});
test("bold gives an icon that is simple already the line and the color of the simple ones", async () => {
  const clock = byName.get("clock"), bold = { ...clock, bold: true };
  for (const s of ["line", "solid", "outline", "duotone"]) { assert.equal(inkOf(s, clock, true), "currentColor"); assert.equal(inkOf(s, clock), clock.color); }
  assert.equal(inkOf("fun", clock, true), clock.color);
  const ink = async (i, s) => { const { png } = await cell(i, s, 48, null, 2, "#000000"), { data } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); let dark = 0, white = 0; for (let k = 0; k < data.length; k += 4) if (data[k + 3] > 200) data[k] > 200 ? white++ : dark++; return { dark, white }; };
  assert.ok((await ink(bold, "line")).dark > 1.4 * (await ink(clock, "line")).dark, "a bolder line, without the gap");
  assert.equal((await ink(bold, "line")).white, 0, "no paper inside"); assert.ok((await ink(clock, "solid")).white > 50); assert.equal((await ink(bold, "solid")).white, 0, "the hands are holes, not white");
});
test("in bold a shape still covers what is behind it, and the file says the same as the screen", async () => {
  const dark = async (png) => { const { data } = await sharp(png).flatten({ background: "#fff" }).greyscale().raw().toBuffer({ resolveWithObject: true }); return data; };
  const box = byName.get("pizza-box"), black = (await dark((await cell({ ...box, bold: true }, "line", 48, null, 2, "#000000")).png)).filter((v) => v < 128).length;
  const plain = (await dark((await cell(box, "line", 48, null, 2, "#000000")).png)).filter((v) => v < 128).length; assert.ok(black < plain * 1.7, `${black} / ${plain}: the plate under the slice shows`);
  const off = [];
  for (const n of ["pizza-box", "clock", "star", "molecule", "curtains", "smartwatch", "globe", "peacock", "coconut"]) { const i = byName.get(n); if (byName.has(`${n}-simple`)) continue; for (const s of ["line", "outline", "duotone", "solid"]) {
    const { png, side, pad } = await cell({ ...i, bold: true }, s, 48, null, 2, "#000000"), a = await dark(await sharp(png).extract({ left: pad * 2, top: pad * 2, width: 96, height: 96 }).toBuffer());
    const b = await dark(await sharp(Buffer.from(stillOf(i, s, "#000000", true)), { density: 288 }).resize(96, 96).png().toBuffer()); let far = 0; a.forEach((v, k) => { if (Math.abs(v - b[k]) > 90) far++; }); if (far > 60) off.push(`${n} ${s} ${far}`); } }
  assert.deepEqual(off, []);
  const id = (style) => /mask id="([^"]+)"/.exec(stillOf(byName.get("clock"), style, undefined, true))[1]; assert.notEqual(id("line"), id("solid")); // both can stand on one page
});
test("every icon on the list of wanted ones is drawn", () => {
  for (const [set, names] of Object.entries(wanted)) for (const n of names) assert.ok(plain[n.name ?? n] || PARTS.has(n.name ?? n), `${set}: ${n.name ?? n}`);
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
test("every simple icon shows in every style, also a bare line, and nothing cuts its edge", async () => {
  const ink = async (i, s) => { const { png } = await cell(i, s, 24, null, 1); const { data } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); let n = 0; for (let k = 3; k < data.length; k += 4) n += data[k]; return n / 255; };
  const bad = [];
  for (const i of drawn) for (const s of STYLES) { const n = await ink(i, s); if (n < 12) bad.push(`${i.name} ${s} ${n.toFixed(1)}`); }
  assert.deepEqual(bad, []);
  for (const f of [funMarkup(true), stickerMarkup(true), seeMarkup("x")]) assert.match(f, /filterUnits="userSpaceOnUse"/);
  for (const n of ["minus", "equal", "chevron-down", "more-vertical"]) { const i = byName.get(n + "-simple"); assert.ok((await ink(i, "sticker")) > (await ink(i, "solid")), n); assert.ok((await ink(i, "fun")) > (await ink(i, "outline")), n); }
});
test("a visitor reads the plain name of a simple icon", () => { assert.equal(nameOf(byName.get("search-simple")), byName.get("search").label); assert.equal(nameOf(byName.get("search")), "Search"); });
test("holes in solid are open: what is behind the icon shows through", async () => {
  const look = async (png) => { const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return (x, y) => data[(Math.round(y) * info.width + Math.round(x)) * 4 + 3]; };
  const { png, side, pad } = await cell({ ...byName.get("check-circle"), bold: true }, "solid", 48, null, 4), at = await look(png), k = side / (48 + pad * 2);
  assert.ok(at((24 + pad) * k, (9 + pad) * k) > 250, "the disc is full"); // above the check
  const gone = (pick) => { let n = 0; for (let x = 8; x < 40; x++) for (let y = 12; y < 36; y++) if (pick(x, y) < 5) n++; return n; };
  assert.ok(gone((x, y) => at((x + pad) * k, (y + pad) * k)) > 40, "the check is a hole");
  const file = await look(await sharp(Buffer.from(stillOf(byName.get("credit-card-simple"), "solid", "#123456")), { density: 288 }).png().toBuffer());
  assert.ok(gone((x, y) => file(x * 2, y * 2)) > 40, "also in the file");
});
test("the picture file of a simple icon stands on its own", () => {
  for (const i of drawn) for (const s of ["line", "outline", "duotone", "solid"]) { const t = stillOf(i, s); assert.doesNotMatch(t, /class=|data-part|var\(|undefined/, `${i.name} ${s}`); assert.match(t, /currentColor/); assert.match(t, /<(path|circle)/, i.name); }
  assert.equal(stillOf(byName.get("plus"), "line"), null);
  assert.equal(stillOf(byName.get("plus-simple"), "glass"), null);
});
test("the room round a sign is cut out of the thing, not drawn under it", () => {
  const under = all.filter((i) => i.simple && parse(i.glyph).querySelectorAll("path, circle, rect")[0]?.classes.includes("gap")).map((i) => i.name);
  assert.deepEqual(under, []);
});
