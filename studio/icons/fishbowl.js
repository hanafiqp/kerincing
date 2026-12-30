import { solid, gloss } from "./kit.js";
const C = { base: "#3FA9F5", shade: "#1F86D1", light: "#D5EEFF", glass: "#EEF8FF", glassShade: "#C4DDEE", fish: "#FF8A3D", fishShade: "#D9662A" };
// Round glass fishbowl with a lip, two-thirds full of water, a goldfish inside and two bubbles.
// The goldfish turns around in the water and the bubbles pop.
const BOWL = "M16.5 10.5 H31.5 C39 13.5 42 19.5 42 27 C42 36.5 34 43.8 24 43.8 C14 43.8 6 36.5 6 27 C6 19.5 9 13.5 16.5 10.5 Z";
const LIP = "M13.5 9.5 A2 2 0 0 1 15.5 7.5 H32.5 A2 2 0 0 1 34.5 9.5 V10.5 A2 2 0 0 1 32.5 12.5 H15.5 A2 2 0 0 1 13.5 10.5 Z";
const WATER = "M7.5 19 H40.5 C41.6 21.5 42 24 42 27 C42 36.5 34 43.8 24 43.8 C14 43.8 6 36.5 6 27 C6 24 6.4 21.5 7.5 19 Z";
const INNER = "M17 13 H31 C37 15.5 39.5 20.5 39.5 27 C39.5 35 32.5 41.3 24 41.3 C15.5 41.3 8.5 35 8.5 27 C8.5 20.5 11 15.5 17 13 Z";
const WATER_G = "M9.4 20.5 H38.6 C39.2 22.5 39.5 24.6 39.5 27 C39.5 35 32.5 41.3 24 41.3 C15.5 41.3 8.5 35 8.5 27 C8.5 24.6 8.8 22.5 9.4 20.5 Z";
const FISH = "M15.5 32 C17.2 28 21.4 26.4 24.8 27.2 C26.6 27.6 28.2 28.6 29.4 30 L33.8 27.2 Q35 26.6 35 27.9 V36.1 Q35 37.4 33.8 36.8 L29.4 34 C28.2 35.4 26.6 36.4 24.8 36.8 C21.4 37.6 17.2 36 15.5 32 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const B1 = disc(12.6, 27, 2.4), B2 = disc(18.6, 23.6, 1.9);
export default {
  name: "fishbowl", label: "Fishbowl", group: "Pets & farm", story: "Goldfish turns around, bubbles pop", color: C.base, accent: C.fish,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOWL, { base: C.glass, shade: C.glassShade }, 1.2)}
  <path d="${WATER}" fill="${C.base}"/>
  <path class="dt" d="M8.5 37 C14 41.5 34 41.5 39.5 37 C36 41.5 30 43.8 24 43.8 C18 43.8 12 41.5 8.5 37 Z" fill="${C.shade}"/>
  <path d="${LIP}" fill="${C.glassShade}"/>
  <g data-part="fish">${solid(FISH, { base: C.fish, shade: C.fishShade }, 0.8)}
    <circle cx="20.6" cy="31.2" r="1.2" fill="#3A2530"/></g>
  <g data-part="bubbles"><path d="${B1}" fill="${C.light}"/><path d="${B2}" fill="${C.light}"/></g>
  <path class="hl" d="M11 18 A15 15 0 0 1 16 13.8" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path d="${BOWL}"/><path class="ko" d="${INNER}"/>
  <path d="${WATER_G}"/>
  <path class="gap" d="${LIP}"/><path d="${LIP}"/>
  <g data-part="fish"><path class="ko" d="${FISH}"/></g>
  <g data-part="bubbles"><path class="ko" d="${B1}"/><path class="ko" d="${B2}"/></g>`,
  line: `
  <path class="s lt" d="${BOWL}"/>
  <path class="s" d="${WATER}"/>
  <path class="s lt" d="${LIP}"/>
  <g data-part="fish"><path class="s ac" d="${FISH}"/><circle class="dot" cx="20.6" cy="31.2" r="1"/></g>
  <g data-part="bubbles"><path class="s lt" d="${B1}"/><path class="s lt" d="${B2}"/></g>`,
  parts: { fish: null, bubbles: null },
  face: { part: "fish", x: 20.8, y: 31.2, s: 0.5 },
  motion: [
    { verb: "open", sfx: "none", part: "fish", hinge: [25.2, 32], mode: "fold", axis: "x", fold: -1, hold: 520, material: "soft" },
    { verb: "pop", sfx: "bubble", part: "bubbles", scale: 1.35, beats: 2, gap: 60, delay: 180 },
  ],
  pen: { 1: [18.2, 7.2], 2: "M14.8 10 L33.2 10" },
};
