import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
const A = { base: "#3CCB6C", shade: "#24A453", light: "#DDF8E6" };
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
// A doorway with its door standing open, and an arrow going in.
const WAY = round([[17, 4], [43, 4], [43, 39.5], [17, 39.5]], 3);
const HOLE = round([[21, 7.8], [39.5, 7.8], [39.5, 39], [21, 39]], 1.6);
// The frame as a ring: the second outline runs the other way round, so it is a real hole.
const FRAME = WAY + " " + round([[20.9, 7.9], [20.9, 36.2], [39.3, 36.2], [39.3, 7.9]], 1.4);
const LEAF = round([[31, 9], [43, 4], [43, 39.5], [31, 44.5]], 2.4);
const KNOB = [34.6, 27];
const ARROW = round(aim([28.5, 22], 0, 25, 11.5, 10.5, 4.4), 2.4);
export default {
  name: "log-in", label: "Log in", group: "Cursors & actions", story: "Arrow walks in, the door swings open", color: C.base, accent: A.base, body: "wood", size: 1.6,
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
    { verb: "open", part: "leaf", mode: "fold", axis: "x", hinge: [43, 24], fold: 0.6, hold: 260, sfx: "latch" },
    { verb: "slide", part: "arrow", by: [3.5, 0], hold: 220, material: "none", delay: 80 },
  ],
  glass: { front: ["leaf"], back: ["way", "arrow"] },
  pen: { 0: [10.4, 7.4], 1: "M26.12 22 L4.8 22 M18.2 30.96 L26.12 22 L18.2 13.04" },
};
