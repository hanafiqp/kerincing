// node --test tools/pen/pen.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { all as every } from "../../studio/icons/index.js";
import { SHAPES, penned, weight } from "../../studio/variants.js";
import { checkIcon, runIcon } from "../../studio/verbs.js";
import { parse } from "../draw/tree.mjs";
import { MAIN, pathOf, penOf, penText, runs } from "./pen.mjs";
import { SHUT, SIGNS } from "./signs.mjs";
import { byHand, withPen } from "./run.mjs";

const all = every.filter((i) => !i.simple); // simple icons are lines already (tools/plain)
const icon = (name) => all.find((i) => i.name === name);
const shapes = (i) => parse(penned(i.line, i.pen)).querySelectorAll(SHAPES).filter((e) => e.attrs.display !== "none");
const open = (e) => !e.classes.includes("dot") && !e.closest(".lit") && (!!e.attrs["stroke-dasharray"] || e.tag === "line" || e.tag === "polyline" || (e.tag === "path" && runs(e.attrs.d).some((r) => !r.closed)));

test("a sign is drawn with open strokes: nothing left to fill, no outline round it", () => {
  for (const name of ["check", "check-double", "x", "plus", "minus", "equal", "slash", "chevron-up", "chevron-down", "chevron-left", "chevron-right", "chevrons-left", "arrow-up", "arrow-down", "arrow-left", "arrow-right", "arrow-up-right", "corner-up-left", "undo", "shuffle", "menu-burger", "code-brackets", "code-braces", "letter-c", "number-2"]) {
    const seen = shapes(icon(name));
    assert.ok(seen.length, name);
    for (const e of seen) { assert.equal(e.tag, "path", name); assert.ok(!e.classes.includes("s"), name); assert.ok(runs(e.attrs.d).every((r) => !r.closed), `${name}: ${e.attrs.d}`); }
  }
  assert.equal(runs(shapes(icon("check"))[0].attrs.d).length, 1); // one move of the pen
  assert.equal(runs(shapes(icon("chevron-right"))[0].attrs.d).length, 1);
});
test("a closed shape is one line whose ends do not meet", () => {
  for (const name of ["circle", "square", "hexagon", "heart", "shield-check", "file-text", "chat-bubble", "user-plus", "bell-dot"]) {
    assert.ok(shapes(icon(name)).some((e) => e.attrs["stroke-dasharray"]), name);
  }
});
test("every gap lies on its shape, is wider than the pen, and there is only one per shape", () => {
  for (const i of all) {
    const els = parse(i.line).querySelectorAll(SHAPES);
    for (const [k, v] of Object.entries(i.pen)) {
      assert.ok(els[k], `${i.name}: there is no shape ${k}`);
      if (!Array.isArray(v)) { assert.ok(v === 0 || /^M/.test(v), `${i.name} ${k}`); continue; }
      const e = parse(penned(i.line, i.pen)).querySelectorAll(SHAPES)[k], b = e.tag === "path" ? runs(e.attrs.d)[0].pts : null;
      const len = b ? b.reduce((s, p, j) => (j ? s + Math.hypot(p[0] - b[j - 1][0], p[1] - b[j - 1][1]) : 0), 0) : Infinity;
      assert.ok(v[0] > 0 && v[0] + v[1] < len, `${i.name} ${k}: ${v[0]} + ${v[1]} of ${len}`);
      assert.ok(v[1] - weight("line", 16) > 2.5, `${i.name} ${k}: a gap of ${v[1]} closes under round ends`);
    }
  }
});
// Drawings with no place for a gap: crowded, or the same edge drawn by several shapes. The list may shrink, not grow.
const FULL = new Set(readFileSync(new URL("full.txt", import.meta.url), "utf8").trim().split(/\s+/));
test("every icon has an open stroke, and its main closed shape a gap, or it is named", () => {
  const closed = all.filter((i) => {
    if (SHUT.test(i.name)) return false;
    const seen = shapes(i).filter((e) => !e.closest(".lit") && !e.closest('[opacity="0"]'));
    if (!seen.some(open)) return true;
    const big = seen.some((e) => { const r = runs(pathOf(e)), b = e.getBBox(); return r.length && r.every((q) => q.closed) && b.width * b.height >= MAIN; });
    return big && !seen.some((e) => e.attrs["stroke-dasharray"]);
  }).map((i) => i.name);
  assert.deepEqual(closed.filter((n) => !FULL.has(n)), []);
  assert.deepEqual([...FULL].filter((n) => !closed.includes(n)), [], "no longer closed: take these off tools/pen/full.txt");
});
test("no part is left with nothing to see", () => {
  for (const i of all) for (const p of parse(penned(i.line, i.pen)).querySelectorAll("[data-part]")) {
    const own = p.querySelectorAll(SHAPES);
    assert.ok(!own.length || own.some((e) => e.attrs.display !== "none"), `${i.name}: ${p.attrs["data-part"]}`);
  }
});
test("the parts stay where they were, so the same motion moves this style too", () => {
  const parts = (t) => t.querySelectorAll("[data-part]").map((e) => `${e.attrs["data-part"]} < ${e.parentElement?.closest("[data-part]")?.attrs["data-part"] ?? ""}`);
  for (const i of all) {
    const was = parse(i.line), now = parse(penned(i.line, i.pen));
    assert.deepEqual(parts(now), parts(was), i.name);
    assert.deepEqual(checkIcon(i, now), checkIcon(i, was), i.name);
  }
});
test("every motion finds its parts in this style, and moves them by real numbers", () => {
  const sound = new Proxy({}, { get: () => () => {} });
  const moves = (i, markup) => {
    const t = parse(markup), out = [], part = (n) => t.querySelector(`[data-part="${n}"]`);
    const anim = (n, frames, o) => { const el = typeof n === "string" ? part(n) : n; out.push(`${el ? el.attrs["data-part"] ?? "whole" : `no ${n}`} ${JSON.stringify(frames)} ${JSON.stringify(o)}`); return { finished: Promise.resolve(), cancel() {} }; };
    runIcon({ part, anim, sound, body: t.children[0], svg: t }, i);
    return out;
  };
  let some = 0;
  for (const i of all) {
    const got = moves(i, penned(i.line, i.pen)); some += got.length;
    assert.equal(got.length, moves(i, i.line).length, i.name);
    for (const g of got) assert.doesNotMatch(g, /NaN|Infinity|undefined/, i.name);
    assert.deepEqual(got.filter((g) => g.startsWith("no ")).length, moves(i, i.line).filter((g) => g.startsWith("no ")).length, i.name);
  }
  assert.ok(some > all.length);
});
test("icons differ from each other in this style as they do in outline", () => {
  const twin = (f) => { const m = new Map(); for (const i of all) { const k = f(i).replace(/\s+/g, " "); m.set(k, [...(m.get(k) ?? []), i.name]); } return new Set([...m.values()].filter((v) => v.length > 1).map(String)); };
  const were = twin((i) => i.line.replace(/<\/?g[^>]*>/g, "")), now = twin((i) => penned(i.line, i.pen).replace(/<\w+[^>]*display="none"[^>]*>/g, "").replace(/<\/?g[^>]*>/g, ""));
  assert.deepEqual([...now].filter((v) => !were.has(v)), []);
});
test("the files hold what the tool works out, and a second run changes nothing", () => {
  for (const f of readdirSync(new URL("../../studio/icons/", import.meta.url))) {
    const i = f.endsWith(".js") && icon(f.slice(0, -3)); if (!i) continue;
    const source = readFileSync(new URL(`../../studio/icons/${f}`, import.meta.url), "utf8");
    if (!byHand(source)) continue; // tools/family/make.mjs writes the others, with the strokes it drew them from
    assert.equal(withPen(source, penOf(i)), source, `${i.name}: run node tools/pen/run.mjs`);
  }
});
test("penned leaves the rest of the drawing alone", () => {
  const line = '<g data-part="a"><rect class="s dt" data-part="b" x="1" y="2" width="9" height="9" rx="2" opacity="0"/><circle class="s" cx="3" cy="3" r="2"/></g><path class="s ac" d="M0 0 H9 V9 Z"/><path d="M1 1 H2"></path>';
  assert.equal(penned(line, { 0: "M1 1 H8", 1: 0, 2: [3, 5] }), '<g data-part="a"><path class="dt" data-part="b" opacity="0" d="M1 1 H8"/><circle class="s" cx="3" cy="3" r="2" display="none"/></g><path class="s ac" d="M0 0 H9 V9 Z" stroke-dasharray="3 5 999"/><path d="M1 1 H2"></path>');
  assert.equal(penned(line, { 1: [3, 5, "M0 0 H9 Z"] }).includes('<path d="M0 0 H9 Z" stroke-dasharray="3 5 999"/>'), true);
  assert.equal(penned(line), line);
  assert.equal(penText({}), "{}");
});
test("every hand-made stroke belongs to an icon", () => { for (const n of Object.keys(SIGNS)) assert.ok(icon(n), n); });
test("the pen is wider than the outline, and never under a pixel", () => {
  for (const px of [12, 16, 20, 24, 32, 48, 96]) { assert.ok(+weight("line", px) >= +weight("outline", px)); assert.ok((weight("line", px) * px) / 48 >= 0.99); }
  assert.equal(weight("line", 0), "2.60");
});
