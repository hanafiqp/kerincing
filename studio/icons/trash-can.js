import { solid, gloss } from "./kit.js";
const C = { base: "#FF8FB8", shade: "#E0608F", light: "#FFE3EE", metal: "#8E99A7" };
const BODY = "M13 15.5 H35 L33.3 41 A3 3 0 0 1 30.3 44 H17.7 A3 3 0 0 1 14.7 41 Z";
// Lid hinged at the back (right); the knob sits on it.
const LID = "M21.5 7 H26.5 A1.5 1.5 0 0 1 28 8.5 V10 H33.5 A2.5 2.5 0 0 1 33.5 15 H14.5 A2.5 2.5 0 0 1 14.5 10 H20 V8.5 A1.5 1.5 0 0 1 21.5 7 Z";
const PEDAL = `x="6" y="39" width="10" height="3.2" rx="1.6"`;
export default {
  name: "trash-can", label: "Pedal bin", group: "Office & tech", story: "Foot taps pedal, lid flips up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="pedal" ${PEDAL} fill="${C.metal}"/>
  ${solid(BODY, C)}
  <rect class="dt" x="19" y="20" width="2" height="18" rx="1" fill="${C.shade}"/>
  <rect class="dt" x="27" y="20" width="2" height="18" rx="1" fill="${C.shade}"/>
  ${gloss(16, 18, 5)}
  <g data-part="lid">${solid(LID, C, 1.4)}<circle class="dt" cx="34" cy="12.5" r="1.2" fill="${C.shade}"/></g>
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
    // The foot stays on the pedal until the lid has dropped shut.
    { verb: "press", part: "pedal", hinge: [15, 40.6], angle: -14, hold: 720 },
    { verb: "open", part: "lid", hinge: [35.5, 15], angle: 24, delay: 60, hold: 420, material: "hard" },
  ],
  pen: { 1: [29, 6.8] },
};
