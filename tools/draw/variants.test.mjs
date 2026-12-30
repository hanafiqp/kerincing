// node --test tools/draw/variants.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import * as V from "../../studio/variants.js";

// A stand-in for what the browser does with colors.
const known = { tomato: "rgb(255, 99, 71)", "rgb(1, 2, 3)": "rgb(1, 2, 3)", "var(--brand)": "rgb(16, 32, 48)" };
const svg = () => { let v = ""; return { style: { get color() { return v; }, set color(c) { if (c === "" || known[c]) v = c; } } }; };
globalThis.getComputedStyle = (e) => ({ color: known[e.style.color] ?? "rgb(0, 0, 0)" });
globalThis.document ??= { createElement: () => ({ getContext: () => ({ clearRect() {}, fillRect() {}, getImageData() { return { data: [...this.fillStyle.match(/\d+/g).map(Number), 255] }; } }) }) };

test("glass takes any CSS color, not only #rrggbb", () => {
  assert.equal(V.hexOf("#abc", svg()), "#aabbcc");
  assert.equal(V.hexOf("tomato", svg()), "#ff6347");
  assert.equal(V.hexOf("rgb(1, 2, 3)", svg()), "#010203");
  assert.equal(V.hexOf("var(--brand)", svg()), "#102030");
  assert.equal(V.hexOf("not a color", svg(), "#123456"), "#123456");
});
test("an icon styled while hidden is styled again when it shows, once", () => {
  let fire; const watched = new Set();
  globalThis.ResizeObserver = class { constructor(f) { fire = () => f([...watched].map((target) => ({ target }))); } observe(e) { watched.add(e); } unobserve(e) { watched.delete(e); } };
  const el = { shown: false, getClientRects() { return this.shown ? [{}] : []; } };
  let runs = 0;
  V.whenShown(el, () => runs++);
  fire(); assert.equal(runs, 0);
  el.shown = true; fire(); fire(); assert.equal(runs, 1);
  V.whenShown(el, () => runs++); assert.equal(watched.size, 0);
});
test("line is lighter than outline at every size, and never fades away", () => {
  for (const px of [12, 16, 20, 24, 32, 40, 48, 64, 200]) {
    const line = V.weight("line", px), outline = V.weight("outline", px);
    assert.ok(line <= outline * 0.76, `${px}px: ${line} and ${outline}`);
    assert.ok((line * px) / 48 >= 0.74, `${px}px: ${((line * px) / 48).toFixed(2)}px on screen`);
  }
  assert.equal(V.weight("line", 0), "1.25");
});
