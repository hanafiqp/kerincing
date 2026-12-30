import { solid, gloss } from "./kit.js";
const C = { base: "#E9A23B", shade: "#BC7A1C", light: "#FFF0D2", glass: "#BFE6FF", glassShade: "#7FBDE6", ring: "#D18A26" };
// Front view of a door viewer: a round brass flange, the glass lens in the middle, and a cover
// that hangs from a pin above the lens. The cover swings aside and the lens glints.
const FLANGE = "M24 8 A16.5 16.5 0 1 1 23.99 8 Z";
const COVER = "M21.5 12.5 A2.5 2.5 0 0 1 26.5 12.5 V18.6 A7.2 7.2 0 1 1 21.5 18.6 Z";
export default {
  name: "peephole", label: "Peephole", group: "Hotel room", story: "Cover swings aside, lens glints", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FLANGE, C, 1.6)}
  <circle class="dt" cx="24" cy="24.5" r="10.5" fill="${C.ring}"/>
  <circle cx="24" cy="24.5" r="7" fill="${C.glass}"/>
  <circle class="dt" cx="24" cy="24.5" r="4" fill="${C.glassShade}"/>
  <g data-part="glint" opacity="0"><circle cx="24" cy="24.5" r="7" fill="#fff" opacity=".7"/><rect x="20" y="21.5" width="4" height="2" rx="1" fill="#fff" transform="rotate(-35 22 22.5)"/></g>
  <g data-part="cover">${solid(COVER, { base: C.shade, shade: "#946012" }, 1)}
    <circle cx="24" cy="12.5" r="1.4" fill="${C.light}"/>
    ${gloss(20.5, 21, 5)}</g>
  ${gloss(16, 11, 8)}
</svg>`,
  glyph: `
  <path d="${FLANGE}"/><circle class="ko" cx="24" cy="24.5" r="7"/>
  <g data-part="glint" opacity="0"><circle cx="24" cy="24.5" r="3.5"/></g>
  <g data-part="cover"><path class="gap" d="${COVER}"/><path d="${COVER}"/><circle class="ko" cx="24" cy="12.5" r="1.2"/></g>`,
  line: `
  <path class="s" d="${FLANGE}"/><circle class="s lt" cx="24" cy="24.5" r="7"/>
  <g data-part="glint" opacity="0"><circle class="lit" cx="24" cy="24.5" r="5.5"/></g>
  <g data-part="cover"><path class="s" d="${COVER}"/><circle class="dot" cx="24" cy="12.5" r="1"/></g>`,
  parts: { glint: null, cover: null },
  motion: [
    { verb: "open", part: "cover", hinge: [24, 12.5], angle: 80, hold: 600, material: "hard" },
    { verb: "light", glow: "glint", delay: 220, hold: 300, tone: "ping" },
  ],
  pen: { 0: [12.2, 7.2] },
};
