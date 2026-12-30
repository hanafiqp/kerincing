import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
const A = { base: "#FF5F57", shade: "#D63B35", light: "#FFE1DF" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner); a point's third number is its own radius.
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(p[2] ?? r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// An arrow of length len with its tip at (x, y), pointing deg clockwise from right: head hl long and 2hw wide, shaft 2sw thick.
const aim = ([x, y], deg, len, hl, hw, sw) => {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
  return [[0, 0], [-hl, hw], [-hl, sw], [-len, sw], [-len, -sw], [-hl, -sw], [-hl, -hw]].map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]);
};
// A doorway with its door standing open, and an arrow going out.
const WAY = round([[31, 4], [5, 4], [5, 39.5], [31, 39.5]], 3);
const HOLE = round([[27, 7.8], [8.5, 7.8], [8.5, 39], [27, 39]], 1.6);
// The frame as a ring: the second outline runs the other way round, so it is a real hole.
const FRAME = WAY + " " + round([[27.1, 7.9], [27.1, 36.2], [8.7, 36.2], [8.7, 7.9]], 1.4);
const LEAF = round([[17, 9], [5, 4], [5, 39.5], [17, 44.5]], 2.4);
const KNOB = [13.399999999999999, 27];
const ARROW = round(aim([45, 22], 0, 25, 11.5, 10.5, 4.4), 2.4);
export default {
  name: "log-out", label: "Log out", group: "Cursors & actions", story: "Door swings wide, arrow walks out", color: C.base, accent: A.base, body: "wood", size: 2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="way">${solid(WAY, C, 1.4)}<path d="${HOLE}" fill="${C.light}"/></g>
  <g data-part="arrow">${solid(ARROW, A, 1.4)}</g>
  <g data-part="leaf">${solid(LEAF, C, 1.4)}<circle cx="${KNOB[0]}" cy="${KNOB[1]}" r="1.8" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="way"><path d="${FRAME}"/></g>
  <g data-part="arrow"><path class="gap" d="${ARROW}"/><path d="${ARROW}"/></g>
  <g data-part="leaf"><path class="gap" d="${LEAF}"/><path d="${LEAF}"/><circle class="ko" cx="${KNOB[0]}" cy="${KNOB[1]}" r="1.8"/></g>`,
  line: `
  <g data-part="way"><path class="s lt" d="${WAY}"/></g>
  <g data-part="arrow"><path class="s ac" d="${ARROW}"/></g>
  <g data-part="leaf"><path class="s" d="${LEAF}"/><circle class="dot" cx="${KNOB[0]}" cy="${KNOB[1]}"/></g>`,
  parts: { way: null, leaf: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [2.5, 0], hold: 380, material: "none" },
    { verb: "open", part: "leaf", mode: "fold", axis: "x", hinge: [5, 24], fold: 0.6, hold: 120, delay: 120, sfx: "glide" },
  ],
  glass: { front: ["leaf"], back: ["way", "arrow"] },
  pen: { 0: [109.4, 7.4], 1: "M42.61 22 L21.3 22 M34.7 30.96 L42.61 22 L34.7 13.04", 2: [84.8, 6.7] },
};
