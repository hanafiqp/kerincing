// Writes the icon families developers pick from side by side: user-check, mail-check, folder-x...
// A base (a person, a folder) and a mark (a check, a clock) are each drawn once here, so a family stays
// in step. The files it writes are ordinary icons that stand on their own.
// usage: node tools/family/make.mjs [name1,name2]     change a drawing here, not in the written file
import { existsSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { solid } from "../../studio/icons/kit.js";
import { n, disc, box, cap, polar, arc, band, shift, puff, gear, star, heart, person, thick, place } from "./shape.mjs";
import { STROKES } from "./marks.mjs";
import { maker } from "./thing.mjs";
import { scored } from "../sound/scheme.mjs";
import { penOf, penText } from "../pen/pen.mjs";

// ---------- marks ----------
// lines: [x1, y1, x2, y2] around 0,0, about 8 units across. col: colors to try, the first that is not close to the base.
const LINES = {
  check: { col: ["#2FC274", "#FFC83D"], word: "check", lines: [[-3.9, 0.3, -1.3, 2.9], [-1.3, 2.9, 3.9, -2.8]] },
  x: { col: ["#FF5263", "#FFC83D"], word: "x", lines: [[-2.9, -2.9, 2.9, 2.9], [2.9, -2.9, -2.9, 2.9]] },
  plus: { col: ["#5B7CFF", "#FFC83D"], word: "plus", lines: [[-3.9, 0, 3.9, 0], [0, -3.9, 0, 3.9]] },
  minus: { col: ["#FF8F4A", "#5B7CFF"], word: "minus", lines: [[-3.9, 0, 3.9, 0]] },
  warning: { col: ["#FFC83D", "#FF5263"], word: "warning", lines: [[0, -4.2, 0, 0.7]], dot: [0, 4] },
  info: { col: ["#FFC83D"], word: "info", lines: [[0, -0.6, 0, 4.2]], dot: [0, -4] },
  question: { col: ["#FFC83D", "#5B7CFF"], word: "question", curve: { a: [0, -1.9, 2.5, -170, 70] }, lines: [[0.4, 0.5, 0, 1.5]], dot: [0, 4.3] },
  download: { col: ["#2FC274", "#FFC83D"], word: "download", lines: [[0, -4.2, 0, 3.6], [-3.2, 0.7, 0, 3.8], [3.2, 0.7, 0, 3.8]] },
  upload: { col: ["#5B7CFF", "#FF8F4A"], word: "upload", lines: [[0, 4.2, 0, -3.6], [-3.2, -0.7, 0, -3.8], [3.2, -0.7, 0, -3.8]] },
  code: { col: ["#B98CFF", "#FFC83D"], word: "code", lines: [[-1.9, -2.9, -4.7, 0], [-4.7, 0, -1.9, 2.9], [1.9, -2.9, 4.7, 0], [4.7, 0, 1.9, 2.9]] },
  text: { col: ["#FFC83D"], word: "text", lines: [[-5.4, -3.4, 5.4, -3.4], [-5.4, 0.6, 3.6, 0.6], [-5.4, 4.6, -0.6, 4.6]] },
};
const SHAPES = {
  sync: ["#16C1C8", "#FFC83D"], heart: ["#FF5C93", "#FFC83D"], star: ["#FFC83D", "#5B7CFF"], lock: ["#FFC83D", "#5B7CFF"], clock: ["#B98CFF", "#FFC83D"],
  gear: ["#B98CFF", "#FFC83D"], search: ["#46C8FF", "#FFC83D"], edit: ["#FF8F4A", "#5B7CFF"], user: ["#20C997", "#FFC83D"], dot: ["#FF5263"], bolt: ["#FFC83D", "#5B7CFF"], music: ["#FF5C93"], video: ["#FF5C93"], chart: ["#2FC274"],
};
const hue = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m || 1; return (60 * (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4)); };
const apart = (a, b) => { const d = Math.abs(hue(a) - hue(b)); return Math.min(d, 360 - d); };
const pickColor = (kind, base) => { const l = LINES[kind]?.col ?? SHAPES[kind] ?? STROKES[kind].col; return l.find((c) => apart(c, base) > 28) ?? l.at(-1); };
const mixed = (h, to, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + parseInt(to.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
const shades = (c) => ({ base: c, shade: mixed(c, "#101430", 0.26), light: mixed(c, "#ffffff", 0.78) });

// A mark at x, y. on: "disc" (its own colored badge over a corner) or "face" (drawn on the base, k times as big).
function mark(kind, x, y, k, on, C, base) {
  const badge = on === "disc", L = LINES[kind], out = { parts: {}, steps: [], word: L?.word ?? kind };
  const gapped = (...ds) => ds.map((d) => `<path class="gap" d="${d}"/>`).join("") + ds.map((d) => `<path d="${d}"/>`).join("");
  const paint = badge ? C : { base: base.light, shade: base.shade }, dot = (dx, dy, r) => disc(x + dx * k, y + dy * k, r);
  const color = (...ds) => ds.map((d) => (badge ? solid(d, C, 1.1) : `<path d="${d}" fill="${paint.base}"/>`)).join("");
  const R = 8.7 * k, main = badge ? "s ac" : "s lt", M = "mark";
  const pop = (o = {}) => ({ verb: "pop", part: M, scale: badge ? 1.35 : 1.25, ...o });
  if (L) {
    const w = badge ? 2.9 : 3.5, at = L.lines.map(([a, b, c, d]) => [x + a * k, y + b * k, x + c * k, y + d * k]);
    const shapes = at.map((l) => cap(...l, w)), strokes = [];
    // Lines that meet are drawn as one stroke, so the joint is round.
    for (const [a, b, c, d] of at) { const last = strokes.at(-1); if (last && last.end[0] === a && last.end[1] === b) { last.d += ` L${n(c)} ${n(d)}`; last.end = [c, d]; } else strokes.push({ d: `M${n(a)} ${n(b)} L${n(c)} ${n(d)}`, end: [c, d] }); }
    if (L.curve) { const [cx, cy, r, a, b] = L.curve.a; shapes.push(band(x + cx * k, y + cy * k, r * k, w, a, b)); strokes.unshift({ d: arc(x + cx * k, y + cy * k, r * k, a, b) + (strokes.length ? ` L${strokes.pop().d.split("L")[1]}` : "") }); }
    const spot = L.dot && dot(...L.dot, w * 0.58);
    const holes = shapes.map((d) => `<path class="ko" d="${d}"/>`).join("") + (spot ? `<path class="ko" d="${spot}"/>` : "");
    out.glyph = badge ? gapped(disc(x, y, R)) + holes : holes;
    out.line = (badge ? `<circle class="s ac" cx="${n(x)}" cy="${n(y)}" r="${n(R)}"/>` : "") + `<path d="${strokes.map((s) => s.d).join(" ")}"/>` + (spot ? `<circle class="dot" cx="${n(x + L.dot[0] * k)}" cy="${n(y + L.dot[1] * k)}" r="1.4"/>` : "");
    out.svg = (badge ? solid(disc(x, y, R), C, 1.1) : "") + [...shapes, ...(spot ? [spot] : [])].map((d) => `<path d="${d}" fill="${badge ? "#fff" : base.light}"/>`).join("");
    out.steps = {
      check: [pop({ sfx: "success" })],
      x: [{ verb: "ring", part: M, pivot: [x, y], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny" }],
      plus: [{ verb: "spin", part: M, pivot: [x, y], turns: 1, duration: 520, sfx: "add" }],
      minus: [{ verb: "slide", part: M, by: [badge ? -4 : -5, 0], hold: 90, sfx: "remove" }],
      warning: [{ verb: "ring", part: M, pivot: [x, y + (badge ? 0 : 5 * k)], amp: 15, cycles: 3, tone: "none", sfx: "alert" }],
      info: [pop({ sfx: "ping", scale: 1.2 })],
      question: [{ verb: "ring", part: M, pivot: [x, y + 4 * k], amp: 18, cycles: 2, tone: "none", sfx: "query" }],
      download: [{ verb: "slide", part: M, by: [0, badge ? 3.5 : 4.5], hold: 80, sfx: "drop" }],
      upload: [{ verb: "slide", part: M, by: [0, badge ? -5 : -5], hold: 80, sfx: "sent" }],
      code: [pop({ sfx: "pair", beats: 2, gap: 190, scale: 1.18 })],
      text: [{ verb: "slide", part: M, by: [3, 0], hold: 60, sfx: "write" }],
    }[kind];
  } else if (STROKES[kind]?.s || STROKES[kind]?.f || STROKES[kind]?.dots) {
    const K = STROKES[kind], w = (badge ? 2.9 : 3.5) * (K.w ?? 1), to = (pts) => pts.map(([a, b]) => [x + a * k, y + b * k]), at = (d) => place(d, 0, 0, k, x, y);
    const strokes = (K.s ?? []).map(to), spots = (K.dots ?? []).map(([a, b, r]) => dot(a, b, r * k)), fills = (K.f ?? []).map(at), holes = (K.h ?? []).map(at), lines = (K.d ?? []).map(to);
    const cut = [...strokes.map((p) => thick(p, w, w / 2, 0.8)), ...spots, ...fills], put = [...holes, ...lines.map((p) => thick(p.toReversed(), w, w / 2, 0.4))], run = (l) => (l.length ? `<path d="${l.map((p) => "M" + p.map((q) => q.map(n).join(" ")).join(" L")).join(" ")}"/>` : "");
    if (put.length) cut.splice(strokes.length + spots.length, fills.length, [...fills, ...put].join(" ")); // holes are part of the shape, so what is behind shows through
    const inner = cut.map((d) => `<path class="ko" d="${d}"/>`).join("");
    out.glyph = badge ? gapped(disc(x, y, R)) + inner : inner;
    out.line = (badge ? `<circle class="s ac" cx="${n(x)}" cy="${n(y)}" r="${n(R)}"/>` : "") + fills.map((d) => `<path class="s lt" d="${d}"/>`).join("") + holes.map((d) => `<path class="s" d="${d}"/>`).join("") + run([...strokes, ...lines]) + (K.dots ?? []).map(([a, b, r]) => `<circle class="${r > 1.3 ? "s lt" : "dot"}" cx="${n(x + a * k)}" cy="${n(y + b * k)}" r="${n(Math.max(1.3, r * k * (r > 1.3 ? 0.9 : 0.8)))}"/>`).join("");
    out.svg = (badge ? solid(disc(x, y, R), C, 1.1) : "") + cut.map((d) => `<path d="${d}" fill="${badge ? "#fff" : base.light}"/>`).join("");
    out.word = kind; const s = K.step(badge); out.steps = [{ part: M, ...s, ...(s.pivot && { pivot: [x, y] }) }];
  } else if (kind === "clock") {
    const r = badge ? 9 : 6.6 * k, w = badge ? 2.6 : 3, hands = [[0, 0, 0, -r * 0.52], [0, 0, r * 0.38, r * 0.2]].map(([a, b, c, d]) => [x + a, y + b, x + c, y + d]);
    out.parts.hands = M;
    out.glyph = badge ? gapped(disc(x, y, r)) + `<g data-part="hands">${hands.map((h) => `<path class="ko" d="${cap(...h, w)}"/>`).join("")}</g>` : `<path class="ko" d="${disc(x, y, r)}"/><g data-part="hands">${hands.map((h) => `<path d="${cap(...h, w)}"/>`).join("")}</g>`;
    out.line = `<circle class="${main}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/><g data-part="hands"><path d="M${n(hands[0][2])} ${n(hands[0][3])} V${n(y)} L${n(hands[1][2])} ${n(hands[1][3])}"/></g>`;
    out.svg = color(disc(x, y, r)) + `<g data-part="hands">${hands.map((h) => `<path d="${cap(...h, 2.2)}" fill="${badge ? "#fff" : base.shade}"/>`).join("")}</g>`;
    out.steps = [{ verb: "spin", part: "hands", pivot: [x, y], style: "tick", step: 90, steps: 4 }];
  } else if (kind === "sync") {
    const r = badge ? 4.1 : 5.6 * k, w = badge ? 2.5 : 3.2, W = badge ? 8.9 : 0, tips = [[-20, 1], [160, 1]].map(([a]) => { const [p, q] = polar(x, y, r, a + 12), [u, v] = polar(x, y, r, a + 42), [i, j] = polar(x, y, r - w * 1.15, a), [o, e] = polar(x, y, r + w * 1.15, a); void p; void q; return `M${n(i)} ${n(j)} L${n(o)} ${n(e)} L${n(u)} ${n(v)} Z`; });
    const holes = [band(x, y, r, w, -150, -18), band(x, y, r, w, 30, 162), ...tips].map((d) => `<path class="ko" d="${d}"/>`).join("");
    out.glyph = badge ? gapped(disc(x, y, W)) + holes : holes;
    const flick = (a) => { const [p, q] = polar(x, y, r, a), [u, v] = polar(x, y, r + 3 * (badge ? 0.8 : k), a - 26), [i, j] = polar(x, y, r - 2.6 * (badge ? 0.8 : k), a - 34); return ` M${n(u)} ${n(v)} L${n(p)} ${n(q)} L${n(i)} ${n(j)}`; };
    out.line = (badge ? `<circle class="s ac" cx="${n(x)}" cy="${n(y)}" r="${W}"/>` : "") + `<path d="${arc(x, y, r, -160, 4)}${badge ? "" : flick(4)} ${arc(x, y, r, 20, 184)}${badge ? "" : flick(184)}${badge ? flick(4) + flick(184) : ""}"/>`;
    out.svg = (badge ? solid(disc(x, y, W), C, 1.1) : "") + [band(x, y, r, w * 0.9, -150, -18), band(x, y, r, w * 0.9, 30, 162), ...tips].map((d) => `<path d="${d}" fill="${badge ? "#fff" : base.light}"/>`).join("");
    out.steps = [{ verb: "spin", part: M, pivot: [x, y], turns: 1, duration: 760, sfx: "loop" }];
  } else {
    // Marks with an outline of their own.
    const cls = badge ? null : "ko", put = (...ds) => (badge ? gapped(...ds) : ds.map((d) => `<path class="ko" d="${d}"/>`).join("")), s = (d, c = main) => `<path class="${c}" d="${d}"/>`, hole = (d) => (badge ? `<path class="ko" d="${d}"/>` : `<path d="${d}"/>`), inner = badge ? "#fff" : base.base;
    void cls;
    if (kind === "heart") { const d = heart(x, y + 0.4, badge ? 1.3 : 1.1 * k); out.glyph = put(d); out.line = s(d); out.svg = color(d); out.steps = [pop({ beats: 2, gap: 190, tone: "beat", scale: 1.28 })]; }
    if (kind === "star") { const d = star(x, y + 0.6, badge ? 10.4 : 8.6 * k); out.glyph = put(d); out.line = s(d); out.svg = color(d); out.steps = [{ verb: "spin", part: M, pivot: [x, y + 0.6], turns: 1, duration: 700, sfx: "sparkle" }]; }
    if (kind === "bolt") { const q = badge ? 1.25 : 1.1 * k, d = `M${n(x + 2 * q)} ${n(y - 7 * q)} L${n(x - 5 * q)} ${n(y + 1.4 * q)} H${n(x - 0.6 * q)} L${n(x - 2 * q)} ${n(y + 7 * q)} L${n(x + 5 * q)} ${n(y - 1.6 * q)} H${n(x + 0.8 * q)} Z`; out.glyph = put(d); out.line = s(d); out.svg = color(d); out.steps = [pop({ sfx: "zap" })]; }
    if (kind === "gear") { const r = badge ? 9.6 : 7.6 * k, d = gear(x, y, r), h = disc(x, y, r * 0.32); out.glyph = put(d) + hole(h); out.line = s(d) + `<circle class="${badge ? "s lt" : "s"}" cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.3)}"/>`; out.svg = color(d) + `<path d="${h}" fill="${inner}"/>`; out.steps = [{ verb: "spin", part: M, pivot: [x, y], turns: 1, duration: 900, sfx: "cog" }]; }
    if (kind === "search") { const r = badge ? 6.6 : 5.2 * k, cx = x - (badge ? 1.6 : 1.2 * k), cy = cx - x + y, e = r * 0.72, f = badge ? 7.2 : 6.6 * k, h = cap(cx + e + 0.8, cy + e + 0.8, x + f, y + f, badge ? 4 : 3.8), lens = disc(cx, cy, r); out.glyph = put(h, lens) + hole(disc(cx, cy, r * 0.55)); out.line = `<path d="M${n(cx + e)} ${n(cy + e)} L${n(x + f)} ${n(y + f)}"/><circle class="s lt" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"/>`; if (badge) out.line = `<path class="s ac" d="${h}"/><circle class="s lt" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"/>`; out.svg = color(h, lens) + `<path d="${disc(cx, cy, r * 0.58)}" fill="${inner}"/>`; out.steps = [{ verb: "slide", part: M, by: [badge ? -7 : -4, badge ? -5 : -3], hold: 160, sfx: "look" }]; }
    if (kind === "lock") { const q = badge ? 1 : 0.86 * k, b = box(x - 7 * q, y - 1.6 * q, 14 * q, 10.4 * q, +n(2.6 * q)), up = `M${n(x - 5.3 * q)} ${n(y + 3 * q)} V${n(y - 3.4 * q)} A${n(5.3 * q)} ${n(5.3 * q)} 0 0 1 ${n(x + 5.3 * q)} ${n(y - 3.4 * q)} V${n(y + 3 * q)} H${n(x + 2.5 * q)} V${n(y - 3.4 * q)} A${n(2.5 * q)} ${n(2.5 * q)} 0 0 0 ${n(x - 2.5 * q)} ${n(y - 3.4 * q)} V${n(y + 3 * q)} Z`; out.parts.shackle = M; out.glyph = `<g data-part="shackle">${put(up)}</g>${put(b)}${hole(disc(x, y + 3.5 * q, 1.7 * q))}`; out.line = `<g data-part="shackle"><path d="M${n(x - 4 * q)} ${n(y)} V${n(y - 3.4 * q)} A${n(4 * q)} ${n(4 * q)} 0 0 1 ${n(x + 4 * q)} ${n(y - 3.4 * q)} V${n(y)}"/></g>${s(b)}<circle class="dot" cx="${n(x)}" cy="${n(y + 3.5 * q)}" r="1.4"/>`; out.svg = `<g data-part="shackle">${color(up)}</g>${color(b)}<path d="${disc(x, y + 3.5 * q, 1.6 * q)}" fill="${inner}"/>`; out.steps = [{ verb: "slide", part: "shackle", by: [0, -3 * q], hold: 320, sfx: "latch" }]; }
    if (kind === "edit") { const q = badge ? 1 : 0.9 * k, P = (a, b) => `${n(x + (a - b) * 0.7071 * q)} ${n(y + (-a - b) * 0.7071 * q)}`, d = `M${P(-10, 0)} L${P(-6, 3.4)} L${P(7.4, 3.4)} Q${P(9.6, 3.4)} ${P(9.6, 1.2)} L${P(9.6, -1.2)} Q${P(9.6, -3.4)} ${P(7.4, -3.4)} L${P(-6, -3.4)} Z`, c = `M${P(-6, 3.4)} L${P(-6, -3.4)}`; out.glyph = put(d) + hole(cap(...`${P(4.6, 3.2)} ${P(4.6, -3.2)}`.split(" ").map(Number), 1.8)); out.line = s(d) + `<path class="dt" d="${c}"/>`; out.svg = color(d); out.steps = [{ verb: "ring", part: M, pivot: [x + 6 * q, y - 6 * q], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write" }]; }
    if (kind === "user") { const p = person(x, y, badge ? 1.3 : 1.05 * k); out.parts.face = M; out.glyph = put(p.body) + `<g data-part="face">${put(p.head)}</g>`; out.line = s(p.body) + `<g data-part="face">${s(p.head)}</g>`; out.svg = color(p.body) + `<g data-part="face">${color(p.head)}</g>`; out.steps = [{ verb: "ring", part: "face", pivot: [x, y], amp: 16, cycles: 2, tone: "none", sfx: "greet" }]; }
    if (kind === "dot") { const d = disc(x, y, 6.4); out.glyph = put(d); out.line = s(d); out.svg = color(d); out.steps = [pop({ beats: 2, gap: 220, scale: 1.4, sfx: "ping" })]; }
    if (kind === "music") { const a = disc(x - 4 * k, y + 4.4 * k, 2.6 * k), b = disc(x + 4 * k, y + 3 * k, 2.6 * k), st = `M${n(x - 3 * k)} ${n(y + 4.4 * k)} V${n(y - 5 * k)} L${n(x + 6.6 * k)} ${n(y - 6.4 * k)} V${n(y + 3 * k)} H${n(x + 4 * k)} V${n(y - 2.6 * k)} L${n(x - 0.6 * k)} ${n(y - 1.8 * k)} V${n(y + 4.4 * k)} Z`; out.glyph = put(st, a, b); out.line = `<path d="M${n(x - 1.8 * k)} ${n(y + 4.4 * k)} V${n(y - 4 * k)} L${n(x + 6.2 * k)} ${n(y - 5.4 * k)} V${n(y + 3 * k)}"/>${s(a)}${s(b)}`; out.svg = color(st, a, b); out.steps = [{ verb: "ring", part: M, pivot: [x, y + 6 * k], amp: 14, cycles: 3, tone: "none", sfx: "music" }]; }
    if (kind === "video") { const d = `M${n(x - 4 * k)} ${n(y - 5 * k)} Q${n(x - 4 * k)} ${n(y - 7 * k)} ${n(x - 2.2 * k)} ${n(y - 6 * k)} L${n(x + 5.8 * k)} ${n(y - 1.2 * k)} Q${n(x + 7.4 * k)} ${n(y)} ${n(x + 5.8 * k)} ${n(y + 1.2 * k)} L${n(x - 2.2 * k)} ${n(y + 6 * k)} Q${n(x - 4 * k)} ${n(y + 7 * k)} ${n(x - 4 * k)} ${n(y + 5 * k)} Z`; out.glyph = put(d); out.line = s(d); out.svg = color(d); out.steps = [pop({ sfx: "shutter", scale: 1.2 })]; }
    if (kind === "chart") { const bars = [[-5, 1.5], [0, -2.5], [5, -5.6]].map(([a, t], i) => [`bar${i + 1}`, box(x + (a - 1.7) * k, y + t * k, 3.4 * k, (6 - t) * k, 1)]); for (const [p] of bars) out.parts[p] = M; const each = (f) => bars.map(([p, d]) => `<g data-part="${p}">${f(d)}</g>`).join(""); out.glyph = each((d) => put(d)); out.line = each((d) => s(d)); out.svg = each((d) => color(d)); out.steps = bars.map(([p], i) => ({ verb: "pop", part: p, scale: 1.35, origin: "50% 100%", delay: i * 110, ...(i ? {} : { sfx: "count" }), ...(i ? { sfx: "none" } : {}) })); }
  }
  if (!out.glyph || !out.steps?.length) throw new Error(`mark ${kind} has no drawing or no motion`);
  for (const l of ["svg", "glyph", "line"]) out[l] = `<g data-part="mark">${out[l]}</g>`;
  return out;
}
// A stroke across the whole icon: switched off.
function slash(C, mirrored) {
  const a = mirrored ? [41, 6, 7, 42] : [7, 6, 41, 42], d = cap(...a, 4.6);
  return { word: "off", parts: {}, svg: `<g data-part="mark">${solid(d, C, 1.1)}</g>`, glyph: `<g data-part="mark"><path class="gap" d="${d}"/><path d="${d}"/></g>`, line: `<g data-part="mark"><path class="s ac" d="${d}"/></g>`, steps: [{ verb: "pop", part: "mark", scale: 1.1, origin: mirrored ? "100% 0%" : "0% 0%", sfx: "off" }] };
}

// ---------- bases ----------
const layer = (part, C, { back = [], main, lt = [], dt = "", ko = "", detail = "", soft = 1.6 }) => { // one part in all three drawings
  const wrap = (s) => (part ? `<g data-part="${part}">${s}</g>` : s);
  return {
    svg: wrap(back.map((d) => `<path d="${d}" fill="${C.shade}"/>`).join("") + [main].flat().map((d) => solid(d, C, soft)).join("") + lt.map((d) => `<path d="${d}" fill="${C.light}"/>`).join("") + detail),
    glyph: wrap([...back, ...[main].flat()].map((d) => `<path class="gap" d="${d}"/><path d="${d}"/>`).join("") + lt.map((d) => `<path class="ko" d="${d}"/>`).join("") + ko),
    line: wrap([...back, ...[main].flat()].map((d) => `<path class="s" d="${d}"/>`).join("") + lt.map((d) => `<path class="s lt" d="${d}"/>`).join("") + dt),
  };
};
const stack = (...ls) => ({ svg: ls.map((l) => l.svg).join(""), glyph: ls.map((l) => l.glyph).join(""), line: ls.map((l) => l.line).join("") });

const HEAD = (x) => disc(x, 14, 8.6), BODY = (x) => `M${n(x - 14)} 43 A2.5 2.5 0 0 1 ${n(x - 16.5)} 40.5 V38.4 A11.6 11.6 0 0 1 ${n(x - 4.9)} 26.8 H${n(x + 4.9)} A11.6 11.6 0 0 1 ${n(x + 16.5)} 38.4 V40.5 A2.5 2.5 0 0 1 ${n(x + 14)} 43 Z`;
const BUBBLE = "M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z";
const SHIELD = "M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z";
const BELL = "M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z";
const LOCK = "M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z", SHACKLE = "M13.4 30 V15.4 A10.6 10.6 0 0 1 34.6 15.4 V30 H29.6 V15.4 A5.6 5.6 0 0 0 18.4 15.4 V30 Z";
const CLOUD = puff([[12, 31, 8], [22.5, 20.5, 12.2], [35, 30, 9]]);

const BASES = {
  user: { under: "rustle", color: "#12B5CB", body: "creature", size: 0.8, label: "User", at: [36.4, 34.6], on: "disc", noun: "Head turns", off: ["#FF5263"],
    draw: (C, off) => { const x = off ? 24 : 21; return { ...stack(layer("body", C, { main: BODY(x) }), layer("head", C, { main: HEAD(x) })), parts: { body: null, head: null }, steps: [{ verb: "ring", part: "head", pivot: [x, 24], amp: 9, cycles: 1, tone: "none" }], back: ["body", "head"] }; } },
  folder: { color: "#FFB431", body: "paper", size: 1.2, label: "Folder", at: [36, 34.4], on: "disc", noun: "Folder tips open",
    draw: (C) => ({ ...stack(layer("back", C, { main: "M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z", soft: 0 }), layer("front", C, { main: "M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" })), parts: { back: null, front: null }, steps: [{ verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" }], back: ["back", "front"] }) },
  file: { color: "#4D8BF5", body: "paper", size: 0.9, label: "File", at: [34.8, 34.6], on: "disc", noun: "Page lifts",
    draw: (C, off, face) => { const dx = face ? 0 : -3; const PAGE = shift("M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z", dx, 0), EAR = shift("M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z", dx, 0); return { svg: `<g data-part="page">${solid(PAGE, C, 1.6)}<path d="${EAR}" fill="${C.light}"/>`, glyph: `<g data-part="page"><path d="${PAGE}"/><path class="ko" d="${EAR}"/>`, line: `<g data-part="page"><path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/>`, close: "</g>", parts: { page: null }, steps: [{ verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" }], back: ["page"], inside: "page" }; } },
  mail: { color: "#4C8DFF", body: "paper", size: 0.6, label: "Mail", at: [36.6, 33.8], on: "disc", noun: "Flap lifts",
    draw: (C, off) => { const y = off ? 0 : -3.5, deep = off ? "41 13.1 L26.8 20.4 A6 6 0 0 1 21.2 20.4 L7 13.1" : "41.6 13.4 L27.4 25.6 A5.2 5.2 0 0 1 20.6 25.6 L6.4 13.4", B = shift("M8 11 H40 A4 4 0 0 1 44 15 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V15 A4 4 0 0 1 8 11 Z", 0, y), V = shift(`M8 11 H40 Q44 11 ${deep} Q4 11 8 11 Z`, 0, y); return { svg: `<g data-part="mail">${solid(B, C, 1.6)}</g><g data-part="flap"><path d="${V}" fill="${mixed(C.base, "#ffffff", 0.24)}"/></g>`, glyph: `<g data-part="mail"><path d="${B}"/></g><g data-part="flap"><path class="gap" d="${V}"/><path d="${V}"/></g>`, line: `<g data-part="mail"><path class="s" d="${B}"/></g><g data-part="flap"><path class="s" d="${V}"/></g>`, parts: { mail: null, flap: null }, steps: [{ verb: "open", part: "flap", hinge: [24, 11 + y], mode: "fold", fold: 0.45, hold: 160, material: "paper" }], back: ["mail"], front: ["flap"] }; } },
  message: { under: "pop", color: "#8B6CFF", body: "ui", size: 1, label: "Message", at: [24, 19.6], k: 1.62, on: "face", noun: "Bubble pops",
    draw: (C) => ({ svg: `<g data-part="bubble">${solid(BUBBLE, C, 1.8)}`, glyph: `<g data-part="bubble"><path d="${BUBBLE}"/>`, line: `<g data-part="bubble"><path class="s" d="${BUBBLE}"/>`, close: "</g>", parts: { bubble: null }, steps: [{ verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%" }], back: [], inside: "bubble" }) },
  bell: { color: "#FFB020", body: "metal", size: 0.8, label: "Bell", at: [36.6, 12.4], on: "disc", noun: "Bell swings",
    draw: (C, off) => { const dx = off ? 0 : -3.4, b = shift(BELL, dx, 0), x = 24 + dx; return { svg: `<g data-part="bell"><path d="${disc(x, 8.4, 3.2)}" fill="${C.shade}"/><g data-part="clapper"><path d="${disc(x, 40.2, 3.8)}" fill="${C.shade}"/></g>${solid(b, C, 1.6)}</g>`, glyph: `<g data-part="bell"><path d="${disc(x, 8.4, 3.2)}"/><g data-part="clapper"><path d="${disc(x, 40.2, 3.8)}"/></g><path class="gap" d="${b}"/><path d="${b}"/></g>`, line: `<g data-part="bell"><path class="s" d="${disc(x, 8.4, 3)}"/><g data-part="clapper"><path class="s" d="${disc(x, 40.2, 3.6)}"/></g><path class="s" d="${b}"/></g>`, parts: { bell: null, clapper: "bell" }, steps: [{ verb: "ring", part: "bell", pivot: [x, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [x, 33], amp: 16 } }], back: ["bell", "clapper"] }; } },
  cloud: { color: "#4DA6F2", body: "cloth", size: 1.6, label: "Cloud", at: [23.6, 26.4], k: 1.3, on: "face", noun: "Cloud drifts",
    draw: (C) => ({ svg: `<g data-part="cloud">${solid(CLOUD, C, 1.8)}`, glyph: `<g data-part="cloud"><path d="${CLOUD}"/>`, line: `<g data-part="cloud"><path class="s" d="${CLOUD}"/>`, close: "</g>", parts: { cloud: null }, steps: [{ verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" }], back: [], inside: "cloud" }) },
  server: { under: "none", color: "#7A6BFF", body: "metal", size: 1.8, label: "Server", at: [35.6, 34.6], on: "disc", noun: "Lights blink",
    draw: (C, off, face, units = 2) => { const h = units === 3 ? 11.6 : 16.4, gap = units === 3 ? 2.6 : 3.6, y0 = units === 3 ? 4 : 5.8, w = units === 3 || face ? 40 : 38, list = Array.from({ length: units }, (_, i) => y0 + i * (h + gap)), r = 4; return { svg: list.map((y, i) => `<g data-part="unit${i + 1}">${solid(box(4, y, w, h, r), C, 1.4)}<path d="${cap(20, y + h / 2, 30, y + h / 2, 2.4)}" fill="${C.light}" opacity=".7"/><circle data-part="led${i + 1}" cx="11.6" cy="${n(y + h / 2)}" r="2.6" fill="#B8FFD9"/></g>`).join(""), glyph: list.map((y, i) => `<g data-part="unit${i + 1}"><path d="${box(4, y, w, h, r)}"/><path class="ko" d="${cap(20, y + h / 2, 30, y + h / 2, 2.8)}"/><circle data-part="led${i + 1}" class="ko" cx="11.6" cy="${n(y + h / 2)}" r="2.7"/></g>`).join(""), line: list.map((y, i) => `<g data-part="unit${i + 1}"><path class="s" d="${box(4, y, w, h, r)}"/><path d="M20 ${n(y + h / 2)} H30"/><circle data-part="led${i + 1}" class="s lt" cx="11.6" cy="${n(y + h / 2)}" r="2.5"/></g>`).join(""), parts: Object.fromEntries(list.flatMap((_, i) => [[`unit${i + 1}`, null], [`led${i + 1}`, `unit${i + 1}`]])), steps: list.map((_, i) => ({ verb: "pop", part: `led${i + 1}`, scale: 1.45, delay: i * 130, ...(i ? { sfx: "none" } : { sfx: "beep" }) })), back: list.map((_, i) => `unit${i + 1}`) }; } },
  database: { color: "#FF8A4C", body: "metal", size: 1.3, label: "Database", at: [35.8, 34.6], on: "disc", noun: "Top disc lifts",
    draw: (C, off, face) => { const x = face ? 24 : 21.4, a = 17, e = 6, top = `M${n(x - a)} 10.4 A${a} ${e} 0 1 0 ${n(x + a)} 10.4 A${a} ${e} 0 1 0 ${n(x - a)} 10.4 Z`, can = `M${n(x - a)} 10.4 V37.6 A${a} ${e} 0 0 0 ${n(x + a)} 37.6 V10.4 Z`, ring = (y) => `M${n(x - a)} ${y} A${a} ${e} 0 0 0 ${n(x + a)} ${y}`, bandAt = (y) => `M${n(x - a)} ${y - 1.3} A${a} ${e} 0 0 0 ${n(x + a)} ${y - 1.3} V${y + 1.3} A${a} ${e} 0 0 1 ${n(x - a)} ${y + 1.3} Z`; return { svg: `<g data-part="can">${solid(can, C, 1.6)}<path d="${bandAt(19.6)}" fill="${C.shade}" opacity=".55"/><path d="${bandAt(28.6)}" fill="${C.shade}" opacity=".55"/></g><g data-part="top"><path d="${top}" fill="${C.light}"/></g>`, glyph: `<g data-part="can"><path d="${can}"/><path class="ko" d="${bandAt(19.6)}"/><path class="ko" d="${bandAt(28.6)}"/></g><g data-part="top"><path class="gap" d="${top}"/><path d="${top}"/></g>`, line: `<g data-part="can"><path class="s" d="${can}"/><path d="${ring(19.6)} ${ring(28.6)}"/></g><g data-part="top"><path class="s lt" d="${top}"/></g>`, parts: { can: null, top: null }, steps: [{ verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" }], back: ["can", "top"] }; } },
  browser: { under: "click", color: "#FF6FA5", body: "ui", size: 1.3, label: "Browser", at: [24, 28.6], k: 1.3, on: "face", noun: "Window clicks",
    draw: (C) => { const W = box(4, 8, 40, 32, 5), P = "M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"; return { svg: `<g data-part="window">${solid(W, C, 1.7)}<circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/><circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/><path d="${cap(22, 12.6, 38, 12.6, 3)}" fill="${C.light}"/>`, glyph: `<g data-part="window"><path d="${W}"/><path class="ko" d="M4 16.2 H44 V18.4 H4 Z"/><circle class="ko" cx="10.2" cy="12.4" r="1.7"/><circle class="ko" cx="15.8" cy="12.4" r="1.7"/>`, line: `<g data-part="window"><path class="s" d="${W}"/><path class="s lt" d="${P}"/><circle class="dot" cx="10.2" cy="12.6" r="1.4"/><circle class="dot" cx="15.8" cy="12.6" r="1.4"/>`, close: "</g>", parts: { window: null }, steps: [{ verb: "press", part: "window", depth: 1.6 }], back: [], inside: "window", onLight: true }; } },
  shield: { color: "#6C8CFF", body: "metal", size: 1.5, label: "Shield", at: [24, 22.6], k: 1.85, on: "face", noun: "Shield takes a hit",
    draw: (C) => ({ svg: `<g data-part="shield">${solid(SHIELD, C, 1.8)}`, glyph: `<g data-part="shield"><path d="${SHIELD}"/>`, line: `<g data-part="shield"><path class="s" d="${SHIELD}"/>`, close: "</g>", parts: { shield: null }, steps: [{ verb: "press", part: "shield", depth: 2, sfx: "clink" }], back: [], inside: "shield" }) },
  lock: { color: "#F43F5E", body: "metal", size: 0.7, label: "Lock", at: [24, 32], k: 1.4, on: "face", noun: "Shackle springs",
    draw: (C) => { const G = { base: "#C3CCD8", shade: "#8C99AA", light: "#fff" }; return { svg: `<g data-part="bow">${solid(SHACKLE, G, 1.4)}</g><g data-part="lock">${solid(LOCK, C, 1.8)}`, glyph: `<g data-part="bow"><path d="${SHACKLE}"/></g><g data-part="lock"><path class="gap" d="${LOCK}"/><path d="${LOCK}"/>`, line: `<g data-part="bow"><path class="s lt" d="${SHACKLE}"/></g><g data-part="lock"><path class="s" d="${LOCK}"/>`, close: "</g>", parts: { bow: null, lock: null }, steps: [{ verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch" }], back: ["bow"], inside: "lock" }; } },
  square: { last: true, color: "#5B7CFF", body: "ui", size: 1.2, label: "Square", at: [24, 24], k: 2, on: "face", noun: "Button swells",
    draw: (C) => ({ svg: `<g data-part="face1">${solid(box(5, 4.6, 38, 38, 8), C, 1.8)}`, glyph: `<g data-part="face1"><path d="${box(4.6, 4.6, 38.8, 38.8, 8)}"/>`, line: `<g data-part="face1"><path class="s" d="${box(5, 5, 38, 38, 8)}"/>`, close: "</g>", parts: { face1: null }, steps: [{ verb: "press", part: "face1", depth: 2 }], back: [], inside: "face1" }) },
  calendar: { color: "#FF6B5E", body: "paper", size: 0.8, label: "Calendar", at: [35.8, 34.6], on: "disc", noun: "Page flips",
    draw: (C) => { const B = box(4.6, 7, 36, 35, 5), S = box(8.4, 18.6, 28.4, 19.6, 3), pins = [box(11.4, 3, 4.6, 9, 2.3), box(29.2, 3, 4.6, 9, 2.3)], l = layer("board", C, { main: B }), q = layer("pins", { ...C, base: C.shade }, { main: pins, soft: 0 }); return { svg: `${l.svg}<g data-part="page"><path d="${S}" fill="#fff"/><path d="${cap(13.4, 25, 28, 25, 3)}" fill="${C.light}"/></g>${q.svg}`, glyph: `${l.glyph}<g data-part="page"><path class="ko" d="${S}"/><path class="dt" d="${cap(13.4, 25, 28, 25, 3.4)}"/></g>${q.glyph}`, line: `${l.line}<g data-part="page"><path class="s lt" d="${S}"/><path d="M13.6 25 H27"/></g>${q.line}`, parts: { board: null, page: null, pins: null }, steps: [{ verb: "open", part: "page", hinge: [22.6, 18.6], mode: "fold", fold: 0.3, hold: 90, material: "paper" }], back: ["board", "pins"] }; } },
  cart: { color: "#2F80ED", body: "metal", size: 1.6, label: "Cart", at: [35.4, 14.4], on: "disc", noun: "Cart rolls",
    draw: (C) => { const K = "M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z", wheels = [disc(18.4, 38.8, 4.4), disc(33, 38.8, 4.4)], l = layer("", C, { main: [K, ...wheels] }); return { svg: `<g data-part="cart">${l.svg}</g>`, glyph: `<g data-part="cart">${l.glyph}</g>`, line: `<g data-part="cart">${l.line}</g>`, parts: { cart: null }, steps: [{ verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" }], back: ["cart"] }; } },
  heart: { color: "#FF4D7D", body: "creature", size: 0.6, label: "Heart", at: [35.8, 34.4], on: "disc", noun: "Heart beats",
    draw: (C) => ({ ...layer("heart", C, { main: heart(24, 26, 2.72) }), parts: { heart: null }, steps: [{ verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 }], back: ["heart"] }) },
  star: { color: "#FFB931", body: "glass", size: 0.6, label: "Star", at: [35.8, 35], on: "disc", noun: "Star twinkles",
    draw: (C) => ({ ...layer("star", C, { main: star(24, 25.6, 22.4) }), parts: { star: null }, steps: [{ verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" }], back: ["star"] }) },
  image: { color: "#3F9BFF", body: "paper", size: 0.9, label: "Image", at: [35.8, 34.4], on: "disc", noun: "Sun hops",
    draw: (C) => { const F = box(4, 6, 37, 32, 6), H = "M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z", S = disc(13.4, 14.4, 3.4); const l = layer("frame", C, { main: F, lt: [H] }); return { svg: `${l.svg}<g data-part="sun"><path d="${S}" fill="#FFE08A"/></g>`, glyph: `${l.glyph}<g data-part="sun"><path class="ko" d="${S}"/></g>`, line: `${l.line}<g data-part="sun"><path class="s lt" d="${S}"/></g>`, parts: { frame: null, sun: null }, steps: [{ verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" }], back: ["frame", "sun"] }; } },
  mic: { color: "#6E7BFF", body: "metal", size: 0.8, label: "Mic", at: [35, 34], on: "disc", noun: "Mic drops",
    draw: (C) => { const H = box(15.6, 3.4, 16.8, 26, 8.4), Y0 = "M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"; return { ...stack(layer("stand", C, { main: Y0 }), layer("head", C, { main: H })), parts: { stand: null, head: null }, steps: [{ verb: "press", part: "head", depth: 2, sfx: "click" }], back: ["stand", "head"] }; } },
  video: { color: "#6366F1", body: "plastic", size: 0.9, label: "Video", at: [35, 34], on: "disc", noun: "Camera shuts",
    draw: (C) => ({ ...stack(layer("lens", C, { main: "M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z" }), layer("body", C, { main: box(3.6, 10, 29.4, 28, 6) })), parts: { lens: null, body: null }, steps: [{ verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" }], back: ["lens", "body"] }) },
  phone: { leaning: true, color: "#22C55E", body: "plastic", size: 0.7, label: "Phone", at: [35.6, 13], on: "disc", noun: "Handset rattles",
    draw: (C) => ({ ...layer("handset", C, { main: "M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" }), parts: { handset: null }, steps: [{ verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" }], back: ["handset"] }) },
  circle: { last: true, under: "none", color: "#4C8DFF", body: "ui", size: 1, label: "Circle", at: [24, 24], k: 2.1, on: "face", noun: "Button presses",
    draw: (C) => ({ svg: `<g data-part="face1">${solid(disc(24, 23.4, 19.6), C, 1.8)}`, glyph: `<g data-part="face1"><path d="${disc(24, 24, 20)}"/>`, line: `<g data-part="face1"><circle class="s" cx="24" cy="24" r="19.4"/>`, close: "</g>", parts: { face1: null }, steps: [{ verb: "pop", part: "face1", scale: 1.06, tone: "none" }], back: [], inside: "face1" }) },
};
const KIND = { settings: "gear" }, WORD = { check: "check lands", x: "x shakes no", plus: "plus spins in", minus: "minus slides", warning: "warning wobbles", info: "i hops", question: "question tilts", download: "arrow drops in", upload: "arrow flies up", code: "brackets type", text: "lines write", sync: "arrows turn", heart: "heart beats", star: "star twirls", lock: "lock snaps", clock: "hands tick", gear: "gear turns", search: "lens looks round", edit: "pencil scribbles", user: "face nods", dot: "dot blinks", music: "note dances", video: "play pops", chart: "bars grow", off: "line strikes it out" };
const said = (kind) => { const w = WORD[kind] ?? STROKES[kind]?.says; if (!w) throw new Error(`mark ${kind} has no words for the story`); return w; };
const SHORT = /\b(ai|api|cpu|dna|dns|ev|ip|iv|nfc|ok|qr|rss|sd|sim|ssd|ssh|tv|ufo|usb|vip|vpn|3d)\b/g, WORDS = { "scales-justice": "Scales of justice", "paw-print": "Paw print" };
const say = (name) => { const w = WORDS[name] ?? name.replaceAll("-", " ").replace(SHORT, (x) => x.toUpperCase()); return w[0].toUpperCase() + w.slice(1); };

// A thing keeps its own words with a sign on it: qr-code-check is "QR code check". word: [icon, label].
const named = (name, word) => (word && name.startsWith(`${word[0]}-`) ? `${WORDS[word[0]] ?? word[1]} ${name.slice(word[0].length + 1).replaceAll("-", " ")}` : say(name));

// Every icon goes in here once.
// The lists below would also make these, but they are an icon we already have under another name. That name is in studio/aliases.js.
const TWINS = new Set("gemstone org-chart arrow-reply cancel-circle save-circle smile-circle sad-circle square-arrow-up-right-exit flip-flops noodle-bowl street-sign certificate-seal barrel arrow-blocked gantt-chart radiation arrows-up-down arrows-right-left".split(" "));
export const icons = new Proxy({}, { set: (all, name, icon) => { if (TWINS.has(name)) return true; if (name in all) throw new Error(`${name} is written twice`); all[name] = icon; return true; } });
// Never write over an icon that was drawn by hand.
const mine = (name) => { const f = new URL(`../../studio/icons/${name}.js`, import.meta.url); return !existsSync(f) || readFileSync(f, "utf8").startsWith("// Written by tools/family"); };
function add(name, group, base, kind, over = {}) {
  const B = { ...BASES[base], ...over }, C = shades(B.color), off = kind === "off", face = B.on === "face" && !off;
  const d = B.draw(C, off || over.center, face || !kind || over.center, over.units);
  const accent = off ? (apart("#FF5263", B.color) > 28 ? "#FF5263" : "#FFC83D") : kind ? over.accent ?? pickColor(kind, B.color) : undefined;
  const m = off ? slash(shades(accent), B.leaning) : kind ? mark(kind, ...B.at, (B.k ?? 1) * (face && LINES[kind] && base !== "file" ? 1.2 : 1), B.on, shades(accent), d.onLight ? { base: C.base, light: "#ffffff", shade: C.shade } : C) : null;
  const inside = d.inside && !off, put = (l) => d[l] + (inside ? (m?.[l] ?? "") + d.close : (d.close ?? "") + (m?.[l] ?? ""));
  const parts = { ...d.parts, ...(m && { mark: inside ? d.inside : null, ...m.parts }) };
  const hit = d.steps.map((s) => ({ ...s })), then = (m?.steps ?? []).map((s) => ({ ...s, delay: (s.delay ?? 0) + (m.word === "clock" ? 50 : 150) }));
  // The mark tells the news. Under it each family has one small sound of its own, or none.
  const under = B.under;
  if (m && under) for (const s of hit) s.sfx = under;
  icons[name] = { name, label: over.name ?? named(name, B.word), group, story: over.story ?? (m ? `${B.noun}, ${said(off ? "off" : kind)}` : B.noun), color: B.color, ...(m && !face && { accent }), ...(B.accent2 && { accent2: B.accent2 }), body: B.body, size: B.size,
    svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${put("svg")}</svg>`, glyph: put("glyph"), line: put("line"), parts,
    ...(m && !face && { glass: { front: [...(d.front ?? []), "mark"], back: d.back.length ? d.back : [d.inside], ...(d.top?.length && { top: d.top }), ...(d.filled && { filled: true }) } }), motion: [...hit, ...then] };
}
const family = (group, base, kinds, over) => { for (const k of kinds.split(" ")) add(BASES[base].last ? `${k}-${base}` : `${base}-${k}`, group, base, KIND[k] ?? k, over); };

family("Users", "user", "check x plus minus search settings lock star heart clock edit off");
family("Folders", "folder", "plus minus check x search lock heart star settings sync download upload code user clock");
family("File actions", "file", "check x minus lock edit user clock heart settings warning");
for (const [k, y] of [["code", 28], ["text", 27], ["music", 27.4], ["video", 27.6], ["chart", 27.6]]) add(`file-${k}`, "File actions", "file", k, { on: "face", at: [23.8, y], k: k === "code" ? 1.7 : k === "text" ? 1.55 : 1.4 });
family("Mail", "mail", "plus minus check x search warning lock heart star clock user settings edit off");
family("Messages", "message", "text plus minus check x search question warning lock heart star clock code user off");
family("Alerts & status", "bell", "plus check x dot clock settings off");
for (const [name, k, color, label] of [["info-circle", "info", "#4C8DFF", "Info"], ["help-circle", "question", "#9B6BFF", "Help"], ["alert-circle", "warning", "#FF8A3D", "Alert"], ["check-circle", "check", "#2FC274", "Check circle"], ["x-circle", "x", "#FF5263", "X circle"], ["plus-circle", "plus", "#16B8C4", "Plus circle"], ["minus-circle", "minus", "#FF6FA5", "Minus circle"]]) add(name, "Alerts & status", "circle", k, { color, name: label, noun: "Button swells" });
family("Cloud & servers", "cloud", "check x plus sync lock settings code off");
add("server", "Cloud & servers", "server", null, { noun: "Lights blink one by one" });
add("server-stack", "Cloud & servers", "server", null, { units: 3, color: "#3F8CFF", noun: "Three units blink in turn" });
family("Cloud & servers", "server", "check x plus lock settings warning");
add("database", "Databases", "database", null, { noun: "Top disc lifts and lands" });
family("Databases", "database", "plus minus check x search lock settings sync download warning star");
add("browser-window", "Browser & web", "browser", null, { noun: "Window clicks into place" });
family("Browser & web", "browser", "plus x check search lock code settings");
family("Basics", "square", "plus");
family("Basics", "square", "minus", { color: "#FF8F4A" });
family("Basics", "square", "x", { color: "#FF5263" });
family("Time", "calendar", "x minus clock star heart user");
family("Shopping", "cart", "check x minus");
family("Interface", "heart", "plus minus off");
family("Interface", "star", "plus minus off");
family("Interface", "image", "plus x off");
family("Media controls", "mic", "off");
family("Media controls", "video", "off");
family("Communication", "phone", "plus x off");
family("Access", "lock", "check x");
family("Access", "lock", "clock user", { k: 1.18 });
family("Access", "shield", "check x plus warning off");
family("Access", "shield", "lock user search", { k: 1.5 });

// The color a sign has on a button of its own. Yellow is deeper there, so a cream sign still shows.
const colorOf = (kind) => { const c = (STROKES[kind]?.col ?? LINES[kind]?.col ?? SHAPES[kind])[0]; return c === "#FFC83D" ? "#FFAE1F" : c; };
// A free drawing: parts are [name, path or paths, its own color if it has one].
function draw(name, group, story, color, size, parts, motion, { body = "ui", accent, glass } = {}) {
  const drawn = parts.map(([part, d, c]) => { const l = layer(part, shades(c ?? color), { main: d }); return c && accent ? { ...l, line: l.line.replaceAll('class="s"', 'class="s ac"') } : l; }), all = stack(...drawn), back = parts.filter((p) => p[2]).map((p) => p[0]), front = parts.filter((p) => !p[2]).map((p) => p[0]);
  icons[name] = { name, label: say(name), group, story, color, accent, body, size, svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${all.svg}</svg>`, glyph: all.glyph, line: all.line, parts: Object.fromEntries(parts.map((p) => [p[0], null])), ...(glass ?? (back.length && front.length) ? { glass: glass ?? { front, back } } : {}), motion };
}
// Which part sits in which, read from the drawing (an icon with its own play() lists no parts).
const nesting = (i) => { const out = {}; for (const s of [i.svg, i.glyph, i.line]) { const open = []; for (const [, end, tag, attrs, shut] of s.matchAll(/<(\/?)([\w-]+)([^>]*?)(\/?)>/g)) { if (end) { open.pop(); continue; } const p = attrs.match(/data-part="([^"]+)"/)?.[1]; if (p) out[p] ??= open.findLast(Boolean) ?? null; if (!shut) open.push(p); } } return out; };
// An icon of this run, or one drawn by hand. Never the file of an earlier run: it may be out of date.
const known = async (name) => {
  if (icons[name]) return icons[name];
  if (mine(name)) throw new Error(`${name} is a base before it is drawn: put its family file first`);
  return (await import(`../../studio/icons/${name}.js`)).default;
};
// A base from an icon that exists. step: the one short move it makes under its mark.
const from = async (icon, base) => {
  const i = await known(icon), inside = nesting(i), own = [...new Set([...Object.keys(i.parts ?? {}), ...Object.keys(inside)])], taken = ["base", "mark", "face", "hands", "shackle"].filter((p) => own.includes(p)), name = (p) => (taken.includes(p) ? `${p}0` : p);
  const wrap = (s) => `<g data-part="base">${taken.reduce((t, p) => t.replaceAll(`data-part="${p}"`, `data-part="${p}0"`), s.replace(/<svg[^>]*>|<\/svg>|<!--.*?-->/g, "").replace(/\s*\n\s*/g, ""))}</g>`;
  const parts = { base: null, ...Object.fromEntries(own.map((p) => [name(p), i.parts?.[p] ?? inside[p] ? name(i.parts?.[p] ?? inside[p]) : "base"])) };
  return { word: [icon, i.label], color: i.color, accent2: i.accent, on: "disc", at: [35.6, 34.6], ...base, draw: () => ({ svg: wrap(i.svg), glyph: wrap(i.glyph), line: wrap(i.line).replaceAll('class="s ac"', 'class="s a2"'), parts, steps: [base.step].flat().map((s) => ({ ...s, part: name(s.part ?? "base") })), back: ["base"], top: (i.glass?.top ?? []).filter((p) => own.includes(p)).map(name), filled: i.glass?.filled }) };
};
// A base we draw here: parts is a list of [name, what layer() takes, the part it sits in].
const own = (base, parts) => ({ on: "disc", at: [35.6, 34.6], ...base, draw: (C) => { const ls = parts(C); return { ...stack(...ls.map(([p, l]) => (l.svg ? l : layer(p, C, l)))), parts: Object.fromEntries(ls.map(([p, , up]) => [p, up ?? null])), steps: [base.step].flat(), back: ls.filter(([, , up]) => !up).map(([p]) => p) }; } });
// The thing itself, without a mark.
const bare = (key, name, group, story) => add(name ?? key, group, key, null, { noun: story, under: undefined });
const things = maker({ icons, layer, stack, shades, say });
const kit = { things, own, bare, from, add, family, draw, colorOf, BASES, solid, icons, disc, box, cap, band, shift, shades, layer, stack, mixed, n, heart, star, HEAD, BODY, BUBBLE, SHIELD };
for (const f of ["./special.mjs", "./basics.mjs", "./signs.mjs", "./arrows.mjs", "./plain.mjs", "./objects.mjs", "./letters.mjs", "./faces.mjs", "./weather.mjs", "./space.mjs", "./sets.mjs", "./layout.mjs", "./text.mjs", "./charts.mjs", "./people.mjs", "./food.mjs", "./animals.mjs", "./places.mjs", "./moving.mjs", "./house.mjs", "./hobby.mjs", "./culture.mjs", "./tech.mjs", "./pairs.mjs", "./signs2.mjs", "./arrows2.mjs", "./layout2.mjs", "./sets2.mjs", "./trips.mjs", "./things2.mjs", "./things3.mjs", "./code.mjs", "./work.mjs", "./things4.mjs", "./pairs2.mjs", "./pairs3.mjs"]) await (await import(f)).default(kit);

const file = (i) => {
  const q = (v) => JSON.stringify(v), tidy = (s) => s.replace(/ {2,}/g, " ").replace(/ Z/g, " Z").replace(/ "/g, '"').replace(/></g, ">\n    <").replace(/`/g, "");
  const obj = (o) => `{ ${Object.entries(o).map(([k, v]) => `${/^\w+$/.test(k) ? k : q(k)}: ${v && typeof v === "object" && !Array.isArray(v) ? obj(v) : q(v)?.replaceAll(",", ", ")}`).join(", ")} }`;
  return `// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: ${q(i.name)}, label: ${q(i.label)}, group: ${q(i.group)}, story: ${q(i.story)}, color: ${q(i.color)}${i.accent ? `, accent: ${q(i.accent)}` : ""}${i.accent2 ? `, accent2: ${q(i.accent2)}` : ""}${i.glowColor ? `, glowColor: ${q(i.glowColor)}` : ""},
  body: ${q(i.body)}, size: ${i.size},${i.glass ? `\n  glass: ${obj(i.glass)},` : ""}
  svg: \`${tidy(i.svg)}\`,
  glyph: \`
    ${tidy(i.glyph)}\`,
  line: \`
    ${tidy(i.line)}\`,
  pen: ${penText(i.pen)},
  parts: ${obj(i.parts)},
  motion: [
${i.motion.map((m) => `    ${obj(m)},`).join("\n")}
  ],
};
`;
};
const taken = Object.keys(icons).filter((name) => !mine(name));
if (taken.length) throw new Error(`drawn by hand, will not write over: ${taken.join(", ")}`);
const only = process.argv[2]?.split(",");
const lost = only?.filter((name) => !icons[name]) ?? [];
if (lost.length) throw new Error(`no such icon in these families: ${lost.join(", ")}`);
let count = 0;
for (const i of Object.values(icons)) i.pen = penOf(i); // the line style: tools/pen
for (const i of Object.values(icons)) i.motion = scored(i); // who sounds like what: tools/sound/scheme.mjs
for (const i of Object.values(icons)) if (!only || only.includes(i.name)) { writeFileSync(new URL(`../../studio/icons/${i.name}.js`, import.meta.url), file(i)); count++; }
// A full run also takes away the files of icons that were renamed or dropped here.
const gone = [];
if (!only) for (const f of readdirSync(new URL("../../studio/icons/", import.meta.url))) { const name = f.replace(/\.js$/, ""); if (f.endsWith(".js") && f !== "index.js" && f !== "kit.js" && !icons[name] && mine(name)) { gone.push(name); unlinkSync(new URL(`../../studio/icons/${f}`, import.meta.url)); } }
console.log(`${count} icons written`);
if (gone.length) console.log(`taken away: ${gone.join(", ")}\nnow run: go run ./cmd/kerincing index`);
