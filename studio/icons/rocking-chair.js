import { solid, gloss } from "./kit.js";
const C = { base: "#D9843F", shade: "#A85F24", light: "#FFE6CC", cushion: "#5BBF8A", cushionShade: "#3E9A6A" };
// Rocking chair seen from the side, facing right: a tall back leaning back, two thick legs standing
// on one long curved rocker, and a green seat cushion. It rocks on the rocker's lowest point, creak, creak.
const ROCKER = "M7 31.5 C14 37 34 37 41 31.5 A2.92 2.92 0 0 1 44 36.5 C35 44.5 13 44.5 4 36.5 A2.92 2.92 0 0 1 7 31.5 Z";
const BACK = "M4.8 8.8 A3.9 3.9 0 0 1 12.3 6.4 L18.4 25 H10.3 Z";
const BODY = "M13 22.5 H35 A3 3 0 0 1 36.5 28 V38 H30 V29 H18.5 V38 H12 V28 A3 3 0 0 1 13 22.5 Z";
const CUSHION = "M16.5 15.8 H34 A3.35 3.35 0 0 1 34 22.5 H16.5 Z";
export default {
  name: "rocking-chair", label: "Rocking chair", group: "Home & furniture", story: "Rocks back and forth, creaking", color: C.base, accent: C.cushion,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chair">
    ${solid(BACK, C, 0)}
    ${solid(BODY, C, 1)}
    <path d="${CUSHION}" fill="${C.cushion}"/>
    ${solid(ROCKER, C, 1)}${gloss(19, 24.2, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="chair"><path d="${BACK}"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="gap" d="${CUSHION}"/><path class="t2" d="${CUSHION}"/>
    <path class="gap" d="${ROCKER}"/><path d="${ROCKER}"/></g>`,
  line: `
  <g data-part="chair"><path class="s" d="${BACK}"/>
    <path class="s" d="${BODY}"/><path class="s ac" d="${CUSHION}"/><path class="s" d="${ROCKER}"/></g>`,
  parts: { chair: null },
  motion: [{ verb: "ring", part: "chair", pivot: [24, 42.5], style: "swing", amp: 9, cycles: 3, tone: "tick" }],
};
