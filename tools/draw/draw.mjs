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
import { parse, matrix, mul } from "./tree.mjs";
import { STYLE_CSS, penned, softMarkup, weight } from "../../studio/variants.js";
import { edgeSlope, glassMarkup, sortGlass } from "../../studio/glass.js";
import { checkIcon, runMotion } from "../../studio/verbs.js";
import { spring } from "../../studio/easing.js";
import { BODIES, GROUPS } from "../../studio/bodies.js";

const root = new URL("../../", import.meta.url);
const sharp = createRequire(new URL("site/package.json", root))("sharp");
const args = process.argv.slice(2), take = (flag) => { const i = args.indexOf(flag); return i < 0 ? null : args.splice(i, 2)[1]; };
const dpr = +(take("--dpr") ?? 1.5), one = take("--style"), only = args.includes("--check") && !!args.splice(args.indexOf("--check"), 1), wall = args.includes("--wall") && !!args.splice(args.indexOf("--wall"), 1);
const out = only ? null : args.shift(), wanted = args[0]?.split(",").filter(Boolean);
if (!only && !out?.endsWith(".png")) { console.error("usage: node tools/draw/draw.mjs OUT.png name1,name2   (or --check)"); process.exit(2); }

// ---- CSS values librsvg does not know: var(), calc(), color-mix() ----
const rgb = (c) => { c = c.trim(); if (c === "white") c = "#fff"; if (c === "black") c = "#000"; if (/^#[0-9a-f]{3}$/i.test(c)) c = "#" + [...c.slice(1)].map((d) => d + d).join(""); if (!/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`color "${c}": use #rrggbb`); return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); };
const hex = (v) => "#" + v.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("");
function call(text, name, fn) { // replace every name(...) from the inside out
  for (;;) {
    const i = text.lastIndexOf(name + "("); if (i < 0) return text;
    let j = i + name.length + 1, deep = 1; while (deep) { if (text[j] === "(") deep++; if (text[j] === ")") deep--; j++; }
    text = text.slice(0, i) + fn(text.slice(i + name.length + 1, j - 1)) + text.slice(j);
  }
}
const css = (vars) => {
  let t = STYLE_CSS.replace(/\/\*[\s\S]*?\*\//g, "").replaceAll(":not(.k-face *)", "");
  t = call(t, "var", (a) => { const k = a.indexOf(","), n = (k < 0 ? a : a.slice(0, k)).trim(); return vars[n] ?? (k < 0 ? "none" : a.slice(k + 1).trim()); });
  t = call(t, "calc", (a) => { if (!/^[\d\s.*+/px-]+$/.test(a)) throw new Error(`calc(${a})`); return Function(`return ${a.replaceAll("px", "")}`)() + "px"; });
  return call(t, "color-mix", (a) => { const [, p, q] = a.split(","), [c, k] = p.trim().split(/\s+/), A = rgb(c), B = rgb(q), w = parseFloat(k) / 100; return hex(A.map((v, i) => v * w + B[i] * (1 - w))); });
};

// ---- one moment of the motion ----
const bez = (x1, y1, x2, y2) => (x) => { let a = 0, b = 1; const f = (p, q, t) => 3 * (1 - t) ** 2 * t * p + 3 * (1 - t) * t * t * q + t ** 3; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (f(x1, x2, m) < x) a = m; else b = m; } return f(y1, y2, (a + b) / 2); };
const NAMED = { ease: [0.25, 0.1, 0.25, 1], "ease-in": [0.42, 0, 1, 1], "ease-out": [0, 0, 0.58, 1], "ease-in-out": [0.42, 0, 0.58, 1] };
function easing(e) {
  if (!e || e === "linear") return (x) => x;
  if (NAMED[e]) return bez(...NAMED[e]);
  const v = e.slice(e.indexOf("(") + 1, -1).split(",").map((s) => parseFloat(s));
  if (e.startsWith("cubic-bezier")) return bez(...v);
  if (e.startsWith("linear(")) return (x) => { const p = Math.max(0, Math.min(1, x)) * (v.length - 1), i = Math.min(v.length - 2, Math.floor(p)); return v[i] + (v[i + 1] - v[i]) * (p - i); };
  if (e.startsWith("steps(")) return (x) => Math.floor(x * v[0]) / v[0];
  throw new Error(`easing ${e}`);
}
const fns = (t) => (!t || t === "none" ? [] : [...t.matchAll(/(\w+)\(([^)]*)\)/g)].map(([, n, a]) => [n, a.split(",").map((s) => parseFloat(s))]));
function blend(a, b, k) {
  let A = fns(a), B = fns(b);
  const still = (L) => L.map(([n, v]) => [n, v.map(() => (n.startsWith("scale") ? 1 : 0))]);
  if (!A.length) A = still(B); if (!B.length) B = still(A);
  if (A.length !== B.length || A.some(([n], i) => n !== B[i][0])) { const M = matrix(strip(a)), N = matrix(strip(b)); return `matrix(${M.map((v, i) => v + (N[i] - v) * k).join(",")})`; }
  return A.map(([n, v], i) => `${n}(${v.map((x, j) => x + ((B[i][1][j] ?? (n === "scale" ? B[i][1][0] : 0)) - x) * k).join(",")})`).join(" ");
}
const strip = (t) => (t && t !== "none" ? t.replace(/px|deg/g, "") : "");
function moment(tree, icon, ms) {
  const anims = [], part = (n) => tree.querySelector(`[data-part="${n}"]`), body = tree.children[0];
  const anim = (n, frames, { stepDelay = 0, ...o } = {}) => { const el = typeof n === "string" ? part(n) : n; if (el) anims.push({ el, frames, o: { fill: (o.delay ?? 0) > 0 ? "backwards" : "none", ...o }, own: stepDelay > 0 && !("fill" in o) ? (o.delay ?? 0) - stepDelay : null }); };
  body.style.transformBox = "fill-box"; body.style.transformOrigin = "50% 100%";
  const pop = spring({ stiffness: 520, damping: 14 });
  anim(body, [{ transform: "none", easing: "cubic-bezier(.3,0,.6,1)" }, { transform: "scale(1.08, .9)", offset: 70 / (70 + pop.duration), easing: pop.easing }, { transform: "none" }], { duration: 70 + pop.duration });
  runMotion({ part, anim, sound: new Proxy({}, { get: () => () => {} }) }, icon.motion, icon);
  for (const a of anims) if (a.own != null && a.own <= 0 && anims.some((b) => b !== a && b.el === a.el)) a.o.fill = "none";
  const now = new Map();
  for (const { el, frames, o } of anims) {
    const dur = o.duration || 1, reps = o.iterations ?? 1, t = ms - (o.delay ?? 0);
    let p = t < 0 ? (/backwards|both/.test(o.fill) ? 0 : null) : t >= dur * reps ? (/forwards|both/.test(o.fill) ? 1 : null) : (t % dur) / dur;
    if (p == null) continue;
    if (/alternate/.test(o.direction ?? "") && Math.floor(t / dur) % 2) p = 1 - p;
    p = easing(o.easing)(p);
    const fr = frames.map((f, i) => ({ ...f, offset: f.offset ?? i / Math.max(1, frames.length - 1) }));
    for (const prop of new Set(fr.flatMap((f) => Object.keys(f).filter((k) => !["offset", "easing", "composite"].includes(k))))) {
      const has = fr.filter((f) => prop in f); let i = 0; while (i < has.length - 2 && p >= has[i + 1].offset) i++;
      const a = has[i], b = has[i + 1] ?? a, span = b.offset - a.offset, k = span ? easing(a.easing)(Math.max(0, Math.min(1, (p - a.offset) / span))) : 1;
      const num = (v) => parseFloat(v);
      const v = prop === "transform" ? blend(a[prop], b[prop], k) : Number.isFinite(num(a[prop])) ? num(a[prop]) + (num(b[prop]) - num(a[prop])) * k : k < 0.5 ? a[prop] : b[prop];
      now.set(el, { ...now.get(el), [prop]: v });
    }
  }
  const dash = (s) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
  const put = [...now].map(([el, v]) => { // measure everything at rest, then move it
    const bb = el.getBBox(), [ox = "0", oy = "0"] = (el.style.transformOrigin ?? "0 0").split(/\s+/), fb = el.style.transformBox === "fill-box";
    const at = (s, from, len) => (s.endsWith("%") ? (fb ? from : 0) + (parseFloat(s) / 100) * (fb ? len : 48) : (fb ? from : 0) + parseFloat(s));
    return { el, v, x: at(ox, bb.x, bb.width), y: at(oy, bb.y, bb.height) };
  });
  for (const { el, v, x, y } of put) for (const [k, val] of Object.entries(v)) {
    if (k === "transform") el.attrs.transform = `matrix(${mul(mul([1, 0, 0, 1, x, y], matrix(strip(val))), [1, 0, 0, 1, -x, -y]).map((n) => +n.toFixed(4)).join(" ")})`;
    else { delete el.attrs[k]; el.attrs.style = `${el.attrs.style ? el.attrs.style + ";" : ""}${dash(k)}:${val}`; }
  }
}

// ---- one icon in one style ----
const FUN = `<filter id="k-fun" x="-10%" y="-10%" width="125%" height="130%"><feOffset in="SourceAlpha" dx=".6" dy="1.8" result="o"/><feFlood flood-color="#1b2340"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const STICKER = `<filter id="k-sticker" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feDropShadow in="w" dx="0" dy=".8" stdDeviation=".8" flood-color="#000" flood-opacity=".28" result="ws"/><feMerge><feMergeNode in="ws"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const layerOf = (st) => (st === "color" ? "svg" : /outline|^line$|duotone|fun/.test(st) ? "line" : "glyph");
async function cell(icon, style, px, ms, scale = dpr) {
  const layer = layerOf(style), tree = parse(style === "line" ? penned(icon.line, icon.pen) : icon[layer]), body = tree.children[0], slope = edgeSlope(px, scale);
  const vars = { "--c": icon.color, "--c2": icon.accent ?? icon.color, "--c3": icon.accent2 ?? icon.color, "--k-sw": weight(style, px) + "px", ...(icon.glowColor && { "--k-glow": icon.glowColor }) };
  let defs = "", wrap = "";
  if (style === "fun") { defs = FUN; wrap = "url(#k-fun)"; }
  else if (style === "glass") { defs = glassMarkup("g", hex(rgb(icon.color)), sortGlass(body, icon), slope); wrap = "url(#g)"; }
  else if (layer === "glyph") { defs = softMarkup("k-soft", slope) + (style === "sticker" ? STICKER : ""); wrap = "url(#k-soft)" + (style === "sticker" ? " url(#k-sticker)" : ""); }
  if (ms != null) moment(tree, icon, ms);
  if (wrap) body.attrs.filter = wrap;
  Object.assign(tree.attrs, { width: px * scale, height: px * scale, overflow: "visible", "data-variant": style, ...(layer !== "svg" && { "data-layer": layer }), ...(px <= 24 && { "data-small": "" }), ...(style === "glass" && { "data-glass": "" }) });
  const pad = Math.ceil(px * 0.16), side = Math.round((px + pad * 2) * scale);
  tree.attrs.viewBox = [-pad, -pad, px + pad * 2, px + pad * 2].map((v) => (v * 48) / px).join(" ");
  tree.attrs.width = tree.attrs.height = side;
  const svg = String(tree).replace('<g class="k-v"', `<style>${css(vars).replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</style><defs>${defs}</defs><g class="k-v"`);
  return { png: await sharp(Buffer.from(svg)).png().toBuffer(), side, pad };
}

// ---- checks ----
function problems(icon, file) {
  const errs = [];
  for (const layer of ["svg", "glyph", "line"]) {
    if (!icon[layer]) { errs.push(`${layer} layer is missing`); continue; }
    try {
      const t = parse(icon[layer]);
      errs.push(...checkIcon(icon, t).map((e) => `${layer}: ${e}`));
      if (layer !== "svg") for (const n of t.walk()) for (const k of ["fill", "stroke", "stroke-width"]) if (k in n.attrs) errs.push(`${layer}: <${n.tag}> has ${k}; paint comes from the style`);
      if (layer !== "svg" && !(layer === "glyph" ? t.querySelectorAll("path, rect, circle, ellipse, polygon").some((e) => !e.closest(".ko, .gap, .lit")) : t.querySelector(".s"))) errs.push(`${layer}: no main shape`);
      const b = t.children[0].getBBox();
      if (layer === "glyph" && Math.max(b.width, b.height) < 34) errs.push(`glyph is only ${Math.max(b.width, b.height).toFixed(0)} units long; reach at least 36`);
    } catch (e) { errs.push(`${layer}: ${e.message}`); }
  }
  try { if (icon.line) errs.push(...checkIcon(icon, parse(penned(icon.line, icon.pen))).map((e) => `pen: ${e}`)); } catch (e) { errs.push(`pen: ${e.message}`); }
  if (!icon.pen) errs.push("pen is missing; run node tools/pen/run.mjs");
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
  try { i = await ink(icon); if (i > 40) errs.push(`ink ${i}%, over 40%`); } catch (e) { if (!errs.length) errs.push(`does not draw: ${e.message}`); }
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
