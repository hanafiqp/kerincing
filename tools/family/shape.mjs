// Drawing helpers for tools/family: every one returns path data (or points) on the 48 x 48 grid.
export const n = (v) => String(+Number(v).toFixed(2)).replace(/^(-?)0\./, "$1.");
export const disc = (x, y, r) => `M${n(x - r)} ${n(y)} A${n(r)} ${n(r)} 0 1 0 ${n(x + r)} ${n(y)} A${n(r)} ${n(r)} 0 1 0 ${n(x - r)} ${n(y)} Z`;
export const box = (x, y, w, h, r) => `M${n(x + r)} ${n(y)} H${n(x + w - r)} A${r} ${r} 0 0 1 ${n(x + w)} ${n(y + r)} V${n(y + h - r)} A${r} ${r} 0 0 1 ${n(x + w - r)} ${n(y + h)} H${n(x + r)} A${r} ${r} 0 0 1 ${n(x)} ${n(y + h - r)} V${n(y + r)} A${r} ${r} 0 0 1 ${n(x + r)} ${n(y)} Z`;
// Shapes that are one stroke of a pen remember it: outline -> { d: the line down its middle, w: how thick it was }.
// The line style draws that stroke instead of the outline (tools/pen).
const PEN = new Map(), key = (d) => d.replace(/\s+/g, " ").trim();
export const stroke = (d, line, w) => { PEN.set(key(d), { d: line, w }); return d; };
export const strokeOf = (d) => PEN.get(key(d));
const moved = (from, to, f, k = 1) => { const p = strokeOf(from); return p ? stroke(to, key(f(p.d)), p.w * k) : to; };
// Points as an open line (or a loop, if it ends where it starts): real corners stay, gentle bends run smooth.
export const trail = (pts, round = 0) => { // round: how far before a corner it starts to turn
  const p = pts.filter((q, i) => !i || Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) > 0.05), z = p.at(-1), loop = p.length > 3 && Math.hypot(z[0] - p[0][0], z[1] - p[0][1]) < 0.1, xy = (q) => `${n(q[0])} ${n(q[1])}`;
  if (loop) p.pop();
  const N = p.length, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), toward = (a, b, l) => { const k = l / far(a, b); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  const turnAt = (a, q, c) => { const t = Math.abs(Math.atan2(c[1] - q[1], c[0] - q[0]) - Math.atan2(q[1] - a[1], q[0] - a[0])); return Math.min(t, 2 * Math.PI - t); };
  // Every bend: where the curve begins, its corner, where it ends. A sharp one is just the corner.
  const bends = p.map((q, i) => {
    const a = p[i - 1] ?? (loop ? p[N - 1] : null), c = p[i + 1] ?? (loop ? p[0] : null); if (!a || !c) return [q];
    const t = turnAt(a, q, c), short = Math.min(far(a, q), far(q, c)), l = t > 0.3 && round > 1.6 ? Math.min(round, short / 2) : t > 0.75 || (t > 0.3 && short > 5) ? 0 : short / 2;
    return l > 0.05 && t > 0.01 ? [toward(q, a, l), q, toward(q, c, l)] : [q];
  });
  let at = bends[0].at(-1), d = `M${xy(at)}`; const line = (q) => { if (far(at, q) > 0.03) d += ` L${xy(q)}`; at = q; };
  for (const [s, q, e] of loop ? [...bends.slice(1), bends[0]] : bends.slice(1)) { line(s); if (q) { d += ` Q${xy(q)} ${xy(e)}`; at = e; } }
  return loop ? d + " Z" : d;
};
export const cap = (x1, y1, x2, y2, w) => { // a line with round ends, as a shape
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, dx = ((x2 - x1) / L) * (w / 2), dy = ((y2 - y1) / L) * (w / 2), r = n(w / 2);
  const reach = L > 0.1 ? Math.max(0, w / 2 - 1.5) / (w / 2) : 0, ex = dx * reach, ey = dy * reach; // the pen is thinner, so its line runs a little longer
  return stroke(`M${n(x1 - dy)} ${n(y1 + dx)} A${r} ${r} 0 0 1 ${n(x1 + dy)} ${n(y1 - dx)} L${n(x2 + dy)} ${n(y2 - dx)} A${r} ${r} 0 0 1 ${n(x2 - dy)} ${n(y2 + dx)} Z`, `M${n(x1 - ex)} ${n(y1 - ey)} L${n(x2 + ex)} ${n(y2 + ey)}`, w);
};
export const polar = (x, y, r, a) => [x + r * Math.cos((a * Math.PI) / 180), y + r * Math.sin((a * Math.PI) / 180)];
export const arc = (x, y, r, a, b) => { const [p, q] = polar(x, y, r, a), [u, v] = polar(x, y, r, b); return `M${n(p)} ${n(q)} A${n(r)} ${n(r)} 0 ${b - a > 180 ? 1 : 0} 1 ${n(u)} ${n(v)}`; };
export const band = (x, y, r, w, a, b) => { // an arc with thickness, as a shape
  const [p, q] = polar(x, y, r + w / 2, a), [u, v] = polar(x, y, r + w / 2, b), [s, t] = polar(x, y, r - w / 2, b), [k, l] = polar(x, y, r - w / 2, a), big = b - a > 180 ? 1 : 0;
  return stroke(`M${n(p)} ${n(q)} A${n(r + w / 2)} ${n(r + w / 2)} 0 ${big} 1 ${n(u)} ${n(v)} L${n(s)} ${n(t)} A${n(r - w / 2)} ${n(r - w / 2)} 0 ${big} 0 ${n(k)} ${n(l)} Z`, arc(x, y, r, a, b), w);
};
const slide = (d, dx, dy) => d.replace(/([MLHVACQ])([^A-Z]*)/g, (_, c, raw) => {
  const v = raw.trim().split(/[\s,]+/).map(Number);
  if (c === "H") return `H${n(v[0] + dx)} `; if (c === "V") return `V${n(v[0] + dy)} `;
  if (c === "A") return `A${v.slice(0, 5).join(" ")} ${n(v[5] + dx)} ${n(v[6] + dy)} `;
  return c + v.map((q, i) => n(q + (i % 2 ? dy : dx))).join(" ") + " ";
});
export const shift = (d, dx, dy) => moved(d, slide(d, dx, dy), (l) => slide(l, dx, dy));
export const puff = (cs) => { // a cloud: circles left to right, first and last on the base line
  const meet = ([x1, y1, r1], [x2, y2, r2]) => { const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), a = (d * d + r1 * r1 - r2 * r2) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), px = x1 + (a * dx) / d, py = y1 + (a * dy) / d, ox = (h * dy) / d, oy = (-h * dx) / d; return py + oy < py - oy ? [px + ox, py + oy] : [px - ox, py - oy]; };
  const a = cs[0], z = cs.at(-1), pts = [[a[0], a[1] + a[2]], ...cs.slice(1).map((c, i) => meet(cs[i], c)), [z[0], z[1] + z[2]]], ang = (p, c) => Math.atan2(p[1] - c[1], p[0] - c[0]);
  return cs.reduce((d, c, i) => { let s = ang(pts[i + 1], c) - ang(pts[i], c); while (s < 0) s += 2 * Math.PI; return `${d} A${c[2]} ${c[2]} 0 ${s > Math.PI ? 1 : 0} 1 ${n(pts[i + 1][0])} ${n(pts[i + 1][1])}`; }, `M${n(pts[0][0])} ${n(pts[0][1])}`) + " Z";
};
export const gear = (x, y, r, teeth = 8) => { let d = ""; for (let i = 0; i < teeth; i++) { const a = (360 / teeth) * i; for (const [o, k] of [[-0.29, 0.76], [-0.19, 1], [0.19, 1], [0.29, 0.76]]) { const [p, q] = polar(x, y, r * k, a + (360 / teeth) * o * 1.02); d += `${d ? "L" : "M"}${n(p)} ${n(q)} `; } } return d + "Z"; };
export const star = (x, y, r) => { let d = ""; for (let i = 0; i < 10; i++) { const [p, q] = polar(x, y, i % 2 ? r * 0.5 : r, -90 + 36 * i); d += `${i ? "L" : "M"}${n(p)} ${n(q)} `; } return d + "Z"; };
export const heart = (x, y, k) => `M${n(x)} ${n(y + 6 * k)} C${n(x - 3.4 * k)} ${n(y + 3.6 * k)} ${n(x - 7 * k)} ${n(y + 0.8 * k)} ${n(x - 7 * k)} ${n(y - 2.4 * k)} C${n(x - 7 * k)} ${n(y - 6.6 * k)} ${n(x - 1.8 * k)} ${n(y - 7.4 * k)} ${n(x)} ${n(y - 3.6 * k)} C${n(x + 1.8 * k)} ${n(y - 7.4 * k)} ${n(x + 7 * k)} ${n(y - 6.6 * k)} ${n(x + 7 * k)} ${n(y - 2.4 * k)} C${n(x + 7 * k)} ${n(y + 0.8 * k)} ${n(x + 3.4 * k)} ${n(y + 3.6 * k)} ${n(x)} ${n(y + 6 * k)} Z`;
export const person = (x, y, k) => ({ head: disc(x, y - 3.4 * k, 3.3 * k), body: `M${n(x - 6.4 * k)} ${n(y + 6.6 * k)} V${n(y + 5.6 * k)} A${n(4.8 * k)} ${n(4.8 * k)} 0 0 1 ${n(x - 1.6 * k)} ${n(y + 1.2 * k)} H${n(x + 1.6 * k)} A${n(4.8 * k)} ${n(4.8 * k)} 0 0 1 ${n(x + 6.4 * k)} ${n(y + 5.6 * k)} V${n(y + 6.6 * k)} Z` });
export const turn = (pts, deg, x = 24, y = 24) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([p, q, r]) => [x + (p - x) * c - (q - y) * s, y + (p - x) * s + (q - y) * c, r]); };
// A polygon with every corner rounded; a point's third number is its own radius.
export const poly = (pts, r = 4) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(p[2] ?? r, la / 2, lb / 2);
  return `${i ? "L" : "M"}${n(p[0] + ((a[0] - p[0]) * k) / la)} ${n(p[1] + ((a[1] - p[1]) * k) / la)} Q${n(p[0])} ${n(p[1])} ${n(p[0] + ((b[0] - p[0]) * k) / lb)} ${n(p[1] + ((b[1] - p[1]) * k) / lb)}`;
}).join(" ") + " Z";
// A line w thick through the points, as a polygon. Ends get radius `end` (or [first, last]), bends `bend`. A line that ends where it starts becomes a ring.
export const thick = (pts, w, end = w * 0.36, bend = 1.2) => {
  const z = pts.at(-1), closed = pts.length > 3 && Math.hypot(z[0] - pts[0][0], z[1] - pts[0][1]) < 0.01;
  if (closed) { const p = pts.slice(0, -1), N = p.length, side = (k) => p.map(([x, y], i) => { const a = p[(i + N - 1) % N], b = p[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x - ((b[1] - a[1]) / l) * k, y + ((b[0] - a[0]) / l) * k]; }); return stroke(`${poly(side(w / 2), 9)} ${poly(side(-w / 2).reverse(), 9)}`, trail(pts, 9), w); }
  const L = [], R = [], unit = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [-(v[1] - u[1]) / l, (v[0] - u[0]) / l]; };
  pts.forEach((p, i) => {
    const a = pts[i - 1], b = pts[i + 1], u = unit(a ?? p, a ? p : b), v = b ? unit(p, b) : u, m = [u[0] + v[0], u[1] + v[1]], l = Math.hypot(...m), d = [m[0] / l, m[1] / l], k = w / 2 / (d[0] * u[0] + d[1] * u[1]), r = a && b ? bend : end[a ? 1 : 0] ?? end;
    L.push([p[0] + d[0] * k, p[1] + d[1] * k, r]); R.push([p[0] - d[0] * k, p[1] - d[1] * k, r]);
  });
  return stroke(poly([...L, ...R.reverse()]), trail(pts, bend < 1.6 ? 0 : bend + 1), w);
};
// k arms from the middle: a plus is 4, an asterisk 6.
export const arms = (k, w, R, rot, x = 24, y = 24) => { const pts = [], inner = w / 2 / Math.sin(Math.PI / k); for (let i = 0; i < k; i++) { pts.push(...turn([[x + R, y - w / 2, w * 0.36], [x + R, y + w / 2, w * 0.36]], rot + (360 / k) * i, x, y), ...turn([[x + inner, y, 1.2]], rot + (360 / k) * (i + 0.5), x, y)); } const tips = Array.from({ length: k }, (_, i) => turn([[x + R - 1.5, y]], rot + (360 / k) * i, x, y)[0]), run = (a, b) => `M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}`; return stroke(poly(pts), (k % 2 ? tips.map((t) => run([x, y], t)) : tips.slice(0, k / 2).map((t, i) => run(t, tips[i + k / 2]))).join(" "), w); };
export const ngon = (k, R, rot, r, y = 24) => poly(Array.from({ length: k }, (_, i) => turn([[24 + R, y]], rot + (360 / k) * i, 24, y)[0]), r);
export const bow = (x, y, r, a, b, steps = 12) => Array.from({ length: steps + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / steps) * Math.PI) / 180; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });
export const oval = (x, y, rx, ry, steps = 24) => Array.from({ length: steps + 1 }, (_, i) => { const t = (i / steps) * 2 * Math.PI - Math.PI / 2; return [x + rx * Math.cos(t), y + ry * Math.sin(t)]; });
// Moves a drawing so that cx, cy lands on x, y, k times as big. Capital path letters only.
const put = (d, cx, cy, k, x, y) => d.replace(/([MLHVACQZ])([^A-Z]*)/g, (_, c, raw) => {
  const v = raw.trim().split(/[\s,]+/).filter(Boolean).map(Number), X = (q) => n(x + (q - cx) * k), Y = (q) => n(y + (q - cy) * k);
  if (c === "Z") return "Z "; if (c === "H") return `H${X(v[0])} `; if (c === "V") return `V${Y(v[0])} `;
  if (c === "A") return `A${n(v[0] * k)} ${n(v[1] * k)} ${v[2]} ${v[3]} ${v[4]} ${X(v[5])} ${Y(v[6])} `;
  return c + v.map((q, i) => (i % 2 ? Y(q) : X(q))).join(" ") + " ";
});
export const place = (d, cx, cy, k, x, y) => moved(d, put(d, cx, cy, k, x, y), (l) => put(l, cx, cy, k, x, y), k);
// A seal: a disc with k soft bumps round the edge.
export const seal = (x, y, R, k, dip = 0.1) => { let d = ""; for (let i = 0; i <= k; i++) { const [p, q] = polar(x, y, R * (1 - dip), (360 / k) * i - 90), r = n(((R * Math.PI) / k) * 0.98); d += i ? ` A${r} ${r} 0 0 1 ${n(p)} ${n(q)}` : `M${n(p)} ${n(q)}`; } return d + " Z"; };

// ---- one outline from shapes that overlap ----
// Path data to closed loops of points.
const loops = (d) => {
  const out = []; let p = [0, 0], pts = [];
  const to = (q) => { if (!pts.length || Math.hypot(q[0] - pts.at(-1)[0], q[1] - pts.at(-1)[1]) > 0.01) pts.push(q); p = q; }, end = () => { while (pts.length > 1 && Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) < 0.02) pts.pop(); if (pts.length > 2) out.push(pts); pts = []; };
  for (const [, c, raw] of d.matchAll(/([MLHVACQZ])([^A-Z]*)/g)) {
    const v = raw.trim().split(/[\s,]+/).filter(Boolean).map(Number), a = p;
    if (c === "Z") { end(); continue; }
    if (c === "M") { end(); to(v.slice(0, 2)); for (let i = 2; i < v.length; i += 2) to([v[i], v[i + 1]]); }
    if (c === "L") for (let i = 0; i < v.length; i += 2) to([v[i], v[i + 1]]);
    if (c === "H") to([v[0], a[1]]); if (c === "V") to([a[0], v[0]]);
    if (c === "Q") { const s = Math.max(3, Math.ceil(Math.hypot(v[2] - a[0], v[3] - a[1]) / 0.9)); for (let i = 1; i <= s; i++) { const t = i / s, u = 1 - t; to([0, 1].map((k) => u * u * a[k] + 2 * u * t * v[k] + t * t * v[k + 2])); } }
    if (c === "C") for (let i = 1; i <= 16; i++) { const t = i / 16, u = 1 - t; to([0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * v[k] + 3 * u * t * t * v[k + 2] + t ** 3 * v[k + 4])); }
    if (c === "A") {
      const [r0, , , big, sweep, x, y] = v, dx = x - a[0], dy = y - a[1], l = Math.hypot(dx, dy), r = Math.max(r0, l / 2), h = Math.sqrt(Math.max(0, r * r - (l * l) / 4)) * (big === sweep ? -1 : 1), cx = (a[0] + x) / 2 - (h * dy) / l, cy = (a[1] + y) / 2 + (h * dx) / l, s0 = Math.atan2(a[1] - cy, a[0] - cx); let s1 = Math.atan2(y - cy, x - cx);
      if (sweep && s1 < s0) s1 += 2 * Math.PI; if (!sweep && s1 > s0) s1 -= 2 * Math.PI;
      const k = Math.max(2, Math.ceil(Math.abs(s1 - s0) / 0.2)); for (let i = 1; i <= k; i++) { const t = s0 + ((s1 - s0) * i) / k; to(i === k ? [x, y] : [cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
    }
  }
  end(); return out;
};
export const union = (...ds) => { // strokes joined together are still strokes
  const d = merge(...ds), pens = ds.flat().map(strokeOf);
  return pens.length && pens.every(Boolean) ? stroke(d, pens.map((p) => p.d).join(" "), Math.max(...pens.map((p) => p.w))) : d;
};
const merge = (...ds) => {
  // Each shape turns the same way round, so a hole in one never cuts another. A nudge keeps edges from lying exactly on each other.
  const all = ds.flat().map((d, i) => loops(d).map((l) => l.map(([x, y]) => [x + i * 0.0013, y + i * 0.0017]))), edges = all.flatMap((ls, s) => ls.flatMap((l) => l.map((p, i) => [p, l[(i + 1) % l.length], s])));
  const wind = (ls, x, y) => { let w = 0; for (const l of ls) for (let i = 0; i < l.length; i++) { const [a, b] = l[i], [c, d] = l[(i + 1) % l.length]; if (b > y !== d > y && x < a + ((y - b) * (c - a)) / (d - b)) w += d > b ? 1 : -1; } return w; }, inside = (x, y) => all.some((ls) => wind(ls, x, y) !== 0);
  const kept = [];
  for (const [p, q] of edges) {
    const cut = [0, 1], dx = q[0] - p[0], dy = q[1] - p[1];
    for (const [a, b] of edges) { const ex = b[0] - a[0], ey = b[1] - a[1], D = dx * ey - dy * ex; if (Math.abs(D) < 1e-9) continue; const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / D, u = ((a[0] - p[0]) * dy - (a[1] - p[1]) * dx) / D; if (t > 1e-6 && t < 1 - 1e-6 && u > -1e-6 && u < 1 + 1e-6) cut.push(t); }
    cut.sort((a, b) => a - b);
    for (let i = 1; i < cut.length; i++) {
      const s = cut[i - 1], e = cut[i]; if (e - s < 1e-7) continue;
      const m = (s + e) / 2, l = Math.hypot(dx, dy), nx = (-dy / l) * 1e-4, ny = (dx / l) * 1e-4, x = p[0] + dx * m, y = p[1] + dy * m, L = inside(x + nx, y + ny), R = inside(x - nx, y - ny);
      if (L !== R) { const A = [p[0] + dx * s, p[1] + dy * s], B = [p[0] + dx * e, p[1] + dy * e]; kept.push(L ? [A, B] : [B, A]); }
    }
  }
  let d = "";
  while (kept.length) {
    const [first] = kept.splice(0, 1), loop = [first[0]]; let at = first[1];
    for (;;) { let best = -1, near = 0.02; kept.forEach(([a], i) => { const g = Math.hypot(a[0] - at[0], a[1] - at[1]); if (g < near) { near = g; best = i; } }); if (best < 0) break; loop.push(at); at = kept.splice(best, 1)[0][1]; }
    if (Math.hypot(at[0] - loop[0][0], at[1] - loop[0][1]) > 0.05) throw new Error("union: an outline did not close");
    // Drop crumbs and points on a straight line, then run smooth curves through gentle bends and keep real corners.
    let pts = loop.filter((p, i) => { const q = loop[(i + 1) % loop.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.12; });
    pts = pts.filter((p, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length]; return Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.012; });
    if (pts.length < 3) continue;
    const turnAt = (i) => { const a = pts[(i + pts.length - 1) % pts.length], p = pts[i], b = pts[(i + 1) % pts.length]; let t = Math.atan2(b[1] - p[1], b[0] - p[0]) - Math.atan2(p[1] - a[1], p[0] - a[0]); while (t > Math.PI) t -= 2 * Math.PI; while (t < -Math.PI) t += 2 * Math.PI; return Math.abs(t); };
    for (let i = 1; i < pts.length - 1; i++) if (turnAt(i) < 0.24 && Math.hypot(pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]) < 4 && turnAt(i - 1) < 0.5 && turnAt(i + 1) < 0.5) pts.splice(i, 1); // fewer points on gentle bends
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], N = pts.length; let path = `M${mid(pts[N - 1], pts[0]).map(n).join(" ")}`;
    pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % N]).map(n).join(" "); path += turnAt(i) > 0.6 ? ` L${p.map(n).join(" ")} L${m}` : ` Q${p.map(n).join(" ")} ${m}`; });
    d += `${d ? " " : ""}${path} Z`;
  }
  return d;
};
// One outline from lines w thick. Where lines meet or turn sharply, the joint is a full round.
export const fat = (strokes, w) => {
  const segs = strokes.flatMap((pts) => { const out = [[pts[0]]]; pts.slice(1).forEach((p, i) => { out.at(-1).push(p); const a = pts[i], b = pts[i + 2]; if (!b) return; let t = Math.abs(Math.atan2(b[1] - p[1], b[0] - p[0]) - Math.atan2(p[1] - a[1], p[0] - a[0])); if (Math.min(t, 2 * Math.PI - t) > 0.7) out.push([p]); }); return out; });
  const ends = segs.flatMap((s) => [s[0], s.at(-1)]), met = ([x, y]) => ends.filter(([a, b]) => Math.hypot(a - x, b - y) < 0.1).length > 1;
  const joints = ends.filter((p, i) => met(p) && ends.findIndex(([a, b]) => Math.hypot(a - p[0], b - p[1]) < 0.1) === i);
  return stroke(union(segs.map((s) => thick(s, w, [s[0], s.at(-1)].map((p) => (met(p) ? 0.05 : 3)), 1)), joints.map((p) => disc(...p, w / 2 - 0.02))), strokes.map(trail).join(" "), w);
};
// Any path data with its points moved by f. mirror: f turns left into right, so arcs bend the other way. deg: how far f turns it.
const bend = (d, f, mirror, deg) => { let p = [0, 0]; const s = (q) => f(q).map(n).join(" "); return d.replace(/([MLHVACQZ])([^A-Z]*)/g, (_, c, raw) => {
  const v = raw.trim().split(/[\s,]+/).filter(Boolean).map(Number);
  if (c === "Z") return "Z "; if (c === "H") return `L${s((p = [v[0], p[1]]))} `; if (c === "V") return `L${s((p = [p[0], v[0]]))} `;
  if (c === "A") return `A${v[0]} ${v[1]} ${n(v[2] + deg)} ${v[3]} ${mirror ? 1 - v[4] : v[4]} ${s((p = [v[5], v[6]]))} `;
  const out = []; for (let i = 0; i < v.length; i += 2) out.push(s((p = [v[i], v[i + 1]]))); return `${c}${out.join(" ")} `;
}); };
export const remap = (d, f, mirror = false, deg = 0) => moved(d, bend(d, f, mirror, deg), (l) => bend(l, f, mirror, deg));
export const flipX = (d) => remap(d, ([x, y]) => [48 - x, y], true);
export const flipY = (d) => remap(d, ([x, y]) => [x, 48 - y], true);
export const rot = (d, deg, x = 24, y = 24) => remap(d, (p) => turn([p], deg, x, y)[0].slice(0, 2), false, deg);
