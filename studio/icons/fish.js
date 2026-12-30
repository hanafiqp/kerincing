import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A45", shade: "#D9572A", light: "#FFE0D0", bubble: "#9AD8FF" };
// Goldfish, side view facing left: an oval body with a back fin, a fan tail, a big eye; two bubbles rise from its mouth.
const BODY = "M5.5 25 C8 17 15 13.5 21 14 C23 10.5 27 9.5 29.5 11 L28.5 16 C30.5 17.5 32 19.5 33 21.5 L33.5 25 L33 28.5 C30 34 23 37 16 36 C10 35 6.5 30 5.5 25 Z";
const TAIL = "M31 25 L41.5 15.5 Q44 14 44 17 V33 Q44 36 41.5 34.5 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const B1 = disc(7, 11, 2.6), B2 = disc(12, 5, 1.9);
export default {
  name: "fish", label: "Fish", group: "Animals", story: "Fish wiggles its tail, bubbles rise", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="fish">
    <g data-part="tail">${solid(TAIL, C, 1.2)}
      <path class="dt" d="M36 22 L41 18 M36 28 L41 32" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/></g>
    ${solid(BODY, C, 1.4)}
    <path class="dt" d="M19.5 19 Q22 25 19.5 31" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="13" cy="22" r="3.2" fill="${C.light}"/><circle cx="12.4" cy="22.2" r="1.6" fill="#3A2530"/>
    <path class="dt" d="M6.5 27 Q8 28 9.5 27" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(13, 16.5, 6)}</g>
  <g data-part="bubbles"><path d="${B1}" fill="${C.bubble}"/><path d="${B2}" fill="${C.bubble}"/>
    <circle class="dt" cx="6.2" cy="10.2" r=".8" fill="#fff"/></g>
</svg>`,
  glyph: `
  <g data-part="fish"><g data-part="tail"><path d="${TAIL}"/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <circle class="ko" cx="13" cy="22" r="3.2"/><circle cx="12.4" cy="22.2" r="1.5"/></g>
  <g data-part="bubbles"><path d="${B1}"/><path d="${B2}"/></g>`,
  line: `
  <g data-part="fish"><g data-part="tail"><path class="s" d="${TAIL}"/></g>
    <path class="s" d="${BODY}"/><path d="M19.5 19.5 Q21.8 25 19.5 30.5"/>
    <circle class="s lt" cx="13" cy="22" r="3"/><circle class="dot" cx="12.6" cy="22.2" r="1"/></g>
  <g data-part="bubbles"><path class="s lt" d="${B1}"/><path class="s lt" d="${B2}"/></g>`,
  parts: { fish: null, tail: "fish", bubbles: null },
  face: { part: "fish", x: 15, y: 23, s: 0.9 },
  motion: [
    { verb: "ring", part: "fish", pivot: [20, 25], style: "swing", amp: 5, cycles: 2, tone: "none", sfx: "none", lag: { part: "tail", pivot: [32, 25], amp: 18 } },
    { verb: "slide", sfx: "bubble", part: "bubbles", by: [-1, -4], hold: 160, material: "none", delay: 120 },
  ],
  pen: { 1: [56, 6.3] },
};
