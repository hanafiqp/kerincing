import { solid } from "./kit.js";
const C = { base: "#2F6FED", shade: "#1F4FB8", light: "#DCE7FF", ramp: "#9AA7BD", rampShade: "#748199" };
// A ramp up to a landing. The wheelchair sits on the slope (tilted to match it) and rolls up.
const RAMP = "M4 40.5 L31 30.5 H42 A2 2 0 0 1 44 32.5 V42.5 A2 2 0 0 1 42 44.5 H5 A1 1 0 0 1 4 43.5 Z";
const TILT = "translate(1 -1.45) rotate(-20.3 15 37.5)"; // slope angle, about the wheel's contact point, nudged one unit up the slope
// Sitting person and seat as one chunky shape: torso, thigh on the seat, shin down to the footrest.
const BODY = "M12 19 A3.5 3.5 0 0 1 19 19 V21.5 H25 A2.5 2.5 0 0 1 27.4 23.4 L29.6 32 A2 2 0 0 1 25.7 33 L24 26.5 H15 A3 3 0 0 1 12 23.5 Z";
export default {
  name: "accessible-ramp", label: "Accessible ramp", group: "Concierge", story: "Wheelchair rolls up the ramp", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(RAMP, { base: C.ramp, shade: C.rampShade }, 1.5)}
  <path class="dt" d="M9 41.5 L13 40 M17 40 L21 38.6 M25 38.6 L29 37.2" stroke="${C.light}" stroke-width="1.4" stroke-linecap="round"/>
  <g transform="${TILT}"><g data-part="chair">
        <path d="${BODY}" fill="${C.base}"/><circle cx="16.5" cy="10.5" r="3.5" fill="${C.base}"/>
    <g data-part="wheel"><circle cx="15" cy="31" r="6.5" fill="${C.light}" stroke="${C.shade}" stroke-width="2"/>
      <path class="dt" d="M15 25.5 V36.5 M9.5 31 H20.5" stroke="${C.shade}" stroke-width="1.2"/><circle cx="15" cy="31" r="1.6" fill="${C.shade}"/></g></g></g>
</svg>`,
  glyph: `
  <path d="${RAMP}"/>
  <g transform="${TILT}"><g data-part="chair">
        <path class="gap" d="${BODY}"/><path d="${BODY}"/><circle cx="16.5" cy="10.5" r="3.5"/>
    <g data-part="wheel"><circle class="gap" cx="15" cy="31" r="6.5"/><circle cx="15" cy="31" r="6.5"/><circle class="ko" cx="15" cy="31" r="4"/>
      <rect x="14.2" y="26.5" width="1.6" height="9"/></g></g></g>`,
  line: `
  <path class="s lt" d="${RAMP}"/>
  <g transform="${TILT}"><g data-part="chair">
        <path class="s" d="${BODY}"/><circle class="s" cx="16.5" cy="10.5" r="3.5"/>
    <g data-part="wheel"><circle class="s lt" cx="15" cy="31" r="6"/><path d="M15 28 V34"/></g></g></g>`,
  parts: { chair: null, wheel: "chair" },
  motion: [
    { verb: "slide", part: "chair", by: [13, 0], hold: 380, material: "drawer" },
    { verb: "spin", part: "wheel", pivot: [15, 31], turns: 1, dir: 1, duration: 300, sound: "none" },
  ],
  pen: { 0: [31.4, 6.9], 1: [19.4, 6.2] },
};
