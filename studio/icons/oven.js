import { solid, gloss } from "./kit.js";
const C = { base: "#5A6B8C", shade: "#3D4B67", light: "#DCE4F2", glass: "#262D3D", heat: "#FF8A3D" };
const BODY = "M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z";
// Knob with a pointer, so its turn shows in the silhouette.
const KNOB = "M14 6.9 L16.3 9.2 A3.2 3.2 0 1 1 11.7 9.2 Z";
export default {
  name: "oven", label: "Oven", group: "Food & drink", story: "Knob clicks round, oven glows hot", color: "#7F97D8",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="dt" x="9" y="42" width="5" height="2.5" rx="1" fill="${C.shade}"/><rect class="dt" x="34" y="42" width="5" height="2.5" rx="1" fill="${C.shade}"/>
  ${solid(BODY, C, 1.8)}
  <circle class="dt" cx="22" cy="11.5" r="2.4" fill="${C.light}"/><circle class="dt" cx="28.5" cy="11.5" r="2.4" fill="${C.light}"/>
  <rect class="dt" x="32.5" y="9.5" width="6" height="4" rx="1" fill="${C.glass}"/>
  <rect class="dt" x="6" y="15.6" width="36" height="1.2" fill="${C.shade}"/>
  <path data-part="knob" d="${KNOB}" fill="${C.light}"/>
  <rect x="12" y="18" width="24" height="3" rx="1.5" fill="${C.light}"/>
  <rect x="11" y="25" width="26" height="12" rx="2.5" fill="${C.glass}"/>
  <rect data-part="heat" x="11" y="25" width="26" height="12" rx="2.5" fill="${C.heat}" opacity="0"/>
  <rect class="dt" x="13.5" y="32" width="21" height="1.6" rx=".8" fill="${C.light}" opacity=".5"/>
  ${gloss(14, 27.5, 7)}
</svg>`,
  glyph: `
  <rect class="dt" x="9" y="42" width="5" height="2.5" rx="1"/><rect class="dt" x="34" y="42" width="5" height="2.5" rx="1"/>
  <path d="${BODY}"/>
  <rect class="ko dt" x="6" y="15.2" width="36" height="1.6"/>
  <circle class="ko dt" cx="22" cy="11.5" r="2.4"/><circle class="ko dt" cx="28.5" cy="11.5" r="2.4"/>
  <rect class="ko dt" x="32.5" y="9.5" width="6" height="4" rx="1"/>
  <path data-part="knob" class="ko" d="${KNOB}"/>
  <rect class="ko" x="12" y="18" width="24" height="3" rx="1.5"/>
  <rect class="ko" x="11" y="25" width="26" height="12" rx="2.5"/>
  <rect data-part="heat" x="13.5" y="27.5" width="21" height="7" rx="1.5" opacity="0"/>
  <rect class="dt" x="13.5" y="31.5" width="21" height="1.6" rx=".8"/>`,
  line: `
  <path class="s" d="${BODY}"/>
  <circle class="dot dt" cx="22" cy="11.5" r="1"/><circle class="dot dt" cx="28.5" cy="11.5" r="1"/>
  <path class="dt" d="M33 11.5 H38"/>
  <path data-part="knob" class="s" d="${KNOB}"/>
  <path d="M13 19.5 H35"/>
  <rect class="s lt" x="11" y="25" width="26" height="12" rx="3"/>
  <rect data-part="heat" class="lit" x="14" y="28" width="20" height="6" rx="1" opacity="0"/>`,
  parts: { knob: null, heat: null },
  motion: [
    { verb: "spin", part: "knob", pivot: [14, 11.5], style: "tick", step: 50, steps: 2 },
    { verb: "light", glow: "heat", hold: 800, tone: "hum", delay: 560 },
  ],
  pen: { 0: [36.2, 7.4] },
};
