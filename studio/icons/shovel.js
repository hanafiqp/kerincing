import { solid } from "./kit.js";
const C = { base: "#26B5A5", shade: "#178C7F", light: "#D2F3EE", wood: "#D9A066", soil: "#B97A45", soilShade: "#94592A" };
const f = (v) => +v.toFixed(2);
// A garden spade held at a slant: T-grip up-right, long wooden shaft, broad pointed blade down-left
// with its tip in a low heap of soil. It digs in along its shaft and two clods jump out.
// The spade is drawn pointing straight down from the blade's shoulder, then turned 45 degrees.
const NECK = [20.8, 27.2], R = Math.SQRT1_2;
const P = (x, y) => `${f(NECK[0] + (x - y) * R)} ${f(NECK[1] + (x + y) * R)}`;
const BLADE = `M${P(-7, 1.8)} Q${P(-7, 0)} ${P(-5.2, 0)} L${P(5.2, 0)} Q${P(7, 0)} ${P(7, 1.8)} L${P(7, 8)} C${P(7, 13)} ${P(3.5, 16)} ${P(0, 18.5)} C${P(-3.5, 16)} ${P(-7, 13)} ${P(-7, 8)} Z`;
const SHAFT = `M${P(-2.2, 2)} L${P(2.2, 2)} L${P(2.2, -25)} L${P(-2.2, -25)} Z`;
const GRIP = `M${P(-4.6, -22)} L${P(4.6, -22)} A2.6 2.6 0 0 0 ${P(4.6, -27.2)} L${P(-4.6, -27.2)} A2.6 2.6 0 0 0 ${P(-4.6, -22)} Z`;
const MOUND = "M4 44 C4 39.5 9 37 15.5 37 C22 37 27 39.5 27 44 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const CLODS = `${disc(7.5, 28.5, 3.4)} ${disc(31, 38.5, 3.4)}`;
export default {
  name: "shovel", label: "Shovel", group: "Garden", story: "Spade digs into soil, clods jump out", color: C.base, accent: C.soil,
  face: { part: "spade", x: 17, y: 30.5, s: 0.8 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="clods" d="${CLODS}" fill="${C.soil}" opacity="0"/>
  <g data-part="spade">
    <path d="${SHAFT}" fill="${C.wood}"/><path d="${GRIP}" fill="${C.shade}"/>
    ${solid(BLADE, C, 1.2)}
    <path class="hl" d="M${P(-4, 3.5)} L${P(-4, 9)}" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/></g>
  <path d="${MOUND}" fill="${C.soil}"/>
  <path class="dt" d="M9 41.5 h3 M18 40.5 h3" stroke="${C.soilShade}" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path data-part="clods" d="${CLODS}" opacity="0"/>
  <g data-part="spade"><path d="${SHAFT}"/><path d="${GRIP}"/><path d="${BLADE}"/></g>
  <path class="gap" d="${MOUND}"/><path class="t2" d="${MOUND}"/>`,
  line: `
  <g data-part="clods" opacity="0"><path class="s ac" d="${CLODS}"/></g>
  <g data-part="spade"><path class="s lt" d="${SHAFT}"/><path class="s" d="${GRIP}"/><path class="s" d="${BLADE}"/></g>
  <path class="s ac" d="${MOUND}"/>`,
  parts: { clods: null, spade: null },
  motion: [
    { verb: "slide", sfx: "crunch", sfxAt: 120, part: "spade", by: [-2.5, 2.5], hold: 200 },
    { verb: "light", glow: "clods", hold: 260, tone: "none", delay: 180 },
    // The clods fade out (light, 180 + 120 + 260 + 350 ms) before the slide springs back (180 + 300 + 440 ms).
    { verb: "slide", part: "clods", by: [0, -5], hold: 440, material: "none", delay: 180 },
  ],
  pen: { 1: "M20.3 27.7 L37.56 10.44", 2: "M42.37 13.98 L34.02 5.63", 3: [48.2, 5.6], 4: [33.8, 5.6] },
};
