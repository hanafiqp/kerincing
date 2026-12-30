import { solid, gloss } from "./kit.js";
const C = { base: "#A66BFF", shade: "#7E45DB", light: "#E9DBFF", spot: "#FFC94D" };
// Butterfly seen from above: a slim body with two antennae, two big upper wings and two smaller lower wings.
const mirror = (d) => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => `${+(48 - x).toFixed(2)} ${y}`);
const UL = "M22.5 21 C18 11 9 6.5 5.8 9.5 C3 12 5.5 21 12 24 L22.5 25.5 Z";
const LL = "M22.5 24 L13 26 C7 28.5 6.5 37 10.5 39.5 C14.5 42 20 37.5 22.5 31 Z";
const UR = mirror(UL), LR = mirror(LL);
const BODY = "M24 8.5 A3 3 0 0 1 27 11.5 L26 14 V37 A2 2 0 0 1 22 37 V14 L21 11.5 A3 3 0 0 1 24 8.5 Z";
export default {
  name: "butterfly", label: "Butterfly", group: "Animals", story: "Wings fold up and flap open", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="wings">
    ${solid(LL, { base: C.shade, shade: C.shade }, 0)}${solid(LR, { base: C.shade, shade: C.shade }, 0)}
    ${solid(UL, C, 1.2)}${solid(UR, C, 1.2)}
    <circle class="dt" cx="11.5" cy="14.5" r="2.6" fill="${C.spot}"/><circle class="dt" cx="36.5" cy="14.5" r="2.6" fill="${C.spot}"/>
    <circle class="dt" cx="13" cy="34" r="1.8" fill="${C.light}"/><circle class="dt" cx="35" cy="34" r="1.8" fill="${C.light}"/>
    ${gloss(9, 11, 4)}</g>
  <path class="dt" d="M23 9.5 C22 6.5 20 5 17.5 5 M25 9.5 C26 6.5 28 5 30.5 5" fill="none" stroke="#5A3A8C" stroke-width="1.8" stroke-linecap="round"/>
  <path d="${BODY}" fill="#5A3A8C"/>
</svg>`,
  glyph: `
  <g data-part="wings"><path d="${LL}"/><path d="${LR}"/>
    <path class="gap" d="${UL}"/><path d="${UL}"/><path class="gap" d="${UR}"/><path d="${UR}"/>
    <circle class="ko dt" cx="11.5" cy="14.5" r="2.4"/><circle class="ko dt" cx="36.5" cy="14.5" r="2.4"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>`,
  line: `
  <g data-part="wings"><path class="s" d="${LL}"/><path class="s" d="${LR}"/>
    <path class="s" d="${UL}"/><path class="s" d="${UR}"/></g>
  <path d="M23 9 C22 6.5 20.5 5.5 18 5.5 M25 9 C26 6.5 27.5 5.5 30 5.5"/>
  <path class="s lt" d="${BODY}"/>`,
  parts: { wings: null },
  face: { x: 24, y: 11.5, s: 0.5 },
  motion: [{ verb: "open", sfx: "rustle", part: "wings", hinge: [24, 24], mode: "fold", axis: "x", fold: 0.28, hold: 60, material: "soft" }],
  pen: { 2: [5.6, 5.6], 3: [24.8, 5.6], 5: "M24 10 L24 37.69 M26.82 11.41 L24 10 L21.18 11.41" },
};
