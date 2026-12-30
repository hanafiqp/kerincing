// The line style: every icon as strokes of one pen. A check is one stroke, not the outline of a fat
// check, and the main closed shape has one gap, so its line begins and ends somewhere.
//
// It is worked out from the `line` drawing and kept in the icon as a short list of changes:
//   pen: { 0: "M12 24 L20 32 L36 14", 2: [14.5, 6.5], 5: 0 }
// What the values mean, and the code that puts them in: penned() in studio/variants.js.
// tools/family/make.mjs calls penOf() for the icons it writes; tools/pen/run.mjs does the ones drawn by hand.
import { apply, parse } from "../draw/tree.mjs";
import { strokeOf, trail } from "../family/shape.mjs";
import { SHAPES } from "../../studio/variants.js";
import { KEEP, SIGNS, SHUT } from "./signs.mjs";

export const MAIN = 300; // a closed shape whose box is this big (square units) should have a gap
export const PEN = 2.6; // as weight("line") in studio/variants.js
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const wrapped = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

// ---- shapes as points ----
const num = (el, k) => parseFloat(el.attrs[k] ?? 0);
export function pathOf(el) {
  const r2 = (v) => +v.toFixed(3);
  if (el.tag === "path") return el.attrs.d ?? "";
  if (el.tag === "line") return `M${num(el, "x1")} ${num(el, "y1")} L${num(el, "x2")} ${num(el, "y2")}`;
  if (el.tag === "circle" || el.tag === "ellipse") { // begins at the right and runs clockwise, as a browser draws it
    const x = num(el, "cx"), y = num(el, "cy"), a = el.tag === "circle" ? num(el, "r") : num(el, "rx"), b = el.tag === "circle" ? a : num(el, "ry");
    return `M${r2(x + a)} ${y} A${a} ${b} 0 0 1 ${x} ${r2(y + b)} A${a} ${b} 0 0 1 ${r2(x - a)} ${y} A${a} ${b} 0 0 1 ${x} ${r2(y - b)} A${a} ${b} 0 0 1 ${r2(x + a)} ${y} Z`;
  }
  if (el.tag === "rect") {
    const x = num(el, "x"), y = num(el, "y"), w = num(el, "width"), h = num(el, "height"), rx = Math.min(w / 2, parseFloat(el.attrs.rx ?? el.attrs.ry ?? 0)), ry = Math.min(h / 2, parseFloat(el.attrs.ry ?? el.attrs.rx ?? 0));
    if (!rx || !ry) return `M${x} ${y} H${r2(x + w)} V${r2(y + h)} H${x} Z`;
    const a = (X, Y) => `A${rx} ${ry} 0 0 1 ${r2(X)} ${r2(Y)}`;
    return `M${r2(x + rx)} ${y} H${r2(x + w - rx)} ${a(x + w, y + ry)} V${r2(y + h - ry)} ${a(x + w - rx, y + h)} H${r2(x + rx)} ${a(x, y + h - ry)} V${r2(y + ry)} ${a(x + rx, y)} Z`;
  }
  return "M" + (el.attrs.points ?? "").trim().split(/[\s,]+/).map((v, i) => (i % 2 ? v : `${i ? "L" : ""}${v}`)).join(" ") + (el.tag === "polygon" ? " Z" : "");
}
// Every run of a path as evenly spaced points, with where it begins and whether it closes.
export function runs(d, step = 0.3) {
  const t = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) ?? [], out = [];
  let i = 0, p = [0, 0], s = [0, 0], c = "", ctl = null, cur = null, flags = false;
  const val = () => { if (flags && t[i].length > 1 && /^[01]/.test(t[i])) { const v = +t[i][0]; t[i] = t[i].slice(1); return v; } return parseFloat(t[i++]); };
  const add = (q) => { const l = dist(p, q), k = Math.max(1, Math.ceil(l / step)); if (l < 1e-6) return; for (let j = 1; j <= k; j++) cur.pts.push([p[0] + ((q[0] - p[0]) * j) / k, p[1] + ((q[1] - p[1]) * j) / k]); p = q; };
  const curve = (f, len) => { const k = Math.max(4, Math.ceil(len / step)); for (let j = 1; j <= k; j++) { const q = f(j / k); cur.pts.push(q); p = q; } };
  while (i < t.length) {
    if (/[a-zA-Z]/.test(t[i])) c = t[i++];
    const rel = c === c.toLowerCase(), C = c.toUpperCase(), o = rel ? p : [0, 0], pt = () => [o[0] + val(), o[1] + val()];
    if (C === "Z") { add(s); cur.closed = true; p = s; ctl = null; if (i < t.length && !/[a-zA-Z]/.test(t[i])) i++; continue; }
    if (C === "M") { p = s = pt(); cur = { pts: [p], closed: false }; out.push(cur); c = rel ? "l" : "L"; ctl = null; continue; }
    if (cur.closed) { cur = { pts: [p], closed: false }; out.push(cur); }
    if (C === "L") { add(pt()); ctl = null; } else if (C === "H") { add([o[0] + val(), p[1]]); ctl = null; } else if (C === "V") { add([p[0], o[1] + val()]); ctl = null; }
    else if (C === "C" || C === "S") { const a = p, b = C === "C" ? pt() : ctl?.[0] === "C" ? [2 * p[0] - ctl[1][0], 2 * p[1] - ctl[1][1]] : p, e = pt(), z = pt(); curve((q) => { const r = 1 - q; return [0, 1].map((k) => r ** 3 * a[k] + 3 * r * r * q * b[k] + 3 * r * q * q * e[k] + q ** 3 * z[k]); }, dist(a, b) + dist(b, e) + dist(e, z)); ctl = ["C", e]; }
    else if (C === "Q" || C === "T") { const a = p, b = C === "Q" ? pt() : ctl?.[0] === "Q" ? [2 * p[0] - ctl[1][0], 2 * p[1] - ctl[1][1]] : p, z = pt(); curve((q) => { const r = 1 - q; return [0, 1].map((k) => r * r * a[k] + 2 * r * q * b[k] + q * q * z[k]); }, dist(a, b) + dist(b, z)); ctl = ["Q", b]; }
    else if (C === "A") {
      let rx = Math.abs(val()), ry = Math.abs(val()); const phi = (val() * Math.PI) / 180; flags = true; const big = val(), sweep = val(); flags = false; const z = pt(), a = p; ctl = null;
      if (!rx || !ry || dist(a, z) < 1e-9) { add(z); continue; }
      const co = Math.cos(phi), si = Math.sin(phi), dx = (a[0] - z[0]) / 2, dy = (a[1] - z[1]) / 2, u = co * dx + si * dy, v = -si * dx + co * dy, over = (u / rx) ** 2 + (v / ry) ** 2;
      if (over > 1) { rx *= Math.sqrt(over); ry *= Math.sqrt(over); }
      const k = (big === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * v * v - ry * ry * u * u) / (rx * rx * v * v + ry * ry * u * u))), cu = (k * rx * v) / ry, cv = (-k * ry * u) / rx, cx = co * cu - si * cv + (a[0] + z[0]) / 2, cy = si * cu + co * cv + (a[1] + z[1]) / 2;
      const a0 = Math.atan2((v - cv) / ry, (u - cu) / rx); let da = Math.atan2((-v - cv) / ry, (-u - cu) / rx) - a0; if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
      curve((q) => { if (q === 1) return z; const w = a0 + da * q, X = rx * Math.cos(w), Y = ry * Math.sin(w); return [co * X - si * Y + cx, si * X + co * Y + cy]; }, Math.abs(da) * Math.max(rx, ry)); p = z;
    } else throw new Error(`path command ${c} in "${d}"`);
  }
  return out.filter((r) => r.pts.length > 1);
}
const inside = (q, pts) => { let w = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [c, d] = pts[j]; if (b > q[1] !== d > q[1] && q[0] < ((c - a) * (q[1] - b)) / (d - b) + a) w = !w; } return w; };
const within = (q, rs) => rs.reduce((w, r) => (r.closed && inside(q, r.pts) ? !w : w), false);
const box = (pts) => { const x = pts.map((p) => p[0]), y = pts.map((p) => p[1]), a = Math.min(...x), b = Math.min(...y); return { x: a, y: b, w: Math.max(...x) - a, h: Math.max(...y) - b }; };
const area = (pts) => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

// ---- a thin outline as the stroke down its middle ----
const cross = (a, b, c, d) => { // where the line a-b meets the line c-d
  const ex = b[0] - a[0], ey = b[1] - a[1], fx = d[0] - c[0], fy = d[1] - c[1], D = ex * fy - ey * fx; if (Math.abs(D) < 1e-6) return null;
  const t = ((c[0] - a[0]) * fy - (c[1] - a[1]) * fx) / D; return [a[0] + ex * t, a[1] + ey * t];
};
const thin = (a, by = 0.25) => { if (a.length < 3) return a; const s = a[0], e = a.at(-1), l = dist(s, e) || 1; let far = 0, at = 0; a.forEach((q, i) => { const g = Math.abs((e[0] - s[0]) * (q[1] - s[1]) - (e[1] - s[1]) * (q[0] - s[0])) / l; if (g > far) { far = g; at = i; } }); return far < by ? [s, e] : [...thin(a.slice(0, at + 1), by), ...thin(a.slice(at), by).slice(1)]; };
// For shapes no helper remembers: a strap, a stick, a bar, a block arrow. null if it is not one even band.
export function spine(pts, widest = 9) {
  const got = middle(pts, widest); if (!got) return null;
  // Nothing of the shape may get lost: its whole edge lies along the stroke.
  const on = runs(got.d).flatMap((r) => r.pts); return pts.every((q) => on.some((o) => dist(o, q) < got.w * 0.72 + 1.3)) ? got : null;
}
function middle(pts, widest) {
  const p = pts.slice(0, -1).filter((q, i, a) => !i || dist(q, a[i - 1]) > 0.02), N = p.length; if (N < 12) return null;
  const at = [0]; for (let i = 0; i < N; i++) at.push(at[i] + dist(p[i], p[(i + 1) % N])); const len = at[N], A = area(p), k = (i) => ((i % N) + N) % N;
  const sign = Math.sign(p.reduce((s, q, i) => { const r = p[k(i + 1)]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)), rough = (len - Math.sqrt(Math.max(0, len * len - 16 * A))) / 4;
  if (!(rough < widest * 1.25) || len / 2 / rough < 1.95) return null;
  // How far it is straight across, from every point of the edge, and the point half way.
  const across = p.map((q, i) => {
    const a = p[k(i - 2)], b = p[k(i + 2)], l = dist(a, b) || 1, u = [(-(b[1] - a[1]) / l) * sign, ((b[0] - a[0]) / l) * sign]; let best = Infinity, hit = -1;
    for (let j = 0; j < N; j++) { const c = p[j], d = p[k(j + 1)], ex = d[0] - c[0], ey = d[1] - c[1], D = u[0] * ey - u[1] * ex; if (Math.abs(D) < 1e-9) continue; const t = ((c[0] - q[0]) * ey - (c[1] - q[1]) * ex) / D, s = ((c[0] - q[0]) * u[1] - (c[1] - q[1]) * u[0]) / D; if (t > 0.3 && s >= 0 && s <= 1 && t < best) { best = t; hit = j; } }
    return { w: best, hit, m: [q[0] + (u[0] * best) / 2, q[1] + (u[1] * best) / 2] };
  });
  // Where it hardly changes: not the slope of an arrow head, or a round corner.
  const flat = across.map((a, i) => Math.abs(across[k(i + 2)].w - across[k(i - 2)].w) < 0.2 * dist(p[k(i + 2)], p[k(i - 2)]) + 0.02);
  // The width most of the edge agrees on.
  let w = 0, most = 0; for (const [j, { w: v }] of across.entries()) if (flat[j] && v < widest + 0.2) { const c = across.filter((a, i) => flat[i] && Math.abs(a.w - v) < 0.3).length; if (c > most) { most = c; w = v; } }
  if (!w || (most * len) / N < 1.5 * Math.min(w, 5) || most < N * 0.14) return null;
  const ok = across.map((a, i) => Math.abs(a.w - w) < w * 0.14 + 0.15 && flat[i]), start = ok.findIndex((v, i) => v && !ok[k(i - 1)]); if (start < 0) return null;
  // Its two long sides, each allowed to turn corners on the way.
  let sides = [], cur = null; const seg = (i, j) => { let s = 0; for (let q = i; q !== j; q = k(q + 1)) s += dist(p[q], p[k(q + 1)]); return s; };
  for (let q = 0; q < N; q++) { const i = k(start + q); if (!ok[i]) continue; if (cur && k(cur.at(-1) + 1) === i) cur.push(i); else sides.push((cur = [i])); }
  sides = sides.filter((s) => s.length > 2); if (sides.length < 2) return null;
  // Two stretches belong to different sides if the edge goes round an end between them: then straight across is just as far on as the next stretch.
  const back = Math.ceil((w * 0.6 * N) / len), round = (s, next) => { const j = Math.min(back, (s.length >> 1), (next.length >> 1)), e = s[s.length - 1 - j]; return Math.abs(seg(e, across[e].hit) - seg(e, next[j])) < w * 0.7 + 0.6; }, joined = [];
  for (const s of sides) { const l = joined.at(-1); if (l && !round(l.at(-1), s)) l.push(s); else joined.push([s]); }
  if (joined.length > 1 && !round(joined.at(-1).at(-1), joined[0][0])) joined[0] = [...joined.pop(), ...joined[0]];
  if (joined.length > 2) return web(sides.map((s) => thin(s.map((i) => across[i].m))), p, w, sides.reduce((v, s) => v + s.length, 0) / N);
  if (joined.length !== 2) return null;
  const size = (s) => s.reduce((v, q) => v + q.length, 0), [one, two] = size(joined[0]) >= size(joined[1]) ? joined : [joined[1], joined[0]]; if (size(two) < size(one) * 0.4) return null;
  // Down the middle, with a real corner where the edge broke off.
  const parts = one.map((s) => { const m = s.map((i) => across[i].m); return thin(m.length > 8 ? m.slice(2, -2) : m); }); let mid = parts[0];
  for (const q of parts.slice(1)) { const c = q.length > 1 && mid.length > 1 && cross(mid.at(-2), mid.at(-1), q[0], q[1]); mid = c && dist(c, mid.at(-1)) < w * 1.6 && dist(c, q[0]) < w * 1.6 ? [...mid.slice(0, -1), c, ...(q.length > 2 || dist(c, q[1]) > 0.5 ? q.slice(1) : [])] : [...mid, ...q]; }
  if (mid.length < 2) return null;
  // Each end: square or round, where the pen stops just inside; or an arrow head.
  const first = one[0][0], last = one.at(-1).at(-1), a2 = two[0][0], b2 = two.at(-1).at(-1), ends = [], heads = [];
  for (const [i, j, q, r] of [[last, a2, mid.at(-1), mid.at(-2)], [b2, first, mid[0], mid[1]]]) {
    const l = dist(q, r) || 1, u = [(q[0] - r[0]) / l, (q[1] - r[1]) / l], v = [-u[1], u[0]]; let fwd = 0, left = 0, right = 0, lf = 0, rf = 0, tip = 0;
    for (let e = i, c = 0; c < N; c++, e = k(e + 1)) { const d = [p[e][0] - q[0], p[e][1] - q[1]], f = d[0] * u[0] + d[1] * u[1], s = d[0] * v[0] + d[1] * v[1]; if (f > fwd) { fwd = f; tip = s; } if (s > left) { left = s; lf = f; } if (-s > right) { right = -s; rf = f; } if (e === j) break; }
    if (Math.max(left, right) < w * 0.72) { const go = Math.max(0, fwd - PEN / 2); ends.push([q[0] + u[0] * go, q[1] + u[1] * go]); continue; }
    if (Math.min(left, right) < Math.max(left, right) * 0.7 || Math.abs(tip) > w * 0.5 || fwd - (lf + rf) / 2 < 3) return null;
    const T = [q[0] + u[0] * (fwd - 1.5), q[1] + u[1] * (fwd - 1.5)], back = fwd - 1.5 - (lf + rf) / 2, side = (left + right) / 2, arm = Math.min(1, 15 / Math.hypot(back, side)) * 0.94, barb = (s) => [T[0] - u[0] * back * arm + v[0] * side * s * arm, T[1] - u[1] * back * arm + v[1] * side * s * arm];
    ends.push(T); heads.push([barb(1), T, barb(-1)]);
  }
  const straight = mid.length === 2 && !heads.length, long = dist(ends[0], ends[1]) + PEN;
  if (straight && long < w * 1.25) return null;
  const line = [ends[1], ...(mid.length > 2 ? mid.slice(1, -1) : []), ends[0]];
  // A bar is long for its width. A short one may still be: the last line of a text, if its neighbours are bars.
  return { d: [line, ...heads].map((l) => trail(l)).join(" "), w, bar: straight, sure: !straight || !(long < w * (w > 6.2 ? 2.9 : w > 4.2 ? 2.1 : 1.6) || (w > 7.8 && long < w * 6)), way: Math.atan2(ends[0][1] - ends[1][1], ends[0][0] - ends[1][0]) };
}
// Straight bars that cross or branch (a plus, a not-equal sign): every bar once, from end to end.
function web(mids, p, w, share) {
  if (share < 0.3 || mids.some((m) => m.length > 2)) return null;
  const bars = [];
  for (const [a, b] of mids.map((m) => [m[0], m.at(-1)]).sort((a, b) => dist(...b) - dist(...a))) {
    const l = dist(a, b); if (l < 0.6) continue; const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], off = (o, q) => Math.abs((q[0] - o.a[0]) * o.u[1] - (q[1] - o.a[1]) * o.u[0]);
    const same = bars.find((o) => Math.abs(o.u[0] * u[1] - o.u[1] * u[0]) < 0.14 && off(o, a) < 0.9 && off(o, b) < 0.9 && Math.min(...[a, b].flatMap((q) => [o.a, o.b].map((r) => dist(q, r)))) < w * 1.6);
    if (!same) { bars.push({ a, b, u }); continue; }
    const on = (q) => (q[0] - same.a[0]) * same.u[0] + (q[1] - same.a[1]) * same.u[1], v = [0, on(same.b), on(a), on(b)], o = same.a; same.a = [o[0] + same.u[0] * Math.min(...v), o[1] + same.u[1] * Math.min(...v)]; same.b = [o[0] + same.u[0] * Math.max(...v), o[1] + same.u[1] * Math.max(...v)];
  }
  if (bars.length < 2 || bars.length > 7) return null;
  const line = bars.map((o) => {
    const end = (q, u) => { // on to the edge, or to the bar it grows from
      let t = 0; while (t < 14 && inside([q[0] + u[0] * (t + 0.1), q[1] + u[1] * (t + 0.1)], p)) t += 0.1; let go = Math.max(0, t - PEN / 2);
      for (const z of bars) if (z !== o) { const c = cross(q, [q[0] + u[0], q[1] + u[1]], z.a, z.b); if (!c) continue; const f = (c[0] - q[0]) * u[0] + (c[1] - q[1]) * u[1], g = (c[0] - z.a[0]) * z.u[0] + (c[1] - z.a[1]) * z.u[1]; if (f > -0.3 && f < t + 0.1 && g > -w && g < dist(z.a, z.b) + w && t - f < w * 0.75) go = Math.min(go, Math.max(0, f)); }
      return [q[0] + u[0] * go, q[1] + u[1] * go];
    };
    return [end(o.a, [-o.u[0], -o.u[1]]), end(o.b, o.u)];
  });
  return { d: line.map((l) => trail(l)).join(" "), w };
}
// A ring of even width: the circle, square or letter down its middle.
function hoop(rs, widest) {
  if (rs.length !== 2 || !rs[0].closed || !rs[1].closed) return null;
  const [o, i] = area(rs[0].pts) > area(rs[1].pts) ? rs : [rs[1], rs[0]]; if (!inside(i.pts[0], o.pts)) return null;
  const near = i.pts.slice(1).map((q) => o.pts.reduce((b, r) => { const d = dist(q, r); return d < b[0] ? [d, r] : b; }, [Infinity])), ws = near.map((b) => b[0]).sort((a, b) => a - b), w = ws[ws.length >> 1];
  if (w > widest || ws[0] < w * 0.72 || ws.at(-1) > w * 1.3 + 0.2 || o.pts.some((q) => !i.pts.some((r) => dist(q, r) < w * 1.45 + 0.4))) return null;
  const mid = i.pts.slice(1).map((q, j) => [(q[0] + near[j][1][0]) / 2, (q[1] + near[j][1][1]) / 2]).filter((q, j, a) => !j || dist(q, a[j - 1]) > 0.1), half = mid.length >> 1;
  return trail([...thin(mid.slice(0, half + 1), 0.08), ...thin([...mid.slice(half), mid[0]], 0.08).slice(1)]);
}

// ---- one icon ----
const SEEN = (el) => { for (let e = el; e; e = e.parentElement) if (parseFloat(e.attrs.opacity ?? 1) < 0.05) return false; return true; };
// The stroke for a whole path: remembered, or found run by run. null: it stays an outline.
function strokes(d, widest, look) {
  const known = strokeOf(d); if (known) return known.w <= widest ? known.d : null;
  if (!look) return (d.match(/M[^M]*/g) ?? []).map((q) => strokeOf(q)).reduce((a, k) => (a != null && k && k.w <= widest ? (a ? `${a} ${k.d}` : k.d) : null), "") || null;
  const ring = hoop(runs(d), widest); if (ring) return ring;
  const got = (d.match(/M[^M]*/g) ?? []).map((q) => { const k = strokeOf(q); if (k) return k.w <= widest ? k.d : null; const r = runs(q); const s = r.length === 1 && r[0].closed ? spine(r[0].pts, widest) : null; return s?.sure === false ? null : s?.d ?? null; });
  return got.length && got.every(Boolean) ? got.join(" ") : null;
}
const invert = ([a, b, c, d, e, f]) => { const k = a * d - b * c || 1e-9; return [d / k, -b / k, -c / k, a / k, (c * f - d * e) / k, (b * e - a * f) / k]; };
function arrowHead(pts, ends) {
  const b = box(pts); if (Math.max(b.w, b.h) > 26 || Math.min(b.w, b.h) < 4) return null;
  // Three corners: the point farthest from the middle, the one farthest from that, and the one farthest from the line between them.
  const mid = [b.x + b.w / 2, b.y + b.h / 2], most = (f) => pts.reduce((m, q) => (f(q) > f(m) ? q : m)), A = most((q) => dist(q, mid)), B = most((q) => dist(q, A)), off = (q) => Math.abs((B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0])), C = most(off), full = off(C) / 2;
  if (!(area(pts) < full * 1.3 && area(pts) > full * 0.86)) return null;
  for (const [T, L, R] of [[A, B, C], [B, A, C], [C, A, B]]) {
    if (Math.abs(dist(T, L) - dist(T, R)) > 0.22 * dist(T, L)) continue;
    const base = [(L[0] + R[0]) / 2, (L[1] + R[1]) / 2], h = dist(T, base), u = [(T[0] - base[0]) / h, (T[1] - base[1]) / h], from = ends.find(([e, prev]) => { const l = dist(e, prev) || 1; const s = (e[0] - base[0]) * u[0] + (e[1] - base[1]) * u[1]; return s > -4.4 && s < h && Math.abs((e[0] - base[0]) * u[1] - (e[1] - base[1]) * u[0]) < 2 && ((e[0] - prev[0]) * u[0] + (e[1] - prev[1]) * u[1]) / l > 0.75; }); if (!from) continue;
    const tip = [T[0] - u[0] * 1.6, T[1] - u[1] * 1.6], barb = (q) => { const l = dist(q, tip), k = (l - 1) / l; return [tip[0] + (q[0] - tip[0]) * k, tip[1] + (q[1] - tip[1]) * k]; };
    return [[from[0], tip], [barb(L), tip, barb(R)]];
  }
  return null;
}
export function penOf(icon) {
  const root = parse(icon.line), els = root.querySelectorAll(SHAPES), widest = els.length < 4 ? 13.5 : 9.6, pen = {}, own = SIGNS[icon.name] ?? {}, m = (el) => { const c = el.getCTM(); return [c.a, c.b, c.c, c.d, c.e, c.f]; };
  const list = els.map((el, i) => {
    const kind = el.closest(".lit") ? "lit" : el.classes.includes("dot") ? "dot" : el.classes.includes("s") ? "s" : "ink", d = pathOf(el), M = m(el), it = { i, el, kind, d, M, seen: SEEN(el) && !el.closest(".dt") };
    const kept = KEEP.test(icon.name), look = !kept && !el.closest("[data-part=mark]"), alone = kind === "s" && look && !(i in own) && !strokeOf(d) ? runs(d) : [];
    if (alone.length === 1 && alone[0].closed) { const s = spine(alone[0].pts, widest); if (s?.bar) it.bar = s; }
    if (kind === "s" && !kept && !(i in own) && !it.bar) { const line = strokes(d, widest, look); if (line) { pen[i] = line; it.kind = "ink"; it.d = line; } }
    if (i in own) { pen[i] = own[i]; if (own[i] === 0) it.seen = false; else if (typeof own[i] === "string") { it.kind = "ink"; it.d = own[i]; } }
    return it;
  });
  // Bars as wide as each other, side by side, are drawn the same way: all as strokes, or all as boxes.
  const along = (a, b) => Math.abs(a.w - b.w) < 0.5 && Math.abs(Math.sin(a.way - b.way)) < 0.1, bars = list.filter((it) => it.bar);
  for (const it of bars) if (bars.some((o) => o.bar.sure && along(o.bar, it.bar))) it.line = it.bar.d;
  for (const it of list) { if (it.line) { pen[it.i] = it.d = it.line; it.kind = "ink"; } it.runs = runs(it.d).map((r) => ({ ...r, abs: r.pts.map((p) => apply(it.M, p)) })); }
  // A filled head on the end of a line becomes two strokes, and the line runs on to its tip.
  for (const it of list) {
    if (it.kind !== "s" || it.i in own || it.runs.length !== 1 || !it.runs[0].closed) continue;
    const head = arrowHead(it.runs[0].abs, list.filter((o) => o.kind === "ink" && o.seen).flatMap((o) => o.runs.filter((r) => !r.closed).flatMap((r) => [[r.abs[0], r.abs[Math.min(4, r.abs.length - 1)]], [r.abs.at(-1), r.abs.at(-Math.min(5, r.abs.length))]])));
    if (!head) continue;
    const back = invert(it.M), d = head.map((l) => trail(l.map((q) => apply(back, q)))).join(" ");
    pen[it.i] = d; it.d = d; it.kind = "ink"; it.runs = runs(d).map((r) => ({ ...r, abs: r.pts.map((p) => apply(it.M, p)) }));
  }
  if (SHUT.test(icon.name) || Object.values(own).some(Array.isArray)) return pen;
  // Two outlines close together, one inside the other, would run into one thick line: the inner one goes.
  // Not if it is all there is of a part: the level of a battery says how full it is, and it moves.
  const alone = (b) => { const p = b.el.closest("[data-part]"); return !!p && !list.some((o) => o !== b && o.seen && p.contains(o.el)); };
  for (const a of list) for (const b of list) {
    if (a.i >= b.i || a.kind !== "s" || b.kind !== "s" || !a.seen || !b.seen || a.runs.length !== 1 || b.runs.length !== 1 || b.i in own) continue;
    const A = a.runs[0].abs, B = b.runs[0].abs.filter((_, i) => i % 4 === 0); if (area(b.runs[0].abs) < 150 || !B.every((q) => inside(q, A))) continue;
    if (B.filter((q) => A.some((r) => dist(q, r) < 4.3)).length > B.length * 0.92 && !alone(b)) { pen[b.i] = 0; b.seen = false; }
  }
  // What can be seen of every line, from the back to the front.
  const paper = (it) => it.kind === "s" && it.seen, cover = (it) => it.runs.map((r) => ({ pts: r.abs, closed: true }));
  const hides = list.map((it) => (paper(it) ? cover(it) : null)), hidden = (q, from, deep = 0) => { for (let j = from + 1; j < list.length; j++) if (hides[j] && within(q, hides[j]) && !(deep && hides[j].some((r) => r.pts.some((o) => Math.abs(o[0] - q[0]) < deep && Math.abs(o[1] - q[1]) < deep)))) return true; return false; };
  const ink = list.map((it, j) => (it.seen ? it.runs.flatMap((r) => r.abs.filter((_, k) => k % 2 === 0).filter((q) => !hidden(q, j, 1.4))) : []));
  // A closed line can open: the biggest shape first, and a second one nearly as big.
  const shapes = list.filter((it) => it.seen && it.runs.length && it.runs[0].closed && (it.kind === "s" ? it.runs.length === 1 : it.kind === "ink" && it.runs.length === 1)).map((it) => { const r = it.runs[0], b = box(r.abs); return { it, r, b, size: b.w * b.h, len: r.pts.reduce((s, p, i) => (i ? s + dist(p, r.pts[i - 1]) : 0), 0) }; }).filter((s) => s.len >= 34).sort((a, b) => b.size - a.size);
  let first = null;
  for (const s of shapes) {
    if (first && s.size < first.size * 0.4) break;
    const at = opening(s, list, ink, hidden); if (!at) continue;
    if (first && dist(at.mid, first.mid) < 13) continue;
    pen[s.it.i] = typeof pen[s.it.i] === "string" ? [...at.gap, pen[s.it.i]] : at.gap; ink[s.it.i] = ink[s.it.i].filter((q) => dist(q, at.mid) > 3);
    if (first) break; first = { ...s, mid: at.mid };
  }
  // A wavy, spiky or crowded edge has no calm place. Then the gap may take a bend, on a shape big enough to be the main one.
  const drawn = list.some((it) => it.seen && it.kind === "ink" && it.runs.some((r) => !r.closed));
  if (!first) for (const s of shapes.slice(0, 2)) if (!drawn || s.size >= MAIN) { const at = opening(s, list, ink, hidden, true); if (at) { pen[s.it.i] = typeof pen[s.it.i] === "string" ? [...at.gap, pen[s.it.i]] : at.gap; break; } }
  return pen;
}
// The calmest place for a gap: in plain sight, no corner, nothing close by, and up on the right if it can be.
function opening({ it, r, b, len }, list, ink, hidden, loose = false) {
  const P = r.pts, Q = r.abs, N = P.length - 1, at = [0]; for (let i = 1; i <= N; i++) at.push(at[i - 1] + dist(P[i], P[i - 1]));
  const gap = Math.min(7.4, Math.max(6.2, len * 0.05 + 2)), clear = 1.6, c = [b.x + b.w / 2, b.y + b.h / 2], k = (i) => ((i % N) + N) % N;
  const head = Array.from({ length: N }, (_, i) => Math.atan2(Q[k(i + 1)][1] - Q[i][1], Q[k(i + 1)][0] - Q[i][0])), bendAt = head.map((h, i) => Math.abs(wrapped(h - head[k(i - 1)])));
  const others = ink.flatMap((pts, j) => (j === it.i ? [] : pts)); let best = null;
  for (let s = gap / 2 + 0.2; s < len - gap / 2 - 0.2; s += 0.6) { // never across the point where the path begins
    const from = s - gap / 2 - clear, to = s + gap / 2 + clear, idx = [];
    let i0 = at.findIndex((v) => v >= ((from % len) + len) % len); if (i0 < 0) i0 = 0;
    for (let i = i0, run = 0; run < to - from; i++) { idx.push(k(i)); run += dist(P[k(i)], P[k(i + 1)]); if (idx.length > N) break; }
    if (idx.length > N * 0.5) return null;
    let turn = 0, sharp = 0; idx.forEach((i, j) => { turn += bendAt[i]; let near = 0; for (let q = j; q < Math.min(idx.length, j + 5); q++) near += bendAt[idx[q]]; sharp = Math.max(sharp, near); });
    if (sharp > (loose ? 1.5 : 0.62) || turn > (loose ? 3 : 1.5)) continue;
    if (idx.some((i, j) => j % 2 === 0 && hidden(Q[i], it.i))) continue;
    const mid = Q[idx[idx.length >> 1]], span = new Set(idx); for (let e = 1; e < 9 / 0.3; e++) { span.add(k(idx[0] - e)); span.add(k(idx.at(-1) + e)); }
    let near = Infinity; for (const o of others) { if (Math.abs(o[0] - mid[0]) > 14 || Math.abs(o[1] - mid[1]) > 14) continue; for (let j = 0; j < idx.length; j += 3) near = Math.min(near, dist(o, Q[idx[j]])); }
    for (let i = 0; i < N; i += 2) if (!span.has(i)) near = Math.min(near, dist(Q[i], mid) - 1);
    if (near < (loose ? 2.8 : 3.4)) continue;
    const way = Math.atan2(-(mid[1] - c[1]) / (b.h || 1), (mid[0] - c[0]) / (b.w || 1)), off = Math.abs(wrapped(way - 0.6)) / Math.PI; // 0.6: up a little from straight right
    const cost = off * 2.2 + turn * (loose ? 1.2 : 0.35) + Math.max(0, 6 - near) * 0.12;
    if (!best || cost < best.cost) best = { cost, mid, s };
  }
  if (!best) return null;
  const a = best.s - gap / 2;
  return { mid: best.mid, gap: [+a.toFixed(1), +gap.toFixed(1)] };
}
export const penText = (pen) => `{ ${Object.entries(pen).map(([i, v]) => `${i}: ${Array.isArray(v) ? `[${v.map((q) => JSON.stringify(q)).join(", ")}]` : JSON.stringify(v)}`).join(", ")} }`.replace("{  }", "{}");
