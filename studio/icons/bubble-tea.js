import { solid, gloss } from "./kit.js";
const C = { base: "#F2A65A", shade: "#C97B2E", light: "#FFE9CF", pearl: "#4A2E22", straw: "#FF6F9A", strawShade: "#D9497A" };
// Bubble tea: a tapered cup sealed with a film, a fat straw stuck through it, dark tapioca pearls
// at the bottom. The straw lifts and stabs back through the film (pop), the pearls bob.
const CUP = "M12 15 H36 L33.2 40.8 A2.5 2.5 0 0 1 30.7 43 H17.3 A2.5 2.5 0 0 1 14.8 40.8 Z";
const LID = "M10.5 11.5 H37.5 A1.5 1.5 0 0 1 39 13 V14.5 A1.5 1.5 0 0 1 37.5 16 H10.5 A1.5 1.5 0 0 1 9 14.5 V13 A1.5 1.5 0 0 1 10.5 11.5 Z";
const STRAW = `x="23" y="1.5" width="4.6" height="30" rx="1.6" transform="rotate(14 25.3 16)"`;
const PEARLS = [[19, 38.2], [24, 39.4], [29, 38.2]];
export default {
  name: "bubble-tea", label: "Bubble tea", group: "Drinks", story: "Straw stabs the lid, pearls bob", color: C.base, accent: C.straw,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="straw"><rect ${STRAW} fill="${C.straw}"/></g>
  ${solid(CUP, C, 1.6)}
  <rect class="hl" x="15.5" y="19" width="2" height="13" rx="1" fill="#fff" opacity=".4"/>
  <g data-part="pearls">${PEARLS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${C.pearl}"/>`).join("")}</g>
  <g data-part="film">${solid(LID, { base: C.light, shade: C.shade }, 1)}</g>
</svg>`,
  glyph: `
  <g data-part="straw"><rect ${STRAW}/></g>
  <path class="gap" d="${CUP}"/><path d="${CUP}"/>
  <g data-part="pearls">${PEARLS.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="2"/>`).join("")}</g>
  <g data-part="film"><path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <g data-part="straw"><rect class="s ac" ${STRAW}/></g>
  <path class="s" d="${CUP}"/>
  <g data-part="pearls">${PEARLS.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.6"/>`).join("")}</g>
  <g data-part="film"><path class="s" d="${LID}"/></g>`,
  parts: { straw: null, pearls: null, film: null },
  motion: [
    { verb: "slide", part: "straw", by: [1.5, -5.8], hold: 140, material: "none" },
    { verb: "pop", part: "film", scale: 1.08, delay: 470 },
    { verb: "pop", part: "pearls", scale: 1.25, beats: 2, gap: 60, origin: "50% 100%", tone: "none", delay: 500 },
  ],
  pen: { 0: "M25.3 2.8 L25.3 30.2", 1: [30.2, 6.8], 5: "M10.3 13.75 L37.7 13.75" },
};
