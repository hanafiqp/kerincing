// node --test tools/draw/glass.test.mjs
// Solid and Glass cut pale shapes out of an icon. What is drawn on such a shape must still be seen.
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { all } from "../../studio/icons/index.js";
import { sortGlass } from "../../studio/glass.js";
import { cell } from "./cell.mjs";
import { parse } from "./tree.mjs";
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

// Pale windows in a pair: the head of the person on a tablet lies wholly on its screen, and must not take the color of the tablet.
test("who stands before a window stays one picture", async () => {
  const icon = await load("tablet-user"), tree = parse(icon.glyph); sortGlass(tree.children[0], icon);
  const mark = tree.querySelector('[data-part="mark"]'), drawn = mark.querySelectorAll("path").filter((e) => !e.classes.includes("gap"));
  assert.ok(drawn.length === 2 && drawn.every((e) => e.classes.includes("g-front")), "head and shoulders are the same glass");
  assert.ok(mark.classes.includes("g-over"), "and cover the screen");
});
test("what fills its window stays dark, in pairs too", async () => {
  for (const n of ["tent", "tent-check", "juice-glass", "tunnel", "suit-jacket"]) {
    const icon = await load(n), tree = parse(icon.glyph); sortGlass(tree.children[0], icon);
    assert.ok(icon.glass.filled, n);
    assert.deepEqual(tree.querySelectorAll(".g-over").filter((e) => !e.closest('[data-part="mark"]')).map(String), [], n);
  }
});
test("the panels of a door show in glass", async () => {
  for (const n of ["door", "door-check"]) assert.ok(await seen(n, /<rect class="ko dt"[^>]*>/, "glass") > 40, n);
});

test("the mouth of a bear and the chart on a whiteboard are not cut out of what is cut out already", async () => {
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

// A sign on a badge is a cut: in Glass it must be seen too, also where the badge lies on a window. (On a dark thing it is softer than in Solid.)
test("the sign on a badge can be read in Glass", async () => {
  const px = async (i, style) => sharp((await cell(i, style, 48, null, 1)).png).flatten({ background: "#fff" }).raw().toBuffer();
  const apart = (x, y) => { let n = 0; for (let i = 0; i < x.length; i += 3) if ([0, 1, 2].some((k) => Math.abs(x[i + k] - y[i + k]) > 40)) n++; return n; };
  const signed = all.filter((i) => !i.simple && i.glass?.front?.includes("mark")).map((i) => {
    const at = i.glyph.indexOf('<g data-part="mark"'); return [i, { ...i, glyph: i.glyph.slice(0, at) + i.glyph.slice(at).replace(/<(path|circle|rect)[^>]*class="ko"[^>]*\/>/g, "") }];
  }).filter(([i, bare]) => i.glyph !== bare.glyph), lost = [];
  assert.ok(signed.length > 1000);
  await Promise.all(signed.map(async ([i, bare]) => {
    const [a, b, c, d] = await Promise.all([px(i, "glass"), px(bare, "glass"), px(i, "solid"), px(bare, "solid")]);
    if (apart(a, b) < apart(c, d) * 0.3) lost.push(`${i.name} ${(apart(a, b) / apart(c, d)).toFixed(2)}`);
  }));
  assert.deepEqual(lost.sort(), []);
});
