import { solid, gloss } from "./kit.js";
const C = { base: "#FF6FA3", shade: "#D9487D", light: "#FFE0EC", basket: "#B9783F", rope: "#6B4F3A", flame: "#FFB020", glow: "#FFE27A" };
// A round envelope with a light middle gore, ropes down to a wicker basket, a burner flame in the mouth.
const ENV = "M24 4 C33.5 4 40 10.5 40 18.5 C40 25 34.5 29.5 30 33 H18 C13.5 29.5 8 25 8 18.5 C8 10.5 14.5 4 24 4 Z";
const GORE = "M24 4 C28.5 4 30.5 11 30.5 18.5 C30.5 25 29 29.5 27.5 33 H20.5 C19 29.5 17.5 25 17.5 18.5 C17.5 11 19.5 4 24 4 Z";
const BASKET = "M19.5 37 H28.5 A1 1 0 0 1 29.5 38.2 L28.6 42.4 A2 2 0 0 1 26.6 44 H21.4 A2 2 0 0 1 19.4 42.4 L18.5 38.2 A1 1 0 0 1 19.5 37 Z";
const FLAME = "M24 28 C26 30.5 26.8 32 26.8 33.4 A2.8 2.8 0 0 1 21.2 33.4 C21.2 32 22 30.5 24 28 Z";
export default {
  name: "hot-air-balloon", label: "Hot air balloon", group: "Vehicles", story: "Burner roars, balloon rises and settles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="balloon">
    <path d="M19 33 L20.5 37 M29 33 L27.5 37" stroke="${C.rope}" stroke-width="1.6" stroke-linecap="round"/>
    ${solid(ENV, C, 1.4)}
    <path d="${GORE}" fill="${C.light}"/>
    <path class="dt" d="M8.5 20 H39.5" stroke="${C.shade}" stroke-width="1.6"/>
    ${gloss(12, 11, 3)}
    <path data-part="flame" d="${FLAME}" fill="${C.flame}" opacity="0"/>
    ${solid(BASKET, { base: C.basket, shade: "#8E5A2B" }, 1)}
    <rect class="dt" x="19" y="39.5" width="10" height="1.6" fill="#8E5A2B"/></g>
</svg>`,
  glyph: `
  <g data-part="balloon">
    <path d="M18.2 33 H19.8 L21.3 37 H19.7 Z M28.2 33 H29.8 L28.3 37 H26.7 Z"/>
    <path d="${ENV}"/><path class="ko" d="M24 7.5 C27 7.5 28.3 12.5 28.3 18.5 C28.3 24 27.3 27.5 26.2 30 H21.8 C20.7 27.5 19.7 24 19.7 18.5 C19.7 12.5 21 7.5 24 7.5 Z"/>
    <path data-part="flame" class="lit" d="${FLAME}" opacity="0"/>
    <path d="${BASKET}"/><rect class="ko dt" x="19.5" y="39.5" width="9" height="1.4"/></g>`,
  line: `
  <g data-part="balloon">
    <path d="M19 33.5 L20.5 37 M29 33.5 L27.5 37"/>
    <path class="s" d="${ENV}"/><path class="s lt" d="${GORE}"/>
    <path data-part="flame" class="lit" d="${FLAME}" opacity="0"/>
    <path class="s" d="${BASKET}"/></g>`,
  parts: { balloon: null, flame: "balloon" },
  motion: [
    { verb: "light", sfx: "jet", glow: "flame", flicker: true, hold: 450, tone: "none" },
    { verb: "slide", part: "balloon", by: [0, -3], hold: 500, material: "none", delay: 200 },
  ],
  pen: { 1: [13.4, 6.8] },
};
