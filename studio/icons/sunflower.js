import { solid } from "./kit.js";
const C = { base: "#FFC531", shade: "#E59F0A", light: "#FFF1C4", seeds: "#9A5B2C", leaf: "#4CBF5A", leafShade: "#2F9A3F" };
const f = (v) => +v.toFixed(2);
// A sunflower: ten broad pointed petals around a big seed disc, on a stem with two leaves at the foot.
// The head turns sideways (as if following the sun) and turns back.
const HX = 24, HY = 19, RO = 15, RI = 10.6, N = 10;
const at = (r, deg) => { const t = (deg * Math.PI) / 180; return `${f(HX + r * Math.cos(t))} ${f(HY + r * Math.sin(t))}`; };
const HEAD = `M${at(RI, -90 - 180 / N)} ` + Array.from({ length: N }, (_, k) => {
  const a = -90 + (360 / N) * k, h = 180 / N;
  return `Q${at(RO * 0.94, a - h * 0.75)} ${at(RO, a)} Q${at(RO * 0.94, a + h * 0.75)} ${at(RI, a + h)}`;
}).join(" ") + " Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const DISC = disc(HX, HY, 6.2);
const LEAF_L = "M24 43.5 C17 44.5 10.5 41.5 8 34.5 C15.5 33 21.5 36.5 24 43.5 Z";
const LEAF_R = "M24 43.5 C31 44.5 37.5 41.5 40 34.5 C32.5 33 26.5 36.5 24 43.5 Z";
export default {
  name: "sunflower", label: "Sunflower", group: "Garden", story: "Head turns to follow the sun", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 30 V43.5" fill="none" stroke="${C.leafShade}" stroke-width="2.8" stroke-linecap="round"/>
  <path d="${LEAF_L}" fill="${C.leafShade}"/><path d="${LEAF_R}" fill="${C.leaf}"/>
  <g data-part="head">${solid(HEAD, C, 1.2)}
    <path d="${DISC}" fill="${C.seeds}"/>
    <path class="dt" d="M21 17 h.01 M25.5 16 h.01 M24 20 h.01 M28 19.5 h.01 M21.5 22 h.01" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round" opacity=".7"/></g>
</svg>`,
  glyph: `
  <rect x="22.7" y="30" width="2.6" height="13.5" rx="1.3"/><path d="${LEAF_L}"/><path d="${LEAF_R}"/>
  <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/><path class="ko" d="${DISC}"/></g>`,
  line: `
  <path d="M24 33 V43.5"/><path class="s ac" d="${LEAF_L}"/><path class="s ac" d="${LEAF_R}"/>
  <g data-part="head"><path class="s" d="${HEAD}"/><path class="s lt" d="${DISC}"/></g>`,
  parts: { head: null },
  motion: [{ verb: "open", sfx: "sparkle", part: "head", hinge: [24, 19], mode: "fold", axis: "x", fold: 0.66, hold: 520, material: "soft" }],
  pen: { 1: [26, 6.2], 2: [11.6, 6.2] },
};
