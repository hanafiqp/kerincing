import { solid, gloss } from "./kit.js";
const C = { base: "#3FA9F5", shade: "#1F7FCC", light: "#E3F3FF", milk: "#CFEAFF" };
// Gable-top milk carton seen at three quarters: front face with its sloped roof panel, the side with
// its gable triangle, and the sealed fin on the ridge. It tips right around its middle and milk pours
// from the fin's end. The stream hangs where the spout lands at 35 degrees, not where it sits at rest.
const FRONT = "M13 18 L17 9 H31 L27 18 V43 H15 A2 2 0 0 1 13 41 Z";
const SIDE = "M27 18 L31 9 L35 18 V41 A2 2 0 0 1 33 43 H27 Z";
const FIN = "M17 9 V6.5 A1 1 0 0 1 18 5.5 H30.5 A1.5 1.5 0 0 1 32 7 V9 Z";
const LABEL = `x="15.5" y="23.5" width="9" height="13" rx="2"`;
export default {
  name: "milk-carton", label: "Milk carton", group: "Drinks", story: "Carton tips, milk pours out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="stream" x="38" y="13.5" width="3" height="30" rx="1.5" fill="${C.milk}" opacity="0"/>
  <g data-part="carton">
    <path class="sh" d="${SIDE}" fill="${C.shade}" transform="translate(0 1.4)"/><path class="sh" d="${FRONT}" fill="${C.shade}" transform="translate(0 1.4)"/>
    <path d="${SIDE}" fill="${C.shade}"/>
    <path d="${FRONT}" fill="${C.base}"/>
    <path d="M13 18 H27" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${FIN}" fill="${C.light}"/>
    <rect ${LABEL} fill="${C.light}"/>
    <path class="dt" d="M20 26.5 C18 29.5 17.6 30.6 17.6 31.6 A2.4 2.4 0 0 0 22.4 31.6 C22.4 30.6 22 29.5 20 26.5 Z" fill="${C.base}"/>
    ${gloss(16, 12.5, 6)}</g>
</svg>`,
  glyph: `
  <rect data-part="stream" x="38.2" y="13.5" width="2.6" height="30" rx="1.3" opacity="0"/>
  <g data-part="carton">
    <path class="t2" d="${SIDE}"/>
    <path class="gap" d="${FRONT}"/><path d="${FRONT}"/>
    <path class="gap" d="${FIN}"/><path d="${FIN}"/>
    <rect class="ko" ${LABEL}/></g>`,
  line: `
  <rect data-part="stream" class="s lt" x="38" y="13.5" width="3" height="30" rx="1.5" opacity="0"/>
  <g data-part="carton">
    <path class="s" d="${SIDE}"/>
    <path class="s" d="${FRONT}"/>
    <path class="s lt" d="${FIN}"/>
    <rect class="s lt" ${LABEL}/></g>`,
  parts: { stream: null, carton: null },
  motion: [{ verb: "pour", part: "carton", pivot: [26, 22], angle: 35, hold: 850, stream: "stream" }],
  pen: { 0: "M39.5 14.8 L39.5 42.2", 1: [21.8, 6.2], 3: "M30.7 7.25 L18.3 7.25" },
};
