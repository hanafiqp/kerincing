import { solid, gloss } from "./kit.js";
const C = { base: "#33C48C", shade: "#1F9A6A", light: "#D3F5E7", steel: "#E8EDF3", steelShade: "#B9C3D0" };
// Side view: base, column and motor head in one body; a steel bowl on the base, a flat beater hanging into it.
// The speed dial turns and the beater whirs in the bowl.
const BODY = "M14 6 H36 A5 5 0 0 1 41 11 V38 A2 2 0 0 1 43 40 V42 A2 2 0 0 1 41 44 H7 A2 2 0 0 1 5 42 V40 A2 2 0 0 1 7 38 H31 V17 H14 A5.5 5.5 0 0 1 14 6 Z";
const BOWL = "M6.5 25 H27.5 L26 34 A4 4 0 0 1 22 38 H12 A4 4 0 0 1 8 34 Z";
const BEATER = "M15.8 16 H18.2 V21 H22 L19.5 31 A2.5 2.5 0 0 1 14.5 31 L12 21 H15.8 Z";
export default {
  name: "stand-mixer", label: "Stand mixer", group: "Kitchen", story: "Dial turns, beater whirs in the bowl", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="beater"><path d="${BEATER}" fill="${C.steelShade}"/></g>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="31" y="17" width="10" height="1.6" fill="${C.shade}" opacity=".6"/>
  ${gloss(14, 8.6, 14)}
  <g data-part="dial"><circle cx="35.5" cy="11.5" r="3" fill="${C.light}"/><rect x="34.7" y="8.6" width="1.6" height="3" rx=".8" fill="${C.shade}"/></g>
  ${solid(BOWL, { base: C.steel, shade: C.steelShade }, 1.2)}
  <rect class="dt" x="7" y="25" width="20" height="1.6" rx=".8" fill="${C.steelShade}"/>
</svg>`,
  glyph: `
  <g data-part="beater"><path d="${BEATER}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <g data-part="dial"><circle class="ko" cx="35.5" cy="11.5" r="3"/><rect x="34.7" y="8.6" width="1.6" height="3.2" rx=".8"/></g>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>`,
  line: `
  <g data-part="beater"><path class="s" d="${BEATER}"/></g>
  <path class="s" d="${BODY}"/>
  <g data-part="dial"><circle class="s lt" cx="35.5" cy="11.5" r="3.2"/><path d="M35.5 11.5 V8.6"/></g>
  <path class="s lt" d="${BOWL}"/>`,
  parts: { beater: null, dial: null },
  motion: [
    { verb: "spin", part: "dial", pivot: [35.5, 11.5], turns: 1, duration: 1000, sound: "whirr" },
    { verb: "ring", part: "beater", pivot: [17, 17], style: "rattle", amp: 12, tone: "none", delay: 120 },
  ],
  pen: { 1: [39.2, 7.4] },
};
