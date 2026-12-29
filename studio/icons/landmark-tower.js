import { solid, gloss } from "./kit.js";
const C = { base: "#2EB8C9", shade: "#1D8E9C", light: "#DDF6F9", flame: "#FFB020", flameShade: "#E08A00", glow: "#FFE27A" };
// A national monument tower (after Jakarta's Monas): a wide base, a bowl-shaped platform,
// a tall tapered obelisk, a small cap and a golden flame on top.
const BASE = "M8 38 A2 2 0 0 1 10 36 H38 A2 2 0 0 1 40 38 V41.5 A1.5 1.5 0 0 1 38.5 43 H9.5 A1.5 1.5 0 0 1 8 41.5 Z";
const BOWL = "M9 29 H39 A1 1 0 0 1 39.8 30.6 L34.5 36 H13.5 L8.2 30.6 A1 1 0 0 1 9 29 Z";
const SHAFT = "M20 29 L21.6 14 H26.4 L28 29 Z";
const CAP = "M18.5 12 H29.5 A1.5 1.5 0 0 1 29.5 15 H18.5 A1.5 1.5 0 0 1 18.5 12 Z";
const FLAME = "M24 3.5 C27 6 28.5 8.5 27 11 A3.4 3.4 0 0 1 21 11 C19.8 8.5 21.5 6.5 24 3.5 Z";
const GLOW = "M24 5.5 C26 7.5 26.8 9 26 10.6 A2.2 2.2 0 0 1 22 10.6 C21.4 9 22.4 7.4 24 5.5 Z";
export default {
  name: "landmark-tower", label: "Landmark tower", group: "Maps & places", story: "Golden flame on top flickers and glows", color: C.base, accent: C.flame,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.flame}" stroke-width="2.2" stroke-linecap="round">
    <path d="M17.5 6 L14 4.5"/><path d="M30.5 6 L34 4.5"/></g>
  ${solid(SHAFT, C, 0)}
  <path class="dt" d="M22.6 18 H25.4 M22.2 23 H25.8" stroke="${C.shade}" stroke-width="1.4"/>
  <path d="${FLAME}" fill="${C.flame}"/>
  <path data-part="glow" d="${GLOW}" fill="${C.glow}" opacity="0"/>
  ${solid(CAP, C, 1)}
  ${solid(BOWL, C, 1.2)}
  ${solid(BASE, { base: C.light, shade: C.shade }, 1.2)}
  ${gloss(12, 30.5, 10)}
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0"><rect x="13.6" y="4.2" width="4.5" height="2.2" rx="1.1" transform="rotate(22 15.8 5.3)"/><rect x="29.9" y="4.2" width="4.5" height="2.2" rx="1.1" transform="rotate(-22 32.2 5.3)"/></g>
  <path d="${SHAFT}"/><path d="${FLAME}"/><path data-part="glow" class="lit" d="${GLOW}" opacity="0"/>
  <path class="gap" d="${CAP}"/><path d="${CAP}"/>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>
  <path class="gap" d="${BASE}"/><path class="t2" d="${BASE}"/>`,
  line: `
  <g data-part="rays" opacity="0"><path d="M17.5 6 L14 4.5 M30.5 6 L34 4.5"/></g>
  <path class="s" d="${SHAFT}"/>
  <path class="s ac" d="${FLAME}"/><path data-part="glow" class="lit" d="${GLOW}" opacity="0"/>
  <path class="s" d="${CAP}"/>
  <path class="s" d="${BOWL}"/>
  <path class="s lt" d="${BASE}"/>`,
  parts: { rays: null, glow: null },
  motion: [{ verb: "light", glow: "glow", rays: "rays", flicker: true, hold: 600, tone: "none", sfx: "sparkle" }],
};
