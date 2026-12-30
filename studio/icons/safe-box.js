import { solid, gloss } from "./kit.js";
const C = { base: "#E0453F", shade: "#B02E2A", light: "#FFD9D5", dial: "#F4F1EA", handle: "#FFC94D", handleShade: "#D99A1A" };
// Old money safe on little feet: the dial clicks round, then the handle wheel turns.
const BODY = "M10 5 H38 A4 4 0 0 1 42 9 V34 A4 4 0 0 1 38 38 H10 A4 4 0 0 1 6 34 V9 A4 4 0 0 1 10 5 Z";
const DOOR = `x="10.5" y="9.5" width="27" height="24" rx="2.5"`;
const FEET = "M10 36 H16 V40.5 A2.5 2.5 0 0 1 13.5 43 H12.5 A2.5 2.5 0 0 1 10 40.5 Z M32 36 H38 V40.5 A2.5 2.5 0 0 1 35.5 43 H34.5 A2.5 2.5 0 0 1 32 40.5 Z";
const DX = 18.5, DY = 21.5, HX = 31, HY = 21.5;
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Handle: a four-spoke wheel, so a quarter turn ends where it started.
const SPOKES = `M${HX - 1.2} ${HY - 5.5} H${HX + 1.2} V${HY + 5.5} H${HX - 1.2} Z M${HX - 5.5} ${HY - 1.2} H${HX + 5.5} V${HY + 1.2} H${HX - 5.5} Z`;
export default {
  name: "safe-box", label: "Safe", group: "Payments", story: "Dial clicks round, handle wheel turns", color: C.base,
  body: "metal", size: 1.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${FEET}" fill="${C.shade}"/>
  ${solid(BODY, C, 1.5)}
  <rect ${DOOR} fill="${C.shade}" opacity=".35"/>
  <rect class="dt" x="8" y="14" width="2" height="4" rx="1" fill="${C.shade}"/><rect class="dt" x="8" y="25" width="2" height="4" rx="1" fill="${C.shade}"/>
  <g data-part="dial"><path d="${disc(DX, DY, 6)}" fill="${C.dial}"/><rect x="${DX - 1}" y="${DY - 5.2}" width="2" height="4.2" rx="1" fill="${C.shade}"/>
    <circle class="dt" cx="${DX}" cy="${DY}" r="1.6" fill="${C.light}" stroke="${C.shade}" stroke-width=".8"/></g>
  <g data-part="handle"><path d="${SPOKES}" fill="${C.handle}"/><path d="${disc(HX, HY, 2.4)}" fill="${C.handleShade}"/></g>
  ${gloss(11, 6.6, 8)}
</svg>`,
  glyph: `
  <path d="${FEET}"/><path d="${BODY}"/>
  <rect class="ko dt" x="8" y="14" width="2" height="4" rx="1"/><rect class="ko dt" x="8" y="25" width="2" height="4" rx="1"/>
  <g data-part="dial"><path class="ko" d="${disc(DX, DY, 6)}"/><rect x="${DX - 1.1}" y="${DY - 5}" width="2.2" height="4.6" rx="1.1"/></g>
  <g data-part="handle"><path class="ko" d="${SPOKES}"/><path d="${disc(HX, HY, 1.2)}"/></g>`,
  line: `
  <path class="s" d="${FEET}"/><path class="s" d="${BODY}"/>
  <rect class="dt" ${DOOR}/>
  <g data-part="dial"><path class="s lt" d="${disc(DX, DY, 5.6)}"/><path d="M${DX} ${DY - 3.2} V${DY - 0.6}"/></g>
  <g data-part="handle"><path d="M${HX} ${HY - 5} V${HY + 5} M${HX - 5} ${HY} H${HX + 5}"/><path class="s lt" d="${disc(HX, HY, 2)}"/></g>`,
  parts: { dial: null, handle: null },
  motion: [
    { verb: "spin", part: "dial", pivot: [DX, DY], style: "tick", step: 45, steps: 3 },
    { verb: "spin", part: "handle", pivot: [HX, HY], turns: 0.25, duration: 450, sound: "none", delay: 820 },
  ],
  pen: { 1: [35.6, 7.4] },
};
