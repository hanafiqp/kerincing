import { solid, gloss } from "./kit.js";
const C = { base: "#E2674A", shade: "#B8452D", light: "#FFE3D2", inside: "#5A2E26", flame: "#FF9F1C", core: "#FFE27A", log: "#8A5A2B" };
// Brick fireplace with a mantel shelf and an arched firebox. The fire flares up twice from its base
// while its hot yellow core flickers, with a crackle.
const MANTEL = "M5.5 8 H42.5 A1.5 1.5 0 0 1 44 9.5 V11.5 A1.5 1.5 0 0 1 42.5 13 H5.5 A1.5 1.5 0 0 1 4 11.5 V9.5 A1.5 1.5 0 0 1 5.5 8 Z";
const BODY = "M7 13 H41 V41 H7 Z";
const ARCH = "M14 40 V29 A10 10 0 0 1 34 29 V40 Z";
const HEARTH = "M6 39.5 H42 A2 2 0 0 1 44 41.5 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 V41.5 A2 2 0 0 1 6 39.5 Z";
const LOG = "M18 35 H30 A2 2 0 0 1 30 39 H18 A2 2 0 0 1 18 35 Z";
const FLAME = "M24 37 C18.5 37 17 32 19.5 28 C20.5 30 21.5 30.5 22.5 29.5 C22 26.5 23 23.5 26 21.5 C26 25 31 27.5 30 32.5 C29.5 35.5 27 37 24 37 Z";
const CORE = "M24.5 36 C22 36 21.2 33.5 22.5 31.5 C23.2 32.5 24 32.5 24.5 31.5 C24.5 30 25.2 28.8 26.4 28 C26.6 30 28.4 31.5 27.6 33.8 C27.2 35.2 26 36 24.5 36 Z";
export default {
  name: "fireplace", label: "Fireplace", group: "Home & furniture", story: "Fire flares up in the hearth, crackling", color: C.base, accent: C.flame, glowColor: C.core,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 0)}
  <rect class="dt" x="9" y="16" width="7" height="2" rx="1" fill="${C.shade}"/><rect class="dt" x="32" y="16" width="7" height="2" rx="1" fill="${C.shade}"/>
  <rect class="dt" x="9" y="22" width="3" height="2" rx="1" fill="${C.shade}"/><rect class="dt" x="36" y="22" width="3" height="2" rx="1" fill="${C.shade}"/>
  <path d="${ARCH}" fill="${C.inside}"/>
  <g data-part="flame" ><path d="${FLAME}" fill="${C.flame}"/><path data-part="core" d="${CORE}" fill="${C.core}" opacity="0"/></g>
  <path d="${LOG}" fill="${C.log}"/>
  ${solid(MANTEL, C, 1.2)}${gloss(7, 9.2, 12)}
  ${solid(HEARTH, C, 0)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${ARCH}"/>
  <g data-part="flame"><path d="${FLAME}"/><path data-part="core" class="lit" d="${CORE}" opacity="0"/></g>
  <path class="gap" d="${LOG}"/><path d="${LOG}"/>
  <path class="gap" d="${MANTEL}"/><path d="${MANTEL}"/>
  <path class="gap" d="${HEARTH}"/><path d="${HEARTH}"/>`,
  line: `
  <path class="s" d="${BODY}"/><path class="dt" d="M10 18 H15 M33 18 H38"/>
  <path class="s lt" d="${ARCH}"/>
  <g data-part="flame"><path class="s ac" d="${FLAME}"/><path data-part="core" class="lit" d="${CORE}" opacity="0"/></g>
  <path class="s" d="${LOG}"/>
  <path class="s" d="${MANTEL}"/><path class="s" d="${HEARTH}"/>`,
  parts: { flame: null, core: "flame" },
  motion: [
    { verb: "pop", part: "flame", scale: 1.22, beats: 2, gap: 60, origin: "50% 100%", tone: "none" },
    { verb: "light", glow: "core", flicker: true, hold: 600, tone: "none", sfx: "fire" },
  ],
  pen: { 0: [39.2, 7.4], 5: "M30.69 37 L17.31 37", 6: "M5.3 10.5 L42.7 10.5", 7: "M42.7 41.75 L5.3 41.75" },
};
