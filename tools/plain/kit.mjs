// What the simple icons are drawn with: one even line, 3.8 units wide on the 48 grid
// (1.9 px at 24 px), few details, readable at 16 px. Paint and line width come from the style, never from here.
import { parse } from "../draw/tree.mjs";
import { pathOf, runs } from "../pen/pen.mjs";

export const PEN = 3.8; // as weight() in studio/variants.js for simple icons
const r = (v) => +v.toFixed(2), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** A path. */ export const P = (d) => `<path d="${d}"/>`;
/** A box: x, y, width, height, corner. */ export const R = (x, y, w, h, q = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"/>`;
/** A circle. */ export const C = (x, y, q) => `<circle cx="${x}" cy="${y}" r="${q}"/>`;
/** A filled dot. */ export const dot = (x, y, q = 2.4) => `<circle class="dot" cx="${x}" cy="${y}" r="${q}"/>`;
/** A shape filled with the line color. Rare: half a moon, a stop button. */ export const full = (d) => `<path class="full" d="${d}"/>`;
/** What moves together. The name is a part of the icon (see its `parts`), so its motion moves this. */
export const part = (name, ...shapes) => `<g data-part="${name}">${shapes.join("")}</g>`;
/** Turn (a, degrees), size (s) and shift (x, y) a path of M, L, C and Z. The line keeps its width. */
export const mv = (d, { a = 0, s = 1, x = 0, y = 0, cx = 24, cy = 24 } = {}) => {
  if (/[^MLCZ\d\s,.\-]/.test(d)) throw new Error(`mv() takes absolute M, L, C and Z only: ${d}`);
  const t = (a * Math.PI) / 180;
  return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, p, q) => { const u = (p - cx) * s, v = (q - cy) * s; return `${r(cx + u * Math.cos(t) - v * Math.sin(t) + x)} ${r(cy + u * Math.sin(t) + v * Math.cos(t) + y)}`; });
};

/** Make a whole drawing smaller or larger (s) about the middle, and shift it (x, y). Any path; the line keeps its width. */
export function fit(markup, { s = 1, x = 0, y = 0 } = {}) {
  if (s === 1 && !x && !y) return markup;
  const X = (v) => r((v - 24) * s + 24 + x), Y = (v) => r((v - 24) * s + 24 + y), k = (v) => r(v * s), AT = { M: "XY", L: "XY", T: "XY", H: "X", V: "Y", C: "XYXYXY", S: "XYXY", Q: "XYXY", A: "kkaffXY", Z: "" };
  const path = (d) => {
    const t = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)/g) ?? []; let out = "", i = 0, c = "", first = true;
    while (i < t.length) {
      if (/[a-zA-Z]/.test(t[i])) c = t[i++]; const abs = c === c.toUpperCase() || (first && c === "m"), how = AT[c.toUpperCase()]; if (how == null) throw new Error(`fit(): ${c}`); first = false;
      const v = []; for (const h of how) { if (h === "f" && t[i].length > 1) { v.push(t[i][0]); t[i] = t[i].slice(1); continue; } const q = +t[i++]; v.push(h === "a" || h === "f" ? q : !abs || h === "k" ? k(q) : h === "X" ? X(q) : Y(q)); }
      out += `${out ? " " : ""}${c}${v.join(" ")}`; if (c === "M") c = "L"; if (c === "m") c = "l";
    }
    return out;
  };
  const tree = parse(markup);
  for (const e of tree.querySelectorAll("path, circle, rect")) { const a = e.attrs; if (a.d) a.d = path(a.d); for (const [n, f] of [["cx", X], ["cy", Y], ["x", X], ["y", Y], ["width", k], ["height", k], ["rx", k]]) if (a[n] != null) a[n] = f(+a[n]); if (a.r != null && !e.classes.includes("dot")) a.r = k(+a.r); }
  return tree.children[0].children.join("");
}

// ---- signs in the lower right corner ----
export const SIGN = {
  check: P("M29.5 37 L34.5 42 L43.5 31.5"), plus: P("M36.5 29.5 V43.5 M29.5 36.5 H43.5"), minus: P("M29.5 36.5 H43.5"), x: P("M31.5 31.5 L42 42 M42 31.5 L31.5 42"),
  search: C(34.5, 34.5, 5.6) + P("M38.8 38.8 L43.5 43.5"), clock: C(35, 35, 9) + part("hands", P("M35 30.8 V35.4 L38 37.4")), user: C(36.5, 32, 4) + P("M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"),
  lock: R(29, 34.5, 15, 9.6, 2) + part("shackle", P("M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5")), down: P("M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"), up: P("M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"),
  edit: P("M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"), star: P("M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"), dollar: P("M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41 M36.5 27.8 V30 M36.5 43.4 V45.6"),
  heart: P("M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"), code: P("M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"),
};
export const near = (pts, tol) => { // fewer points, at most tol away from the line
  if (pts.length < 3) return pts; const s = pts[0], e = pts.at(-1), l = dist(s, e); let far = 0, at = 0;
  pts.forEach((q, i) => { const g = l < 1e-6 ? dist(q, s) : Math.abs((e[0] - s[0]) * (q[1] - s[1]) - (e[1] - s[1]) * (q[0] - s[0])) / l; if (g > far) { far = g; at = i; } });
  return far < tol ? [s, e] : [...near(pts.slice(0, at + 1), tol), ...near(pts.slice(at), tol).slice(1)];
};
/** Take away what lies closer than `room` to `sign` (its middle lines), so the sign stands free. Works on any drawing, also with parts. */
/** What cut() was given and what it returned. The solid style needs the drawing before the cut. */
export const uncut = [];
/** back: a closed path, for a sign that needs all of its outline free and not only its strokes. */
export function cut(markup, sign, room = 6.4, back = "") {
  const left = away(markup, back ? sign + P(back) : sign, room); uncut.push({ left, markup, sign, back }); return left;
}
function away(markup, sign, room) {
  const stop = parse(sign).querySelectorAll("path, circle, rect").flatMap((e) => runs(pathOf(e), 0.5).flatMap((q) => q.pts)), hit = (p) => stop.some((q) => dist(p, q) < room), tree = parse(markup);
  // A closed sign (a clock, a lens) also hides what is inside it.
  const rings = parse(sign).querySelectorAll("path, circle, rect").flatMap((e) => runs(pathOf(e), 0.5).filter((q) => q.closed).map((q) => q.pts));
  const inside = (p) => rings.some((v) => { let w = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const [a, b] = v[i], [c, d] = v[j]; if (b > p[1] !== d > p[1] && p[0] < ((c - a) * (p[1] - b)) / (d - b) + a) w = !w; } return w; });
  const gone = (p) => hit(p) || inside(p);
  for (const e of tree.querySelectorAll("path, circle, rect")) {
    if (e.classes.includes("dot")) { if (gone([+e.attrs.cx, +e.attrs.cy])) e.drop = true; continue; }
    const all = runs(pathOf(e), 0.25); if (!all.some((q) => q.pts.some(gone))) continue;
    const out = [];
    for (const q of all) {
      let pts = q.pts; if (!pts.some(gone)) { out.push([near(pts, 0.03), q.closed]); continue; }
      if (q.closed) { const i = pts.findIndex(gone); pts = [...pts.slice(i), ...pts.slice(0, i + 1)]; }
      let now = []; const done = () => { let l = 0; for (let k = 1; k < now.length; k++) l += dist(now[k - 1], now[k]); if (l > 2.2) out.push([near(now, 0.03), false]); now = []; };
      for (const p of pts) gone(p) ? done() : now.push(p); done();
    }
    if (!out.length) { e.drop = true; continue; }
    const { class: cls } = e.attrs; e.tag = "path"; e.attrs = { ...(cls && { class: cls }), d: out.map(([p, shut]) => `M${p.map((v) => v.map(r).join(" ")).join(" L")}${shut ? " Z" : ""}`).join(" ") };
  }
  const strip = (n) => { n.children = n.children.filter((c) => !c.drop); n.children.forEach(strip); }; strip(tree);
  return tree.children[0].children.join("");
}
/** A thing with a sign in the corner: pair(drawing, "check"). The sign is the part "mark". */
export const pair = (markup, sign, { room, mark = "mark" } = {}) => { const s = SIGN[sign] ?? sign; return cut(markup, s, room) + part(mark, s); };
