import { solid, gloss } from "./kit.js";
const C = { base: "#3B7BEA", shade: "#2457B8", light: "#D3E2FF", glass: "#EAF1FF", glassShade: "#B4C7EC", mix: "#F06292", blade: "#5D6B82" };
const JAR = "M11.5 10.5 H36.5 L33 33 H15 Z";
// The drink shares the jar's walls, so its top edge reads as the fill line.
const MIX = "M12.98 20 H35.02 L33 33 H15 Z";
const BASE = "M14 33 H34 L37 40.5 A2 2 0 0 1 35 43 H13 A2 2 0 0 1 11 40.5 Z";
const LIDP = "M12 6 H36 A2 2 0 0 1 38 8 V10.5 H10 V8 A2 2 0 0 1 12 6 Z";
export default {
  name: "blender", label: "Blender", group: "Food & drink", story: "Button pressed, blades whirr round", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M35.5 14 H39 A2.5 2.5 0 0 1 41.5 16.5 V24 A2.5 2.5 0 0 1 39 26.5 H34" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linejoin="round"/>
  <path d="${JAR}" fill="${C.glass}"/>
  <path d="${MIX}" fill="${C.mix}"/>
  <rect class="hl" x="15" y="13" width="1.8" height="5" rx=".9" fill="#fff" opacity=".6"/>
  <g data-part="blades"><path d="M18 24.2 L30 29.8 M18 29.8 L30 24.2" fill="none" stroke="${C.blade}" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="27" r="2.3" fill="${C.blade}"/></g>
  ${solid("M12 6 H36 A2 2 0 0 1 38 8 V10.5 H10 V8 A2 2 0 0 1 12 6 Z", C, 1.2)}
  ${solid(BASE, C, 1.6)}
  ${gloss(15, 35, 8)}
  <circle data-part="button" cx="24" cy="38.8" r="2.4" fill="${C.light}"/>
</svg>`,
  glyph: `
  <path d="M35.5 12.5 H39 A4 4 0 0 1 43 16.5 V24 A4 4 0 0 1 39 28 H34 V25 H39 A1 1 0 0 0 40 24 V16.5 A1 1 0 0 0 39 15.5 H35.5 Z"/>
  <path d="${JAR}"/><path class="ko" d="M14.2 13 H33.8 L31.1 30.5 H16.9 Z"/>
  <path d="M15.28 20 H32.72 L31.1 30.5 H16.9 Z"/>
  <g data-part="blades">
    <rect class="ko" x="18" y="25.75" width="12" height="2.5" rx="1.25" transform="rotate(25 24 27)"/>
    <rect class="ko" x="18" y="25.75" width="12" height="2.5" rx="1.25" transform="rotate(-25 24 27)"/>
    <circle class="ko" cx="24" cy="27" r="2.3"/></g>
  <path class="gap" d="${LIDP}"/><path d="${LIDP}"/>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/>
  <circle data-part="button" class="ko" cx="24" cy="38.8" r="2.4"/>`,
  line: `
  <path d="M35.5 14 H39 A2.5 2.5 0 0 1 41.5 16.5 V24 A2.5 2.5 0 0 1 39 26.5 H34"/>
  <path class="s lt" d="${JAR}"/>
  <path class="s" d="${MIX}"/>
  <g data-part="blades"><path d="M19.5 25 L28.5 29 M19.5 29 L28.5 25"/></g>
  <path class="s" d="M12 5 H36 A2 2 0 0 1 38 7 V10.5 H10 V7 A2 2 0 0 1 12 5 Z"/>
  <path class="s" d="${BASE}"/>
  <circle data-part="button" class="s lt" cx="24" cy="38.8" r="2.2"/>`,
  parts: { blades: null, button: null },
  motion: [
    { verb: "press", part: "button", depth: 1 },
    { verb: "spin", part: "blades", pivot: [24, 27], turns: 3, duration: 1100, sound: "whirr", delay: 90 },
  ],
  pen: { 2: [10.4, 5.6], 4: "M36.7 7.75 L11.3 7.75", 5: [32, 5.6] },
};
