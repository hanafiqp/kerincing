import { solid, gloss } from "./kit.js";
const C = { base: "#36B0F0", shade: "#1B88C7", light: "#DDF2FF", wing: "#1B88C7", strip: "#8A94A8", tyre: "#3A3F4B" };
// Side view jet, facing right, gear down, gliding nose-low towards the runway.
const BODY = "M8.5 9 H11 L16.5 19 H35 C40.5 19 44 21.8 44 24 C44 26.2 40.5 29 35 29 H11 A4 4 0 0 1 7 25 V10.5 A1.5 1.5 0 0 1 8.5 9 Z";
const WING = "M20.5 24 H32 L25.2 34.2 A2 2 0 0 1 23.5 35 H19.4 A1 1 0 0 1 18.5 33.5 Z";
const COCKPIT = "M35 21.4 H38.4 C40 21.4 41.3 22.2 41.8 23.4 H35 A1 1 0 0 1 35 21.4 Z";
const RUNWAY = "M7 38 H41 A3 3 0 0 1 41 44 H7 A3 3 0 0 1 7 38 Z";
const TILT = `transform="translate(-2 -6) rotate(8 24 24)"`;
export default {
  name: "airplane-landing", label: "Landing", group: "Airport", story: "Glides down onto the runway", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${RUNWAY}" fill="${C.strip}"/>
  ${[9, 18, 27, 36].map((x) => `<rect class="dt" x="${x}" y="40.3" width="4" height="1.4" rx=".7" fill="#fff" opacity=".8"/>`).join("")}
  <g data-part="plane"><g ${TILT}>
    <g class="dt"><rect x="15" y="28" width="2" height="5" fill="${C.shade}"/><circle cx="16" cy="34" r="2.6" fill="${C.tyre}"/></g>
    <rect x="34.5" y="28" width="2" height="5" fill="${C.shade}"/><circle cx="35.5" cy="34" r="2.6" fill="${C.tyre}"/>
    ${solid(BODY, C, 1.4)}
    ${[18, 22, 26, 30].map((x) => `<rect class="dt" x="${x}" y="21.8" width="2.4" height="2.4" rx=".8" fill="${C.light}"/>`).join("")}
    ${gloss(17, 21.4, 12)}
    <path d="${COCKPIT}" fill="${C.light}"/>
    <path d="${WING}" fill="${C.wing}"/></g></g>
</svg>`,
  glyph: `
  <path d="${RUNWAY}"/>
  <g data-part="plane"><g ${TILT}>
    <g class="dt"><rect x="15" y="28" width="2" height="5"/><circle cx="16" cy="34" r="2.6"/></g>
    <rect x="34.5" y="28" width="2" height="5"/><circle cx="35.5" cy="34" r="2.6"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    ${[18, 22, 26, 30].map((x) => `<rect class="ko dt" x="${x}" y="21.8" width="2.4" height="2.4" rx=".8"/>`).join("")}
    <path class="ko" d="${COCKPIT}"/>
    <path class="gap" d="${WING}"/><path d="${WING}"/></g></g>`,
  line: `
  <path class="s" d="${RUNWAY}"/>
  <g data-part="plane"><g ${TILT}>
    <path d="M35.5 29 V31.5"/><circle class="s" cx="35.5" cy="34" r="2.4"/>
    <path class="s" d="${BODY}"/>
    <path class="s" d="${WING}"/></g></g>`,
  parts: { plane: null },
  motion: [{ verb: "slide", sfx: "jet", part: "plane", by: [4, 5], hold: 420, material: "none" }],
  pen: { 0: "M42.7 41 L5.3 41", 3: [23.6, 7.1] },
};
