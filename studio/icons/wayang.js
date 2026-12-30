import { solid } from "./kit.js";
const C = { base: "#E2A136", shade: "#B3761A", light: "#FCEACB", gate: "#D2483A", gateShade: "#A3322A" };
// Wayang kulit gunungan (kayon): the leaf-shaped puppet that opens and closes a shadow play.
// A pointed leaf on a horn handle (gapit); inside, a gate (gapura) with the tree of life above it.
const GUN = "M24 3.5 C27.4 9.5 34 15.5 37.2 22 C39.8 27.5 39.3 33.5 36.8 38 H11.2 C8.7 33.5 8.2 27.5 10.8 22 C14 15.5 20.6 9.5 24 3.5 Z";
const FIELD = "M24 10.2 C26.8 14.8 31.2 19 33.3 23.6 C35 27.5 34.6 31.4 33.3 34.5 H14.7 C13.4 31.4 13 27.5 14.7 23.6 C16.8 19 21.2 14.8 24 10.2 Z";
const GATE = "M18.5 34.5 V28.6 L24 24.4 L29.5 28.6 V34.5 Z";
const HANDLE = "M22.6 37.5 H25.4 L24.9 44.6 A0.9 0.9 0 0 1 23.1 44.6 Z";
export default {
  name: "wayang", label: "Wayang", group: "Indonesia", story: "Kayon puppet sways to the dalang's knocks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="puppet">
    <path d="${HANDLE}" fill="${C.shade}"/>
    ${solid(GUN, C, 1.4)}
    <path d="${FIELD}" fill="${C.light}"/>
    <path d="M24 24.4 V14.5 M24 20.5 L20.4 17.4 M24 20.5 L27.6 17.4 M24 17 L22 15 M24 17 L26 15" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${solid(GATE, { base: C.gate, shade: C.gateShade }, 1)}
    <rect class="dt" x="22.6" y="29.8" width="2.8" height="4.7" rx="1.2" fill="${C.light}"/>
    <g class="dt" fill="${C.shade}"><circle cx="13.6" cy="29" r=".8"/><circle cx="34.4" cy="29" r=".8"/><circle cx="16.6" cy="18" r=".8"/><circle cx="31.4" cy="18" r=".8"/><circle cx="24" cy="7.6" r=".8"/></g></g>
</svg>`,
  glyph: `
  <g data-part="puppet"><path d="${HANDLE}"/><path d="${GUN}"/><path class="ko" d="${FIELD}"/>
    <rect class="dt" x="23.2" y="14.5" width="1.6" height="10.5"/>
    <path d="${GATE}"/><rect class="ko dt" x="22.6" y="29.8" width="2.8" height="4.7" rx="1.2"/></g>`,
  line: `
  <g data-part="puppet"><path d="M24 38.5 V44.6"/><path class="s" d="${GUN}"/><path class="s lt" d="${FIELD}"/>
    <path d="M24 24.4 V16.5"/><path class="s" d="${GATE}"/></g>`,
  parts: { puppet: null },
  motion: [{ verb: "ring", part: "puppet", pivot: [24, 44], amp: 9, cycles: 2, tone: "tick" }],
  pen: { 1: [9.8, 7.2] },
};
