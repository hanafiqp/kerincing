import { solid } from "./kit.js";
const C = { base: "#DE824A", shade: "#A85A2B", light: "#FBE3CF", gold: "#FFC93C", goldShade: "#D99A12" };
// Buckled belt, front view. The strap comes in from the right, through the frame; its tip lies over the left side.
const STRAP = "M6 16 H42 A2 2 0 0 1 44 18 V30 A2 2 0 0 1 42 32 H6 A2 2 0 0 1 4 30 V18 A2 2 0 0 1 6 16 Z";
// Left open on the right, so no edge shows where the tail slides under the buckle.
const TAIL = "M41.5 16 H17 C13 16 9.5 19.6 9.5 24 C9.5 28.4 13 32 17 32 H41.5";
const FRAME = "M20 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H20 A5 5 0 0 1 15 34 V14 A5 5 0 0 1 20 9 Z M20.5 16 V32 H33.5 V16 Z";
const PRONG = "M34.5 21.4 H18.6 A2.6 2.6 0 0 0 18.6 26.6 H34.5 Z";
export default {
  name: "belt", label: "Belt", group: "Clothing", story: "Prong lifts, strap pulls tight, clicks", color: C.base, accent: C.gold,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(STRAP, { base: C.shade, shade: "#8A4720" }, 1.6)}
  <path d="M30 16 H42 A2 2 0 0 1 44 18 V30 A2 2 0 0 1 42 32 H30 Z" fill="${C.base}"/>
  <g data-part="tail"><path d="${TAIL}" fill="${C.base}"/><circle cx="24" cy="24" r="1.6" fill="${C.shade}"/></g>
  <path class="sh" d="${FRAME}" fill="${C.goldShade}" fill-rule="evenodd" transform="translate(0 1.4)"/><path d="${FRAME}" fill="${C.gold}" fill-rule="evenodd"/>
  <g data-part="prong"><path d="${PRONG}" fill="${C.goldShade}"/></g>
</svg>`,
  glyph: `
  <path d="${STRAP}"/>
  <g data-part="tail"><path class="ko" d="M17 14.5 C12 15 8 19 8 24 C8 29 12 33 17 33.5 Z"/><path d="${TAIL}"/></g>
  <path class="gap" d="${FRAME}" fill-rule="evenodd"/><path d="${FRAME}" fill-rule="evenodd"/><path class="ko" d="M20.5 16 H33.5 V32 H20.5 Z"/>
  <g data-part="prong"><path class="gap" d="${PRONG}"/><path d="${PRONG}"/></g>`,
  line: `
  <path class="s" d="${STRAP}"/>
  <g data-part="tail"><path class="s" d="${TAIL}"/></g>
  <path class="s ac" d="${FRAME}" fill-rule="evenodd"/>
  <g data-part="prong"><path class="s ac" d="${PRONG}"/></g>`,
  parts: { tail: null, prong: null },
  motion: [
    { verb: "open", part: "prong", hinge: [35, 24], mode: "fold", axis: "x", fold: 0.35, hold: 560, sfx: "click", sfxAt: 920 },
    { verb: "slide", part: "tail", by: [-5, 0], hold: 220, sfx: "rustle", delay: 180 },
  ],
  pen: { 0: [41.6, 7.4], 2: "M17.75 16.34 L17.75 31.96 L18.12 31.96 Q18.49 31.96 18.76 32.21 L22.33 35.5 L31.67 35.5 L35.24 32.21 Q35.51 31.96 35.88 31.96 L36.25 31.96 L36.25 31.66 L36.25 16.04 L35.88 16.04 Q35.51 16.04 35.24 15.79 L31.67 12.5 L22.33 12.5 L18.76 15.79 Q18.49 16.04 18.12 16.04 L17.75 16.04 L17.75 16.34 Z", 3: "M33.2 24 L17.3 24" },
};
