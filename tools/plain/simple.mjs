// The simple icons: "bell-simple" beside "bell". One bold line drawing (sets/), and every style made from it, so the
// thing is the same in each of them: same shape, same direction, other paint. The files it gives stand on their own.
import { parse, Node } from "../draw/tree.mjs";
import { penned } from "../../studio/variants.js";
import { plain } from "./all.mjs";
import { near as thin } from "./kit.mjs";
import { solidOf } from "./solid.mjs";
import { SAY } from "./solid-says.mjs";

export const TAIL = "-simple";
/** Hints for the solid drawing of an icon. */
export const sayOf = (name) => plain[name]?.say ?? SAY[name];
const ROOM = 6.4; // as cut() in kit.mjs
/** The line drawing of an icon. A sign whose own line drawing is simple already (a plus, an arrow) lends it, without the gaps. */
export const drawingOf = (icon) => {
  const p = plain[icon.name]; if (p.draw !== true) return p.draw;
  const pen = Object.fromEntries(Object.entries(icon.pen ?? {}).map(([k, v]) => [k, Array.isArray(v) ? v[2] : v]));
  return penned(icon.line, pen).replace(/<circle\b[^>]*class="dot"[^>]*>/g, (c) => c.replace(/\sr="[^"]*"/, ' r="2.4"')).replace(/<\w+\b[^>]*display="none"[^>]*>/g, "").replace(/\sstroke-dasharray="[^"]*"/g, "")
    .replace(/<\w+\b[^>]*\sopacity="0"[^>]*\/>/g, "") // a light that is off
    .replace(/<(?!g\b)(\w+)([^>]*)\s(data-part="[^"]*")([^>]*)\/>/g, "<g $3><$1$2$4/></g>");
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), long = (p) => p.reduce((s, q, i) => (i ? s + dist(p[i - 1], q) : 0), 0);
const flat = (n) => n.children.join("");
const each = (tree, fn) => { for (const n of tree.walk()) if (n !== tree) fn(n); return tree; };
const GLYPH = { b: "b", full: "b", "full o": "b", h: "gap b", hn: "gap i", k: "ko i", "full k": "ko b", kf: "ko n", dot: "pt", "dot k": "ko pt", o: "i o", "": "i" };

const strokesIn = (g, strokes) => g.querySelectorAll("path, circle, rect").flatMap(strokes);
// The inside of a shape that makes room for a sign: its outline, and where the sign stands the edge of that room.
function bite(pts, signs) {
  const s = signs.flat(); if (!s.length) return null;
  const at = (p) => Math.min(...s.map((q) => dist(p, q))), line = pts.flatMap((p, i) => { const q = pts[(i + 1) % pts.length], k = Math.ceil(dist(p, q) / 0.5) || 1; return Array.from({ length: k }, (_, j) => [p[0] + ((q[0] - p[0]) * j) / k, p[1] + ((q[1] - p[1]) * j) / k]); });
  const out = line.map((p) => at(p) >= ROOM), first = out.findIndex((v, i) => v && !out.at(i - 1)); if (first < 0) return null;
  const turn = [...line.slice(first), ...line.slice(0, first)], kept = turn.filter((p) => at(p) >= ROOM); if (turn.slice(0, kept.length).some((p) => at(p) < ROOM)) return null; // cut in two, by a slash
  const xs = s.map((p) => p[0]), ys = s.map((p) => p[1]), c = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], angle = (p) => Math.atan2(p[1] - c[1], p[0] - c[0]);
  const edge = (a) => { let r = 30; while (r > 0 && at([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]) > ROOM) r -= 0.1; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
  const a = angle(kept.at(-1)), way = (to) => Array.from({ length: 24 }, (_, i) => edge(a + ((to - a) * (i + 1)) / 25)), b = angle(kept[0]), turns = [b, b + 2 * Math.PI, b - 2 * Math.PI].filter((t) => Math.abs(t - a) < 2 * Math.PI).map(way), good = (w) => w.filter((p) => inside(p, pts)).length;
  const [best] = turns.sort((p, q) => good(q) - good(p)); if (good(best) < 12) return null;
  return `M${thin([...kept, ...best.filter((p) => inside(p, pts))], 0.05).map((v) => v.map((n) => +n.toFixed(2)).join(" ")).join(" L")} Z`;
}

/** Every layer of a simple icon, from its line drawing. */
export function layers(draw, say = {}, { color = "#5B7CFF", accent } = {}) {
  const { solid, bodies, strokes, signs } = solidOf(draw, say), none = !bodies.length;
  // glyph: solid, tonal, glass, dots, sticker, alive
  const glyph = flat(each(parse(flat(solid)).children[0], (n) => { if (n.tag === "g") return; const c = GLYPH[n.attrs.class ?? ""]; if (!c) throw new Error(`class "${n.attrs.class}"`); const { class: _, ...rest } = n.attrs; n.attrs = { class: c, ...rest }; }));
  // svg: the style color
  const inMark = (n) => !!n.closest('[data-part="mark"]');
  const paint = flat(each(parse(flat(solid)).children[0], (n) => {
    if (n.tag === "g") return; const c = GLYPH[n.attrs.class ?? ""].split(" "), { class: _, ...rest } = n.attrs, p = c[0] === "ko" || c[0] === "gap" ? "#fff" : inMark(n) && accent && !none ? accent : color, line = c.includes("i");
    n.attrs = { ...rest, ...(line ? { fill: "none" } : { fill: p }), ...(c.includes("n") || c.includes("pt") ? {} : { stroke: p }), ...(c[0] === "gap" ? { "stroke-width": 8.8 } : c.includes("o") ? { "stroke-width": 4.8 } : {}) };
  }));
  // line: fun, outline, line, duotone. What is full in the solid drawing can be filled here too (s); a sign has the second color.
  const eaten = new Set(); // a shape cut into pieces is filled once
  const build = (g) => {
    const full = [], rest = [], out = new Node("g", Object.fromEntries(Object.entries(g.attrs).filter(([k]) => k === "data-part" || k === "opacity")));
    for (const c of g.children) {
      if (c.children.length || c.tag === "g") { const [node, size] = build(c); if (node.children.length) (size ? full : rest).push([size, node]); continue; }
      const mark = !!c.closest('[data-part="mark"]') && !none;
      if (c.classes.includes("dot")) { const lone = mark && accent && !strokesIn(c.closest('[data-part="mark"]'), strokes).some((m) => m.closed && m.el !== c && inside([+c.attrs.cx, +c.attrs.cy], m.pts)); rest.push([0, new Node("circle", { class: lone ? "pt ac" : "pt", cx: c.attrs.cx, cy: c.attrs.cy, r: c.attrs.r })]); continue; }
      const loose = [], tint = none || (mark && accent && !strokesIn(c.closest('[data-part="mark"]'), strokes).some((m) => m.closed && m.el !== c && strokes(c).every((r) => r.pts.every((p) => inside(p, m.pts))))); // ink, where the color would not show
      for (const r of strokes(c)) {
        const body = bodies.find((b) => Number.isInteger(b.n) && long(r.pts) > 0.3 * long(b.pts) && r.pts.filter((p) => b.pts.some((q, i) => i && near(p, b.pts[i - 1], q) < 0.35)).length > 0.95 * r.pts.length), add = (cls, size) => full.push([size, new Node("path", { class: cls, d: r.d })]);
        const bitten = body && !mark && !r.closed && bite(body.pts, signs);
        if (bitten) { if (!eaten.has(body)) full.push([body.area, new Node("path", { class: "s n", d: bitten })]); eaten.add(body); loose.push(r.d); }
        else if (body) add(mark ? "s ac" : "s", body.area);
        else if (c.classes.includes("full")) add(mark ? "s ac liq" : "s ac", 1);
        else if (r.closed && mark) add("s ac", 1);
        else if (r.closed && bodies.some((b) => r.pts.every((p) => inside(p, b.pts)))) add("s lt", 1);
        else loose.push(r.d);
      }
      if (loose.length) rest.push([0, new Node("path", { ...(tint && { class: "liq" }), d: loose.join(" ") })]);
    }
    if (g === top && !say.fill) for (const d of Object.values(say.under ?? {})) full.push([1e4, new Node("path", { class: "s n", d })]);
    full.sort((a, b) => b[0] - a[0]); out.children = [...full, ...rest].map(([, n]) => n); for (const n of out.children) n.parentElement = out;
    return [out, full.length ? full[0][0] : 0];
  };
  const top = parse(draw).children[0], line = flat(build(top)[0]);
  return { line, glyph, svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">${paint}</g></svg>`, none };
}
const near = (p, a, b) => { const l = dist(a, b) ** 2 || 1e-9, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l)); return dist(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); };
const inside = (p, v) => { let w = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const [a, b] = v[i], [c, d] = v[j]; if (b > p[1] !== d > p[1] && p[0] < ((c - a) * (p[1] - b)) / (d - b) + a) w = !w; } return w; };

// What a step says about parts this drawing does not have goes; so does a step that has nothing left to do.
const fit = (motion, base, parts) => motion.flatMap((s) => {
  if (s.part && !(s.part in parts)) return [];
  const gone = (v) => (typeof v === "string" ? v in base && !(v in parts) : v?.constructor === Object && Object.values(v).some(gone)); let lost = 0;
  const kept = Object.fromEntries(Object.entries(s).flatMap(([k, v]) => { if (k === "verb" || k === "part") return [[k, v]]; if (gone(v)) { if (typeof v === "string") lost++; return []; } if (Array.isArray(v) && v.some(gone)) { lost++; const w = v.filter((q) => !gone(q)); return w.length ? [[k, w]] : []; } return [[k, v]]; }));
  return lost && !Object.entries(kept).some(([k, v]) => (k === "part" || [v].flat().some((q) => typeof q === "string" && q in parts))) ? [] : [kept];
});
// The sound stays, also when the part it came with is not drawn here.
const named = (m) => (m ?? []).map((s) => s.sfx).filter((s) => s && s !== "none");
const voiced = (motion, base) => { const has = named(motion), want = named(base), lost = has.length ? (want.length && !has.some((s) => want.includes(s)) ? want[0] : null) : want[0] ?? (base?.some((s) => s.press) ? "click" : null); return lost ? motion.map((s, i) => (i ? s : { ...s, sfx: lost })) : motion; };
// A motion of its own needs a story of its own.
const DOES = { press: "gets pressed", pop: "pops", spin: "spins once", "spin:tick": "ticks round", "ring:rattle": "shakes", "ring:swing": "sways", ring: "swings", slide: "slides out and back", open: "opens and shuts", "open:fold": "folds and springs back", tear: "tears off", light: "lights up" };
const story = (motion) => { const t = [...new Set(motion.map((s) => DOES[`${s.verb}:${s.mode ?? s.style ?? ""}`] ?? DOES[s.verb]))].slice(0, 3).join(", then "); return t[0].toUpperCase() + t.slice(1); };
const same = (a, b) => JSON.stringify(a?.map((s) => [s.verb, s.part])) === JSON.stringify(b?.map((s) => [s.verb, s.part]));
const LABEL = { "trash-can": "Trash can" }; // the first one is a pedal bin, this one is not

/** The simple icon that goes with an icon. */
export function simple(icon) {
  const p = plain[icon.name], { none, ...drawn } = layers(drawingOf(icon), sayOf(icon.name), icon), tree = parse(drawn.line);
  const names = tree.querySelectorAll("[data-part]").map((e) => e.attrs["data-part"]), parts = Object.fromEntries(names.map((n) => [n, tree.querySelector(`[data-part="${n}"]`).parentElement.closest("[data-part]")?.attrs["data-part"] ?? null]));
  const { group, color, accent, body, size, time } = icon, motion = voiced(fit(p.motion ?? icon.motion, icon.parts ?? {}, parts), icon.motion);
  return { name: icon.name + TAIL, label: `${LABEL[icon.name] ?? icon.label} simple`, group, story: p.motion && !same(p.motion, icon.motion) ? story(motion) : icon.story, color, ...(accent && !none && { accent }), ...(body && { body }), ...(size != null && { size }), ...(time && { time }), simple: icon.name,
    ...drawn, parts, motion };
}
const js = (v) => JSON.stringify(v).replace(/"([A-Za-z_]\w*)":/g, "$1: ").replace(/,(?=\S)/g, ", ");
export const fileOf = (s) => `// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.\nexport default {\n${Object.entries(s).map(([k, v]) => `  ${k}: ${["svg", "glyph", "line"].includes(k) ? `\`${v}\`` : k === "motion" || k === "parts" ? js(v) : JSON.stringify(v)},`).join("\n")}\n};\n`;
