import { solid, gloss } from "./kit.js";
const C = { base: "#2EC4B6", shade: "#1A9A8E", light: "#DDF7F4", glass: "#F2FBFF", rubber: "#7A86A8", needle: "#A9B4C8" };
// Lying flat, needle to the right and short. The plunger pushes in and a drop forms under the tip.
const BARREL = `x="15" y="18" width="20" height="12" rx="2.5"`;
const LIQUID = `x="17" y="20" width="16.5" height="8" rx="1.5"`;
const FLANGE = `x="12.5" y="14" width="3.5" height="20" rx="1.75"`;
const HUB = `x="35" y="21" width="3.5" height="6" rx="1"`;
const PAD = `x="4" y="17" width="3.5" height="14" rx="1.75"`;
const ROD = `x="7" y="22.5" width="12" height="3"`;
const STOPPER = `x="16.5" y="19.5" width="3.5" height="9" rx="1"`;
const DROP = "M41.5 26 C42.8 27.5 43.8 28.5 43.8 29.7 A2.3 2.3 0 0 1 39.2 29.7 C39.2 28.5 40.2 27.5 41.5 26 Z";
export default {
  name: "syringe", label: "Syringe", group: "Health", story: "Plunger pushes, a drop forms", color: C.base, accent: C.rubber,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="38" y="23.1" width="4.5" height="1.8" rx=".9" fill="${C.needle}"/>
  <rect ${HUB} fill="${C.shade}"/>
  <rect ${BARREL} fill="${C.glass}"/>
  <rect ${LIQUID} fill="${C.base}"/>
  <path class="dt" d="M22 18 V21 M26 18 V21 M30 18 V21" stroke="${C.shade}" stroke-width="1.2"/>
  <g data-part="plunger"><rect ${ROD} fill="${C.light}"/><rect ${STOPPER} fill="${C.rubber}"/>
    ${solid("M5.75 17 A1.75 1.75 0 0 1 7.5 18.75 V29.25 A1.75 1.75 0 0 1 4 29.25 V18.75 A1.75 1.75 0 0 1 5.75 17 Z", C, 1)}</g>
  <rect ${FLANGE} fill="${C.shade}"/>
  ${gloss(18, 19.5, 12)}
  <path data-part="drop" d="${DROP}" fill="${C.base}" opacity="0"/>
</svg>`,
  glyph: `
  <rect x="37" y="23" width="5.5" height="2" rx="1"/>
  <rect ${HUB}/>
  <rect ${BARREL}/><rect class="ko" x="17" y="20" width="16" height="8" rx="1.5"/>
  <rect x="21" y="21.5" width="11" height="5" rx="1"/>
  <g data-part="plunger"><rect ${ROD}/><rect class="gap" ${STOPPER}/><rect ${STOPPER}/><rect ${PAD}/></g>
  <rect class="gap" ${FLANGE}/><rect ${FLANGE}/>
  <path data-part="drop" d="${DROP}" opacity="0"/>`,
  line: `
  <path d="M38.5 24 H42.5"/>
  <rect class="s" ${HUB}/>
  <rect class="s lt" ${BARREL}/>
  <rect class="s" ${LIQUID}/>
  <g data-part="plunger"><rect class="s lt" ${ROD}/><rect class="s ac" ${STOPPER}/><rect class="s" ${PAD}/></g>
  <rect class="s" ${FLANGE}/>
  <path data-part="drop" class="s" d="${DROP}" opacity="0"/>`,
  parts: { plunger: null, drop: null },
  motion: [
    { verb: "slide", part: "plunger", by: [5, 0], hold: 420, material: "none" },
    { verb: "light", sfx: "pop", glow: "drop", hold: 300, tone: "none", delay: 240 },
  ],
};
