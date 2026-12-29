import { solid } from "./kit.js";
const C = { base: "#E2A136", shade: "#B3761A", light: "#FCEACB", gate: "#D2483A", gateShade: "#A3322A" };
// Wayang kulit gunungan (kayon): the leaf-shaped puppet that opens and closes a shadow play.
// A pointed leaf on a horn handle (gapit); inside, a gate (gapura) with the tree of life above it.
const GUN = "M24 4 C27 9.5 33 15 35.8 21 C38.3 26.5 37.8 32 35.5 36.5 H12.5 C10.2 32 9.7 26.5 12.2 21 C15 15 21 9.5 24 4 Z";
const FIELD = "M24 10.5 C26.5 14.5 30.5 18.5 32.4 22.8 C34 26.5 33.7 30 32.4 33 H15.6 C14.3 30 14 26.5 15.6 22.8 C17.5 18.5 21.5 14.5 24 10.5 Z";
const GATE = "M19 33 V27.6 L24 23.6 L29 27.6 V33 Z";
const HANDLE = "M22.6 36 H25.4 L24.9 44.4 A0.9 0.9 0 0 1 23.1 44.4 Z";
export default {
  name: "wayang", label: "Wayang", group: "Indonesia", story: "Kayon puppet sways to the dalang's knocks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="puppet">
    <path d="${HANDLE}" fill="${C.shade}"/>
    ${solid(GUN, C, 1.4)}
    <path d="${FIELD}" fill="${C.light}"/>
    <path d="M24 23.6 V14.5 M24 20 L20.6 17 M24 20 L27.4 17 M24 17 L22 15 M24 17 L26 15" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${solid(GATE, { base: C.gate, shade: C.gateShade }, 1)}
    <rect class="dt" x="22.6" y="28.6" width="2.8" height="4.4" rx="1.2" fill="${C.light}"/>
    <g class="dt" fill="${C.shade}"><circle cx="13.6" cy="29" r=".8"/><circle cx="34.4" cy="29" r=".8"/><circle cx="16.6" cy="18" r=".8"/><circle cx="31.4" cy="18" r=".8"/><circle cx="24" cy="7.6" r=".8"/></g></g>
</svg>`,
  glyph: `
  <g data-part="puppet"><path d="${HANDLE}"/><path d="${GUN}"/><path class="ko" d="${FIELD}"/>
    <rect class="dt" x="23.2" y="14.5" width="1.6" height="9.5"/>
    <path d="${GATE}"/><rect class="ko dt" x="22.6" y="28.6" width="2.8" height="4.4" rx="1.2"/></g>`,
  line: `
  <g data-part="puppet"><path d="M24 37 V44.4"/><path class="s" d="${GUN}"/><path class="s lt" d="${FIELD}"/>
    <path d="M24 23.6 V15.5"/><path class="s" d="${GATE}"/></g>`,
  parts: { puppet: null },
  motion: [{ verb: "ring", part: "puppet", pivot: [24, 44], amp: 9, cycles: 2, tone: "tick" }],
};
