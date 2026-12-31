// Draws studio icons to a PNG, and checks them, without any browser.
// One row per icon: every style, small sizes, and the fun style at moments of its motion.
// usage: node tools/draw/draw.mjs OUT.png name1,name2,...    contact sheet + checker + ink
//        node tools/draw/draw.mjs --check [name1,...]        checker + ink only (all icons if no names)
//        node tools/draw/draw.mjs --style glass OUT.png names   one style, big, at rest and moving
//        node tools/draw/draw.mjs --wall OUT.png names          many at once: four styles each, three icons a row
//        --dpr 2 for a sharp screen (default 1.5)
// Needs sharp: run `npm ci` in site/ once.
import { createRequire } from "node:module";
import { readdirSync } from "node:fs";
import { parse } from "./tree.mjs";
import { cell as drawn } from "./cell.mjs";
import { penned } from "../../studio/variants.js";
import { checkIcon } from "../../studio/verbs.js";
import { BODIES, GROUPS } from "../../studio/bodies.js";

const root = new URL("../../", import.meta.url);
const sharp = createRequire(new URL("site/package.json", root))("sharp");
const args = process.argv.slice(2), take = (flag) => { const i = args.indexOf(flag); return i < 0 ? null : args.splice(i, 2)[1]; };
const dpr = +(take("--dpr") ?? 1.5), one = take("--style"), only = args.includes("--check") && !!args.splice(args.indexOf("--check"), 1), wall = args.includes("--wall") && !!args.splice(args.indexOf("--wall"), 1);
const out = only ? null : args.shift(), wanted = args[0]?.split(",").filter(Boolean);
if (!only && !out?.endsWith(".png")) { console.error("usage: node tools/draw/draw.mjs OUT.png name1,name2   (or --check)"); process.exit(2); }

const cell = (icon, style, px, ms, scale = dpr) => drawn(icon, style, px, ms, scale);

// ---- checks ----
function problems(icon, file) {
  const errs = [];
  for (const layer of ["svg", "glyph", "line"]) {
    if (!icon[layer]) { errs.push(`${layer} layer is missing`); continue; }
    try {
      const t = parse(icon[layer]);
      errs.push(...checkIcon(icon, t).map((e) => `${layer}: ${e}`));
      if (layer !== "svg") for (const n of t.walk()) for (const k of ["fill", "stroke", "stroke-width"]) if (k in n.attrs) errs.push(`${layer}: <${n.tag}> has ${k}; paint comes from the style`);
      if (icon.simple) continue; // tools/plain/plain.test.mjs has the rules for these
      if (layer !== "svg" && !(layer === "glyph" ? t.querySelectorAll("path, rect, circle, ellipse, polygon").some((e) => !e.closest(".ko, .gap, .lit")) : t.querySelector(".s"))) errs.push(`${layer}: no main shape`);
      const b = t.children[0].getBBox();
      if (layer === "glyph" && Math.max(b.width, b.height) < 34) errs.push(`glyph is only ${Math.max(b.width, b.height).toFixed(0)} units long; reach at least 36`);
    } catch (e) { errs.push(`${layer}: ${e.message}`); }
  }
  if (!icon.simple) try { if (icon.line) errs.push(...checkIcon(icon, parse(penned(icon.line, icon.pen))).map((e) => `pen: ${e}`)); } catch (e) { errs.push(`pen: ${e.message}`); }
  if (!icon.pen && !icon.simple) errs.push("pen is missing; run node tools/pen/run.mjs");
  if (icon.name !== file) errs.push(`name "${icon.name}" is not the file name`);
  // Older icons take body and size from their group; a new group has no such entry, so its icons must say.
  const old = icon.group in GROUPS;
  if (icon.body ? !(icon.body in BODIES) : !old) errs.push(`body ${icon.body ? `"${icon.body}" is not known` : "is missing"}`);
  if (icon.size == null ? !old : !(icon.size > 0)) errs.push("size is missing");
  return errs;
}
// Share of the painted pixels that is navy ink in fun (mean of 30, 32 and 34px). Reads about 3 points lower
// than tools/ink, which uses a real browser, so the limit here is 40 where that one says 45.
async function ink(icon) {
  let sum = 0;
  for (const px of [30, 32, 34]) {
    const { png } = await cell(icon, "fun", px, null, 1), d = await sharp(png).flatten({ background: "#fff" }).raw().toBuffer();
    let paint = 0, dark = 0;
    for (let i = 0; i < d.length; i += 3) { if (d[i] > 245 && d[i + 1] > 245 && d[i + 2] > 245) continue; paint++; if (d[i] < 90 && d[i + 1] < 95 && d[i + 2] < 130) dark++; }
    sum += paint ? dark / paint : 0;
  }
  return Math.round((100 * sum) / 3);
}

const names = wanted ?? readdirSync(new URL("studio/icons/", root)).filter((f) => f.endsWith(".js") && !/^(index|bundle|kit)\.js$/.test(f)).map((f) => f.slice(0, -3));
const icons = []; let bad = 0;
for (const n of names) {
  try { icons.push([n, (await import(new URL(`studio/icons/${n}.js`, root))).default]); }
  catch (e) { bad++; console.log(`✗ ${n}: ${e.code === "ERR_MODULE_NOT_FOUND" ? "no such file" : e.message}`); }
}
for (const [n, icon] of icons) {
  const errs = problems(icon, n); let i = "?";
  try { i = await ink(icon); if (i > 40 && !icon.simple) errs.push(`ink ${i}%, over 40%`); } catch (e) { if (!errs.length) errs.push(`does not draw: ${e.message}`); }
  if (errs.length) bad++;
  if (errs.length || wanted) console.log(`${errs.length ? "✗" : "✓"} ${n}  ink ${i}%${errs.map((e) => `\n    ${e}`).join("")}`);
}
console.log(`${icons.length} icons, ${bad ? `${bad} with problems` : "no problems"}`);

if (out && wall) {
  const cols = [["fun", 60], ["solid", 44], ["outline", 44], ["glass", 48], ["fun", 24]], S = (v) => Math.round(v * dpr), each = 290, row = 84, layers = [], text = [];
  for (const [i, [n, icon]] of icons.entries()) {
    let x = (i % 3) * each + 8; const y = Math.floor(i / 3) * row + 34;
    text.push(`<text x="${x}" y="${y + 44}">${n}</text>`);
    for (const [st, px] of cols) { const c = await cell(icon, st, px); layers.push({ input: c.png, left: Math.max(0, Math.round(S(x + px / 2) - c.side / 2)), top: Math.max(0, Math.round(S(y) - c.side / 2)) }); x += px + 10; }
  }
  const W = each * 3, h = Math.ceil(icons.length / 3) * row + 4, label = `<svg xmlns="http://www.w3.org/2000/svg" width="${S(W)}" height="${S(h)}" viewBox="0 0 ${W} ${h}" font-family="Helvetica" font-size="10" fill="#666">${text.join("")}</svg>`;
  await sharp({ create: { width: S(W), height: S(h), channels: 3, background: "#fff" } }).composite([{ input: Buffer.from(label) }, ...layers]).png().toFile(out);
  console.log(`${out}  ${S(W)}x${S(h)}`);
} else if (out) {
  const cols = one ? [[one, 24], [one, 40], [one, 72], ...[80, 200, 350, 550, 800, 1200].map((t) => [one, 72, t])]
    : [["fun", 72], ["solid", 56], ["outline", 56], ["line", 56], ["duotone", 56], ["tonal", 56], ["glass", 56], ["sticker", 56], ["color", 56], ["fun", 24], ["solid", 24], ["outline", 24], ["line", 24], ...[120, 250, 400, 600, 900, 1300].map((t) => ["fun", 56, t])];
  const H = 100, L = 120, xs = []; let x = L;
  for (const [, px] of cols) { xs.push(x + px / 2 + 9); x += px + 18; }
  const W = x, S = (v) => Math.round(v * dpr), layers = [], text = [];
  cols.forEach(([st, px, t], i) => text.push(`<text x="${xs[i]}" y="14" text-anchor="middle">${t == null ? `${st} ${px}` : `${t} ms`}</text>`));
  for (const [r, [n, icon]] of icons.entries()) {
    const y = 20 + r * H + H / 2;
    text.push(`<text x="6" y="${y}">${n}</text>`);
    for (const [i, [st, px, t]] of cols.entries()) {
      if (t != null && !icon.motion) continue;
      try { const c = await cell(icon, st, px, t); layers.push({ input: c.png, left: Math.max(0, Math.round(S(xs[i]) - c.side / 2)), top: Math.max(0, Math.round(S(y) - c.side / 2)) }); }
      catch (e) { text.push(`<text x="${xs[i]}" y="${y}" text-anchor="middle" fill="red">error</text>`); if (i === 0) console.log(`${n}: ${e.message}`); }
    }
  }
  const h = 20 + icons.length * H, label = `<svg xmlns="http://www.w3.org/2000/svg" width="${S(W)}" height="${S(h)}" viewBox="0 0 ${W} ${h}" font-family="Helvetica" font-size="11" fill="#666">${text.join("")}</svg>`;
  await sharp({ create: { width: S(W), height: S(h), channels: 3, background: "#fff" } }).composite([{ input: Buffer.from(label) }, ...layers]).png().toFile(out);
  console.log(`${out}  ${S(W)}x${S(h)}`);
}
process.exitCode = bad ? 1 : 0;
