import { solid } from "./kit.js";
const C = { base: "#FFC531", shade: "#E59F0A", light: "#FFF1C4", seeds: "#9A5B2C", leaf: "#4CBF5A", leafShade: "#2F9A3F" };
const f = (v) => +v.toFixed(2);
// A sunflower: a ring of pointed petals around a big seed disc, on a stem with two leaves.
// The head turns sideways (as if following the sun) and turns back.
const HX = 24, HY = 16.5, RO = 13.5, RI = 9.6, N = 12;
const HEAD = "M" + Array.from({ length: N * 2 }, (_, k) => {
  const r = k % 2 ? RI : RO, t = ((-90 + (180 / N) * k) * Math.PI) / 180;
  return `${f(HX + r * Math.cos(t))} ${f(HY + r * Math.sin(t))}`;
}).join(" L") + " Z";
const DISC = `M${HX - 7} ${HY} A7 7 0 1 0 ${HX + 7} ${HY} A7 7 0 1 0 ${HX - 7} ${HY} Z`;
const LEAF_L = "M24 39 C18 40 12 37 10 31 C16 30 21.5 33 24 39 Z";
const LEAF_R = "M24 35.5 C30 36.5 36 33.5 38 27.5 C32 26.5 26.5 29.5 24 35.5 Z";
export default {
  name: "sunflower", label: "Sunflower", group: "Garden", story: "Head turns to follow the sun", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 28 V43.5" fill="none" stroke="${C.leafShade}" stroke-width="2.8" stroke-linecap="round"/>
  <path d="${LEAF_L}" fill="${C.leafShade}"/><path d="${LEAF_R}" fill="${C.leaf}"/>
  <g data-part="head">${solid(HEAD, C, 1.2)}
    <path d="${DISC}" fill="${C.seeds}"/>
    <path class="dt" d="M21 14 h.01 M26 13.5 h.01 M23.5 18 h.01 M27.5 18.5 h.01 M20.5 19 h.01" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round" opacity=".7"/></g>
</svg>`,
  glyph: `
  <rect x="22.7" y="28" width="2.6" height="15.5" rx="1.3"/><path d="${LEAF_L}"/><path d="${LEAF_R}"/>
  <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/><path class="ko" d="${DISC}"/></g>`,
  line: `
  <path d="M24 30 V43.5"/><path class="s ac" d="${LEAF_L}"/><path class="s ac" d="${LEAF_R}"/>
  <g data-part="head"><path class="s" d="${HEAD}"/><path class="s lt" d="${DISC}"/>
    <circle class="dot" cx="22" cy="15" r="1.2"/><circle class="dot" cx="26.5" cy="18.5" r="1.2"/></g>`,
  parts: { head: null },
  motion: [{ verb: "open", sfx: "sparkle", part: "head", hinge: [24, 16.5], mode: "fold", axis: "x", fold: 0.5, hold: 520, material: "soft" }],
};
