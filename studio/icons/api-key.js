import { solid, gloss } from "./kit.js";
const C = { base: "#7A67FF", shade: "#5443D1", light: "#E8E4FF", blade: "#FFC93C", bladeShade: "#D99A1A" };
// A key for programs: its square bow is stamped with a pair of code braces.
const BOW = "M15 4 H33 A5 5 0 0 1 38 9 V25 A5 5 0 0 1 33 30 H15 A5 5 0 0 1 10 25 V9 A5 5 0 0 1 15 4 Z";
const BLADE = "M19.5 28 H28.5 V34 H32 A1.5 1.5 0 0 1 33.5 35.5 V38 A1.5 1.5 0 0 1 32 39.5 H28.5 V41.4 A2 2 0 0 1 27.8 42.9 L25.2 45 A1.9 1.9 0 0 1 22.8 45 L20.2 42.9 A2 2 0 0 1 19.5 41.4 Z";
const OPEN = "M21 10.5 H20 A2.2 2.2 0 0 0 17.8 12.7 V15 A2 2 0 0 1 15.8 17 A2 2 0 0 1 17.8 19 V21.3 A2.2 2.2 0 0 0 20 23.5 H21";
const SHUT = "M27 10.5 H28 A2.2 2.2 0 0 1 30.2 12.7 V15 A2 2 0 0 0 32.2 17 A2 2 0 0 0 30.2 19 V21.3 A2.2 2.2 0 0 1 28 23.5 H27";
// The same brace as a filled shape, for the glyph.
const FULL = "M21 9.1 H20 A3.6 3.6 0 0 0 16.4 12.7 V15 A.6 .6 0 0 1 15.8 15.6 A1.4 1.4 0 0 0 15.8 18.4 A.6 .6 0 0 1 16.4 19 V21.3 A3.6 3.6 0 0 0 20 24.9 H21 A1.4 1.4 0 0 0 21 22.1 H20 A.8 .8 0 0 1 19.2 21.3 V19 Q19.2 17.8 18.3 17 Q19.2 16.2 19.2 15 V12.7 A.8 .8 0 0 1 20 11.9 H21 A1.4 1.4 0 0 0 21 9.1 Z";
export default {
  name: "api-key", label: "API key", group: "Access", story: "Braces pop, key turns", color: C.base, accent: C.blade,
  body: "metal", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="key">${solid(BLADE, { base: C.blade, shade: C.bladeShade }, 1.2)}${solid(BOW, C, 1.6)}${gloss(15, 5.8, 9)}
    <g data-part="code" fill="none" stroke="${C.light}" stroke-width="2.6" stroke-linecap="round"><path d="${OPEN}"/><path d="${SHUT}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="key"><path d="${BLADE}"/><path class="gap" d="${BOW}"/><path d="${BOW}"/>
    <g data-part="code"><path class="ko" d="${FULL}"/><path class="ko" d="${FULL}" transform="matrix(-1 0 0 1 48 0)"/></g></g>`,
  line: `
  <g data-part="key"><path class="s ac" d="${BLADE}"/><path class="s" d="${BOW}"/><g data-part="code"><path d="${OPEN}"/><path d="${SHUT}"/></g></g>`,
  parts: { key: null, code: "key" },
  glass: { front: ["key"] },
  motion: [
    { verb: "pop", sfx: "typing", part: "code", scale: 1.2, tone: "none" },
    { verb: "open", sfx: "click", part: "key", hinge: [24, 24], mode: "fold", axis: "x", fold: 0.35, hold: 140, delay: 380 },
  ],
  pen: { 1: [27.2, 7] },
};
