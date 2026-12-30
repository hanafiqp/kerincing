import { solid, gloss } from "./kit.js";
const C = { base: "#8C6B5D", shade: "#6B4E42", light: "#F3E3D8", wool: "#FFF6E8", woolShade: "#E8D6BC" };
// Sheep, side view facing right: a fluffy cloud of wool, a dark face with a floppy ear,
// two dark legs. The wool puffs up twice and the head lifts: baa.
const WOOL = "M10 33 A4.5 4.5 0 0 1 7 25.5 A4.5 4.5 0 0 1 11 18 A5 5 0 0 1 19 14.5 A5 5 0 0 1 27 14 A5 5 0 0 1 34 18 A4.5 4.5 0 0 1 36.5 25.5 A4.5 4.5 0 0 1 33 33 A5 5 0 0 1 25 36.5 A5 5 0 0 1 17.5 36.5 A5 5 0 0 1 10 33 Z";
const FACE = "M31 18.5 C32.5 14 37.5 12.5 41 14.8 C43.8 16.7 44.4 21.5 43 25.2 C42 28 39.5 29.6 37 29.2 C33.6 28.7 31.4 26 31 22.5 Z";
const EAR = "M33 18 C30.5 16.2 27.6 16.6 26.4 18.8 C28.6 21 31.2 21 33.4 20 Z";
const LEGS = "M13 33 H16.5 V42 A1.5 1.5 0 0 1 15 43.5 H14.5 A1.5 1.5 0 0 1 13 42 Z M25 33 H28.5 V42 A1.5 1.5 0 0 1 27 43.5 H26.5 A1.5 1.5 0 0 1 25 42 Z";
export default {
  name: "sheep", label: "Sheep", group: "Pets & farm", story: "Wool puffs up twice, head lifts: baa", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sheep">
    <path d="${LEGS}" fill="${C.base}"/>
    ${solid(WOOL, { base: C.wool, shade: C.woolShade }, 1.4)}
    <path class="dt" d="M14 24 A3 3 0 0 1 19 22 M22 29 A3 3 0 0 1 27 27" fill="none" stroke="${C.woolShade}" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="head">${solid(FACE, C, 1)}
      <path d="${EAR}" fill="${C.shade}"/>
      <circle cx="38.5" cy="19.5" r="1.7" fill="#2A1E1A"/><circle class="dt" cx="39" cy="19" r=".5" fill="#fff"/>
      ${gloss(34, 16, 3)}</g></g>
</svg>`,
  glyph: `
  <g data-part="sheep"><path d="${LEGS}"/>
    <path class="gap" d="${WOOL}"/><path d="${WOOL}"/>
    <g data-part="head"><path class="gap" d="${FACE}"/><path d="${FACE}"/>
      <path class="gap" d="${EAR}"/><path d="${EAR}"/><circle class="ko" cx="38.5" cy="19.5" r="1.8"/></g></g>`,
  line: `
  <g data-part="sheep"><path class="s" d="${LEGS}"/>
    <path class="s lt" d="${WOOL}"/>
    <g data-part="head"><path class="s" d="${FACE}"/><path class="s" d="${EAR}"/><circle class="dot" cx="38.5" cy="19.5" r="1.2"/></g></g>`,
  parts: { sheep: null, head: "sheep" },
  face: { part: "head", x: 38, y: 20, s: 0.7 },
  motion: [
    { verb: "pop", sfx: "none", part: "sheep", scale: 1.07, beats: 2, gap: 100, origin: "50% 100%", tone: "none" },
    { verb: "ring", sfx: "baa", part: "head", pivot: [33, 25], style: "swing", amp: 10, cycles: 1, tone: "none", delay: 60 },
  ],
  pen: { 0: "M14.75 34.3 L14.75 42.2 M26.75 34.3 L26.75 42.2", 2: [12.8, 5.6], 3: "M32.22 19.13 L30.32 18.85 Q29.51 18.73 28.75 19.02 L27.98 19.31" },
};
