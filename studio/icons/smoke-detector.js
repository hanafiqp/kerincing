import { solid, gloss } from "./kit.js";
const C = { base: "#FFC23D", shade: "#D9981A", light: "#FFF1C9", led: "#FF4D4F", wave: "#FF8A3D" };
// Side view of a detector on the ceiling: a flat mount and a wide dome with vents.
// Its red light blinks and alarm waves ring out below.
const BODY = "M11 6 H37 A2 2 0 0 1 39 8 V11 H42 V14 A9 9 0 0 1 33 23 H15 A9 9 0 0 1 6 14 V11 H9 V8 A2 2 0 0 1 11 6 Z";
const WAVES = "M15 28.5 Q24 34 33 28.5 M10 33 Q24 41.5 38 33";
export default {
  name: "smoke-detector", label: "Smoke detector", group: "Hotel room", story: "Red light blinks, alarm beeps", color: C.base,
  body: "plastic", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="9" y="11" width="30" height="1.6" fill="${C.shade}"/>
  <rect class="dt" x="13" y="15" width="7" height="1.8" rx=".9" fill="${C.shade}"/><rect class="dt" x="13" y="18.5" width="7" height="1.8" rx=".9" fill="${C.shade}"/>
  <rect class="dt" x="28" y="15" width="7" height="1.8" rx=".9" fill="${C.shade}"/><rect class="dt" x="28" y="18.5" width="7" height="1.8" rx=".9" fill="${C.shade}"/>
  <circle cx="24" cy="17" r="2.8" fill="${C.light}"/>
  <circle data-part="led" cx="24" cy="17" r="2.8" fill="${C.led}" opacity="0"/>
  <path data-part="waves" d="${WAVES}" fill="none" stroke="${C.wave}" stroke-width="2.4" stroke-linecap="round" opacity="0"/>
  ${gloss(12, 7.6, 10)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><circle class="ko" cx="24" cy="17" r="2.8"/>
  <g data-part="led" opacity="0"><circle cx="24" cy="17" r="1.6"/></g>
  <g data-part="waves" opacity="0"><path d="M15 28.5 Q24 34 33 28.5 L33.8 30 Q24 36.4 14.2 30 Z M10 33 Q24 41.5 38 33 L38.8 34.6 Q24 43.9 9.2 34.6 Z"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path class="dt" d="M10 11.5 H38"/>
  <circle class="s lt" cx="24" cy="17" r="2.8"/>
  <g data-part="led" opacity="0"><circle class="lit" cx="24" cy="17" r="2.2"/></g>
  <path data-part="waves" d="${WAVES}" opacity="0"/>`,
  parts: { led: null, waves: null },
  motion: [{ verb: "light", glow: "led", rays: "waves", blink: 2, hold: 420, sfx: "beep" }],
  pen: { 0: [17, 6.8] },
};
