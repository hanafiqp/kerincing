// Small drawings that code.mjs, work.mjs and things4.mjs share.
import { box, cap, disc, poly, thick } from "./shape.mjs";

export const C = { R: "#FF5263", B: "#4A90FF", G: "#2FC274", Y: "#FFBE2E", P: "#FF5C93", V: "#8B5CF6", T: "#16B8C4", O: "#FF8A3D", WOOD: "#C98A3A", BROWN: "#A9683A", GREY: "#7C8DB5", STEEL: "#A3B1CC", INK: "#26315C", DUSK: "#6674C8", W: "#fff", CREAM: "#FFE3B0" };
// The two strokes of an arrow's head at the end of a line.
export const tip = (pts, h = 5.4) => { const [a, b] = pts.slice(-2), t = Math.atan2(b[1] - a[1], b[0] - a[0]), at = (d) => [b[0] - h * Math.cos(t + d), b[1] - h * Math.sin(t + d)]; return [at(0.8), b.slice(0, 2), at(-0.8)]; };
// An arrow as shapes, and as lines to cut out.
export const ray = (pts, w = 4.2, h = 5.6) => [thick(pts, w, w * 0.45, 3), thick(tip(pts, h), w, w * 0.45, 1)];
export const cutRay = (pts, h = 5) => [pts.map((p) => p.slice(0, 2)), tip(pts, h)];
export const spark = (x, y, r) => `M${x} ${y - r} C${x + r * 0.16} ${y - r * 0.3} ${x + r * 0.3} ${y - r * 0.16} ${x + r} ${y} C${x + r * 0.3} ${y + r * 0.16} ${x + r * 0.16} ${y + r * 0.3} ${x} ${y + r} C${x - r * 0.16} ${y + r * 0.3} ${x - r * 0.3} ${y + r * 0.16} ${x - r} ${y} C${x - r * 0.3} ${y - r * 0.16} ${x - r * 0.16} ${y - r * 0.3} ${x} ${y - r} Z`;
// A store for data: its body, its lid, and the line between two of its discs.
export const can = (x, y, r, h, e = r * 0.34) => ({ body: `M${x - r} ${y} V${y + h} A${r} ${e} 0 0 0 ${x + r} ${y + h} V${y} A${r} ${e} 0 0 0 ${x - r} ${y} Z`, lid: `M${x - r} ${y} A${r} ${e} 0 1 0 ${x + r} ${y} A${r} ${e} 0 1 0 ${x - r} ${y} Z`, ring: (v) => Array.from({ length: 9 }, (_, i) => { const t = Math.PI * (1 - i / 8); return [x + (r - 1.6) * Math.cos(t), v + e * Math.sin(t)]; }) });
export const drop = (x, y, r) => `M${x} ${y - r * 1.5} C${x + r * 0.9} ${y - r * 0.5} ${x + r} ${y} ${x + r} ${y + r * 0.2} A${r} ${r} 0 0 1 ${x - r} ${y + r * 0.2} C${x - r} ${y} ${x - r * 0.9} ${y - r * 0.5} ${x} ${y - r * 1.5} Z`;
export const bolt = (x, y, k = 1) => poly([[x + 3 * k, y - 10 * k], [x - 7 * k, y + 2.4 * k], [x - 0.6 * k, y + 2.4 * k], [x - 3 * k, y + 10 * k], [x + 7 * k, y - 2.4 * k], [x + 0.6 * k, y - 2.4 * k]], 1.4);
export const flame = (x, y, k = 1) => { const p = (a, b) => `${+(x + a * k).toFixed(2)} ${+(y + b * k).toFixed(2)}`; return `M${p(0.6, -11)} C${p(5, -7)} ${p(9, -2)} ${p(9, 3)} C${p(9, 8)} ${p(5, 11)} ${p(0, 11)} C${p(-5, 11)} ${p(-9, 8)} ${p(-9, 3)} C${p(-9, -0.6)} ${p(-7, -3)} ${p(-5, -4.6)} C${p(-4.4, -2)} ${p(-3, -1)} ${p(-1.8, -1.4)} C${p(-3, -5)} ${p(-2, -8.6)} ${p(0.6, -11)} Z`; };
export const house = (x, y, k = 1) => poly([[x, y - 11 * k, 2], [x + 11.6 * k, y - 0.6 * k, 1.6], [x + 9 * k, y + 1 * k, 0.4], [x + 9 * k, y + 10 * k, 2.4], [x - 9 * k, y + 10 * k, 2.4], [x - 9 * k, y + 1 * k, 0.4], [x - 11.6 * k, y - 0.6 * k, 1.6]]);
export const moon = (x, y, r) => `M${x + r * 0.2} ${y - r} A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.34} A${r * 0.82} ${r * 0.82} 0 0 1 ${x + r * 0.2} ${y - r} Z`;
export const check = (x, y, k = 1) => [[x - 4.4 * k, y + 0.2 * k], [x - 1.2 * k, y + 3.4 * k], [x + 4.6 * k, y - 3.4 * k]];
export const cross = (x, y, k = 3) => [[[x - k, y - k], [x + k, y + k]], [[x + k, y - k], [x - k, y + k]]];
export const robot = (x, y, k = 1) => ({ head: [box(x - 10 * k, y - 6 * k, 20 * k, 15 * k, +(4.4 * k).toFixed(2)), cap(x, y - 6 * k, x, y - 11 * k, 3 * k), disc(x, y - 11.6 * k, 2.3 * k)], eyes: [[x - 4.2 * k, y + 1 * k, 2 * k], [x + 4.2 * k, y + 1 * k, 2 * k]] });
// Makes icons whose parts say where they lie in the Glass style: on: 1 is above the pane, bk: 1 is behind it.
// Details are one dark color there, so a sign on a part above would be lost: that part is the pane itself, and what it lies on goes behind.
export const placed = (put) => (name, story, color, body, size, parts, motion, more = {}) => {
  const list = Object.entries(parts).map(([k, p]) => [k, typeof p === "string" || Array.isArray(p) ? { m: p } : p]), glass = { front: [], back: [], top: [] };
  const signed = list.some(([, p]) => p.on && p.m && (p.cut || p.dots || p.lt)), inlaid = list.some(([, p]) => !p.on && p.lt) && list.some(([, p]) => p.on);
  for (const [k, p] of list) {
    const above = p.on && (signed ? p.m && (p.cut || p.dots || p.lt) : inlaid);
    glass[above ? "front" : p.on ? "top" : p.bk || signed || inlaid ? "back" : "front"].push(k);
  }
  put(name, story, color, body, size, parts, motion, { ...(glass.back.length || glass.top.length ? { glass } : {}), ...more });
};
