// node --test tools/draw/glass.test.mjs
// Solid and Glass cut pale shapes out of an icon. What is drawn on such a shape must still be seen.
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { cell } from "./cell.mjs";
const sharp = createRequire(new URL("../../site/package.json", import.meta.url))("sharp");
const load = async (n) => (await import(`../../studio/icons/${n}.js`)).default;

// How many pixels change when a piece is taken out of the drawing.
async function seen(name, piece, style) {
  const icon = await load(name), without = icon.glyph.replace(piece, "");
  assert.notEqual(without, icon.glyph, `${name} has no such piece`);
  const [a, b] = await Promise.all([icon, { ...icon, glyph: without }].map(async (i) => sharp((await cell(i, style, 48, null, 1)).png).ensureAlpha().raw().toBuffer()));
  let n = 0; for (let i = 0; i < a.length; i += 4) if ([0, 1, 2, 3].some((k) => Math.abs(a[i + k] - b[i + k]) > 40)) n++;
  return n;
}
const group = (part) => new RegExp(`<g data-part="${part}">(?:(?!<g)[\\s\\S])*?</g>`);
const CASES = [["cloud-clock", group("hands")], ["zoom-in", group("sign")], ["desk-fan", group("blades")], ["ham", group("bone")], ["canned-food", group("label")]];
for (const [name, piece] of CASES) for (const style of ["glass", "solid"])
  test(`${name}: the detail on the pale shape shows in ${style}`, async () => { const n = await seen(name, piece, style); assert.ok(n > 12, `only ${n} pixels`); });

test("nothing made by things() is cut out of a shape that is cut out already", async () => {
  const { onPale } = await import("../family/thing.mjs"), { disc } = await import("../family/shape.mjs");
  assert.ok(onPale("M20 20 H28 V28 H20 Z", ["M10 10 H38 V38 H10 Z"]));
  assert.ok(!onPale("M2 2 H8 V8 H2 Z", ["M10 10 H38 V38 H10 Z"]));
  assert.ok(!onPale("M22 22 H26 V26 H22 Z", ["M10 10 H38 V38 H10 Z M18 18 H30 V30 H18 Z"]), "a hole is not pale");
  for (const name of ["bear", "whiteboard", "monkey"]) { // the mouth, the chart, the face
    const i = await load(name), ko = [...i.glyph.matchAll(/class="ko" (?:d="([^"]+)"|cx="([^"]+)" cy="([^"]+)" r="([^"]+)")/g)].map(([, d, x, y, r]) => d ?? disc(+x, +y, +r));
    assert.ok(ko.length, name);
    for (const [n, a] of ko.entries()) assert.ok(!onPale(a, ko.slice(0, n)), `${name}: cut ${n} is lost`);
  }
});
