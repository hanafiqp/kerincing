import { solid, gloss } from "./kit.js";
const C = { base: "#2EC4B6", shade: "#1A9A8E", light: "#DDF7F4", glass: "#F2FBFF", rubber: "#7A86A8", needle: "#A9B4C8" };
// Lying flat, needle to the right and short. The plunger pushes in and a drop forms under the tip.
const LIQUID = `x="17.5" y="18" width="16" height="12" rx="2"`;
const FLANGE = `x="12.5" y="12" width="4" height="24" rx="2"`;
// The barrel and its nose (hub) are one shape, so the fun outline stays light; the line layer also merges the finger grip.
const BODY = "M18 15.5 H33 A3 3 0 0 1 36 18.5 V20.5 H38.5 A1 1 0 0 1 39.5 21.5 V26.5 A1 1 0 0 1 38.5 27.5 H36 V29.5 A3 3 0 0 1 33 32.5 H18 A3 3 0 0 1 15 29.5 V18.5 A3 3 0 0 1 18 15.5 Z";
const PAD = `x="4" y="15" width="4" height="18" rx="2"`;
const ROD = `x="8" y="22" width="11" height="4"`;
const STOPPER = `x="16.5" y="18" width="4" height="12" rx="1.2"`;
const BODY_LINE = "M14.5 12 A2 2 0 0 1 16.5 14 V15.5 H33 A3 3 0 0 1 36 18.5 V20.5 H38.5 A1 1 0 0 1 39.5 21.5 V26.5 A1 1 0 0 1 38.5 27.5 H36 V29.5 A3 3 0 0 1 33 32.5 H16.5 V34 A2 2 0 0 1 12.5 34 V14 A2 2 0 0 1 14.5 12 Z";
const DROP = "M41.5 25.5 C43.3 27.5 44.5 28.8 44.5 30.5 A3 3 0 0 1 38.5 30.5 C38.5 28.8 39.7 27.5 41.5 25.5 Z";
export default {
  name: "syringe", label: "Syringe", group: "Health", story: "Plunger pushes, a drop forms", color: C.base, accent: C.rubber,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="39" y="23.1" width="4" height="1.8" rx=".9" fill="${C.needle}"/>
  <path d="${BODY}" fill="${C.glass}"/>
  <rect x="36" y="20.5" width="3.5" height="7" rx="1" fill="${C.shade}"/>
  <rect ${LIQUID} fill="${C.base}"/>
  <path class="dt" d="M23 15.5 V18.5 M27 15.5 V18.5 M31 15.5 V18.5" stroke="${C.shade}" stroke-width="1.2"/>
  <g data-part="plunger"><rect ${ROD} fill="${C.light}"/><rect ${STOPPER} fill="${C.rubber}"/>
    <rect class="sh" ${PAD} fill="${C.shade}" transform="translate(0 1)"/><rect ${PAD} fill="${C.base}"/></g>
  <rect ${FLANGE} fill="${C.shade}"/>
  ${gloss(22, 18, 10)}
  <path data-part="drop" d="${DROP}" fill="${C.base}" opacity="0"/>
</svg>`,
  glyph: `
  <rect x="38" y="23" width="5" height="2" rx="1"/>
  <path d="${BODY}"/><rect class="ko" x="17.5" y="18" width="16.5" height="12" rx="1.5"/>
  <rect x="21.5" y="20.5" width="11" height="7" rx="1"/>
  <g data-part="plunger"><rect ${ROD}/><rect class="gap" ${STOPPER}/><rect ${STOPPER}/><rect ${PAD}/></g>
  <rect class="gap" ${FLANGE}/><rect ${FLANGE}/>
  <path data-part="drop" d="${DROP}" opacity="0"/>`,
  line: `
  <path d="M39.5 24 H42.5"/>
  <path class="s" d="${BODY_LINE}"/>
  <g data-part="plunger"><path d="M8 24 H12.5"/><rect class="s ac" ${STOPPER}/><rect class="s" ${PAD}/></g>
  <path data-part="drop" class="s" d="${DROP}" opacity="0"/>`,
  parts: { plunger: null, drop: null },
  motion: [
    { verb: "slide", part: "plunger", by: [4, 0], hold: 420, material: "none" },
    { verb: "light", sfx: "pop", glow: "drop", hold: 300, tone: "none", delay: 240 },
  ],
  pen: { 1: [12.8, 6.8], 3: "M18.5 19.3 L18.5 28.7", 4: "M6 16.3 L6 31.7" },
};
