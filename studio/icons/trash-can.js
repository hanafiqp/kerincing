import { solid, gloss } from "./kit.js";
const C = { base: "#78716C", shade: "#57534E", light: "#E7E5E4", metal: "#8E99A7" };
const BODY = "M13 15.5 H35 L33.4 41.5 A2.5 2.5 0 0 1 30.9 44 H17.1 A2.5 2.5 0 0 1 14.6 41.5 Z";
// Lid hinged at the back (right); the knob sits on it.
const LID = "M21 7 H27 A1 1 0 0 1 28 8 V10 H34.5 A1.5 1.5 0 0 1 36 11.5 V13.5 A1.5 1.5 0 0 1 34.5 15 H13.5 A1.5 1.5 0 0 1 12 13.5 V11.5 A1.5 1.5 0 0 1 13.5 10 H20 V8 A1 1 0 0 1 21 7 Z";
const PEDAL = `x="6" y="39" width="10" height="3.2" rx="1.6"`;
export default {
  name: "trash-can", label: "Pedal bin", group: "Office & tech", story: "Foot taps pedal, lid flips up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="pedal" ${PEDAL} fill="${C.metal}"/>
  ${solid(BODY, C)}
  <rect class="dt" x="19" y="20" width="2" height="18" rx="1" fill="${C.shade}"/>
  <rect class="dt" x="27" y="20" width="2" height="18" rx="1" fill="${C.shade}"/>
  ${gloss(16, 18, 5)}
  <g data-part="lid">${solid(LID, C, 1.4)}<circle class="dt" cx="35" cy="13.5" r="1.2" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <rect data-part="pedal" ${PEDAL}/>
  <path d="${BODY}"/><rect class="ko dt" x="19" y="20" width="2" height="18" rx="1"/><rect class="ko dt" x="27" y="20" width="2" height="18" rx="1"/>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <path data-part="pedal" d="M7 40.6 H15"/>
  <path class="s" d="${BODY}"/><path class="dt" d="M20 21 V37 M28 21 V37"/>
  <g data-part="lid"><path class="s" d="${LID}"/></g>`,
  parts: { pedal: null, lid: null },
  motion: [
    { verb: "press", part: "pedal", hinge: [15, 40.6], angle: -14 },
    { verb: "open", part: "lid", hinge: [35.5, 15], angle: 24, delay: 60, hold: 420, material: "hard" },
  ],
};
