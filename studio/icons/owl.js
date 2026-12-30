import { solid, gloss } from "./kit.js";
const C = { base: "#E0954A", shade: "#B86F2B", light: "#FFE9CC", beak: "#FFC43D", dark: "#3B2A24" };
// Owl seen from the front: an egg body with two ear tufts, two big round eyes, a small beak, a pale belly.
const BODY = "M10 20 L9 8 Q9 6.5 10.5 7.2 L17 11 Q24 9 31 11 L37.5 7.2 Q39 6.5 39 8 L38 20 C40 30 36 42 24 42 C12 42 8 30 10 20 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const EYE_L = disc(17.5, 20, 5), EYE_R = disc(30.5, 20, 5);
const BEAK = "M21.6 25.5 H26.4 L24 29.8 Z";
const BELLY = "M17.5 35.5 C17.5 32.5 20 31 24 32.5 C28 31 30.5 32.5 30.5 35.5 C30.5 39 27.5 41 24 41 C20.5 41 17.5 39 17.5 35.5 Z";
export default {
  name: "owl", label: "Owl", group: "Animals", story: "Owl puffs up twice: hoo hoo", color: C.base, accent: C.beak,
  body: "creature", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="dt" d="M18 41 H21.5 V43.5 H18 Z M26.5 41 H30 V43.5 H26.5 Z" fill="${C.beak}"/>
  <g data-part="owl">${solid(BODY, C, 1.4)}
    <path class="dt" d="M10.5 22 C8.5 28 10 35 14 38 C13 32 13 27 10.5 22 Z M37.5 22 C39.5 28 38 35 34 38 C35 32 35 27 37.5 22 Z" fill="${C.shade}"/>
    <path d="${BELLY}" fill="${C.light}"/>
    <path class="dt" d="M21 35 Q22 36.2 23 35 M25 35 Q26 36.2 27 35 M23 38 Q24 39.2 25 38" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${EYE_L}" fill="${C.light}"/><path d="${EYE_R}" fill="${C.light}"/>
    <circle cx="17.8" cy="20.5" r="2.3" fill="${C.dark}"/><circle cx="30.2" cy="20.5" r="2.3" fill="${C.dark}"/>
    <circle class="dt" cx="18.6" cy="19.6" r=".7" fill="#fff"/><circle class="dt" cx="31" cy="19.6" r=".7" fill="#fff"/>
    ${solid(BEAK, { base: C.beak, shade: "#D99A1A" }, 0.8)}
    ${gloss(15, 12.5, 4)}</g>
</svg>`,
  glyph: `
  <g data-part="owl"><path d="${BODY}"/>
    <path class="ko" d="${EYE_L}"/><path class="ko" d="${EYE_R}"/>
    <circle cx="17.8" cy="20.5" r="2.3"/><circle cx="30.2" cy="20.5" r="2.3"/>
    <path class="ko" d="${BEAK}"/><path class="ko dt" d="${BELLY}"/></g>`,
  line: `
  <g data-part="owl"><path class="s" d="${BODY}"/>
    <path class="s lt" d="${EYE_L}"/><path class="s lt" d="${EYE_R}"/>
    <circle class="dot" cx="17.8" cy="20.5" r="1.4"/><circle class="dot" cx="30.2" cy="20.5" r="1.4"/>
    <path class="s ac" d="${BEAK}"/></g>`,
  parts: { owl: null },
  face: { part: "owl", x: 24, y: 20.5, s: 2.8 },
  motion: [
    { verb: "pop", sfx: "hoot", part: "owl", scale: 1.08, beats: 2, gap: 120, origin: "50% 100%", tone: "beat" },
  ],
  pen: { 0: [26.6, 7.4] },
};
