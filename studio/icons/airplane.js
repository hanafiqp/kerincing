import { solid, gloss } from "./kit.js";
const C = { base: "#5B8CFF", shade: "#3A63D6", light: "#DCE6FF", wing: "#3A63D6" };
// Side view airliner, facing right: fuselage and tail fin are one shape.
const BODY = "M6.5 9 H9.5 A1.5 1.5 0 0 1 10.8 9.8 L16.5 20 H37 C41.5 20 44 22.5 44 24.5 C44 26.5 41.5 28.5 37 28.5 H12 C8.5 28.5 6 27 5.4 24.5 L5 10.5 A1.5 1.5 0 0 1 6.5 9 Z";
const WING = "M21 25 H30 L23.2 35 A1.6 1.6 0 0 1 21.9 35.7 H19.3 A1 1 0 0 1 18.4 34.3 Z";
const COCKPIT = "M36.5 22 H39.2 C40.6 22 41.8 22.9 42.2 24 H36.5 A1 1 0 0 1 36.5 22 Z";
export default {
  name: "airplane", label: "Airplane", group: "Transport", story: "Noses up, lifts off, touches down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="plane">
    <rect class="dt" x="13" y="28" width="1.8" height="4" fill="${C.shade}"/><circle class="dt" cx="13.9" cy="32.4" r="1.6" fill="#3A3F4B"/>
    <rect class="dt" x="35" y="28" width="1.8" height="4" fill="${C.shade}"/><circle class="dt" cx="35.9" cy="32.4" r="1.6" fill="#3A3F4B"/>
    ${solid(BODY, C, 1.4)}
    <path class="dt" d="M4.5 19 H12 L13 21.5 H6 Z" fill="${C.shade}"/>
    ${[18, 22, 26, 30].map((x) => `<rect class="dt" x="${x}" y="22.3" width="2" height="2" rx=".8" fill="${C.light}"/>`).join("")}
    ${gloss(17, 21, 14)}
    <path class="dt" d="${COCKPIT}" fill="${C.light}"/>
    <path d="${WING}" fill="${C.wing}"/></g>
</svg>`,
  glyph: `
  <g data-part="plane">
    <rect class="dt" x="13" y="28" width="1.8" height="4"/><circle class="dt" cx="13.9" cy="32.4" r="1.6"/>
    <rect class="dt" x="35" y="28" width="1.8" height="4"/><circle class="dt" cx="35.9" cy="32.4" r="1.6"/>
    <path d="${BODY}"/>
    ${[18, 22, 26, 30].map((x) => `<rect class="ko dt" x="${x}" y="22.3" width="2" height="2" rx=".8"/>`).join("")}
    <path class="ko" d="${COCKPIT}"/>
    <path class="gap" d="${WING}"/><path d="${WING}"/></g>`,
  line: `
  <g data-part="plane">
    <path class="dt" d="M14 29 V31.5 M36 29 V31.5"/>
    <path class="s" d="${BODY}"/>
    ${[19, 23, 27, 31].map((x) => `<circle class="dot dt" cx="${x}" cy="23.3" r="1"/>`).join("")}
    <path d="M37 22.8 H39.5"/>
    <path class="s" d="${WING}"/></g>`,
  parts: { plane: null },
  motion: [{ verb: "open", sfx: "jet", part: "plane", hinge: [14, 29], angle: -12, lift: [2, -7], hold: 500, material: "soft" }],
};
