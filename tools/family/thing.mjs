// Single things: anchor, telescope, pizza. One short description gives the color, solid, outline and Glass drawings.
//   const put = things("Food");
//   put("pizza", "Slice slides out", "#FFB52E", "food", 0.6, { crust: d, top: { m: d, c: "#FF5263", cut: [...] } }, [hop("sizzle")]);
// A part is path data, or { m: paths, c: its own color, lt: pale shapes on it, cut: lines on it, dots: [x, y, r] on it, dark: dark shapes on it, pale: pale shapes under it (the face of a dial), w: how wide a line is, cc: color of lines, dots and dark shapes, ink: dark shapes stay filled in the outline }.
// The first color of its own becomes the accent. Parts are drawn in the order they are given.
import { n, disc, thick } from "./shape.mjs";
import { pathPoints } from "../draw/tree.mjs";

// Moves. A name with ~ in front is a material of the motion itself, not a sound of sounds.js. Without a part the whole thing moves.
const heard = (s) => (s?.startsWith("~") ? { material: s.slice(1) } : { sfx: s });
export const swing = (s, amp = 9, at = [24, 24], o = {}) => ({ verb: "ring", part: "all", pivot: at, amp, cycles: 2, tone: "none", ...heard(s), ...o });
export const shake = (s, amp = 6, at = [24, 40], o = {}) => ({ verb: "ring", part: "all", pivot: at, style: "rattle", amp, cycles: 3, tone: "none", ...heard(s), ...o });
export const hop = (s, by = [0, -4], o = {}) => ({ verb: "slide", part: "all", by, hold: 50, ...heard(s), ...o });
export const push = (s, depth = 1.8, o = {}) => ({ verb: "press", part: "all", depth, ...heard(s), ...o });
export const pop = (s, scale = 1.12, o = {}) => ({ verb: "pop", part: "all", scale, ...heard(s), ...o });
export const spin = (s, turns = 1, at = [24, 24], o = {}) => ({ verb: "spin", part: "all", pivot: at, turns, duration: 800, ...heard(s), ...o });
export const lift = (s, hinge, angle, o = {}) => ({ verb: "open", hinge, angle, hold: 120, ...(s?.startsWith("~") ? { material: s.slice(1) } : { material: "soft", sfx: s }), ...o });

// A ring: a disc with a true hole, so Glass shows what lies behind it.
export const hoop = (x, y, R, r) => `${disc(x, y, R)} M${n(x)} ${n(y - r)} A${n(r)} ${n(r)} 0 1 1 ${n(x)} ${n(y + r)} A${n(r)} ${n(r)} 0 1 1 ${n(x)} ${n(y - r)} Z`;

// Solid and Glass cut the pale shapes out. A detail on such a shape must be drawn there, not cut out once more, or it is gone.
const outlines = (d) => d.match(/M[^M]*/g).map(pathPoints);
const holds = (loops, [x, y]) => loops.reduce((yes, p) => p.reduce((v, [a, b], i) => { const [c, e] = p.at(i - 1); return (b > y) !== (e > y) && x < ((c - a) * (y - b)) / (e - b) + a ? !v : v; }, yes), false);
export const onPale = (d, lt) => { const at = pathPoints(d), loops = lt.map(outlines); return at.filter((q) => loops.some((l) => holds(l, q))).length > at.length / 2; };

export const maker = ({ icons, layer, stack, shades, say }) => (group) => (name, story, color, body, size, parts, motion, more = {}) => {
  const steps = [motion].flat(), whole = steps.some((s) => s.part === "all"), own = [], plain = [], list = Object.entries(parts);
  let accent = more.accent; const under = []; // the pale shapes so far: a part that is only details lies on those
  const drawn = list.map(([part, p]) => {
    const q = typeof p === "string" || Array.isArray(p) ? { m: p } : p, C = shades(q.c ?? color), { cut = [], dots = [], dark = [], pale = [], w = 2.6, cc = C.shade, ink = false } = q, main = [q.m ?? []].flat();
    under.push(...(q.lt ?? []));
    const gone = (s) => (onPale(s, main.length ? q.lt ?? [] : under) ? "" : ' class="ko"');
    const d = cut.map((l) => "M" + l.map(([x, y]) => `${n(x)} ${n(y)}`).join(" L")).join(" ");
    const l = layer(part, C, { main, lt: q.lt ?? [], soft: q.soft ?? 1.6,
      detail: (d ? `<path d="${d}" fill="none" stroke="${cc}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : "") + dark.map((s) => `<path d="${s}" fill="${cc}"/>`).join("") + dots.map(([x, y, r]) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${cc}"/>`).join(""),
      ko: [...cut.map((l) => thick(l, w * 1.08, w / 2, 0.8)), ...dark].map((s) => `<path${gone(s)} d="${s}"/>`).join("") + dots.map(([x, y, r]) => `<circle${gone(disc(x, y, r))} cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`).join(""),
      dt: (d ? `<path d="${d}"/>` : "") + dark.map((s) => `<path class="${ink ? "dot" : "s lt"}" d="${s}"/>`).join("") + dots.map(([x, y, r]) => `<circle class="dot" cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(1.3, r * 0.85))}"/>`).join("") });
    if (pale.length) { l.svg = l.svg.replace(">", ">" + pale.map((s) => `<path d="${s}" fill="${C.light}"/>`).join("")); l.line = l.line.replace(">", ">" + pale.map((s) => `<path class="s lt" d="${s}"/>`).join("")); }
    if (main.length) (q.c ? own : plain).push(part);
    if (!q.c) return l;
    accent ??= q.c;
    return { ...l, line: l.line.replaceAll('class="s"', 'class="s ac"') };
  });
  const all = stack(...drawn), wrap = (s) => (whole ? `<g data-part="all">${s}</g>` : s);
  icons[name] = { name, label: more.label ?? say(name), group, story, color, ...(accent && { accent }), body, size,
    svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${wrap(all.svg)}</svg>`, glyph: wrap(all.glyph), line: wrap(all.line),
    parts: { ...(whole && { all: null }), ...Object.fromEntries(list.map(([p]) => [p, whole ? "all" : null])) },
    ...(more.glass ? { glass: more.glass } : own.length && plain.length ? { glass: { front: plain, back: own } } : {}), motion: steps };
};
