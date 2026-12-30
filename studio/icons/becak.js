import { solid } from "./kit.js";
const C = { base: "#3D8BEB", shade: "#2566BD", light: "#DCEBFF", hood: "#F2B53A", hoodShade: "#C98C14", tyre: "#3A3F4B", frame: "#2B3A55" };
// Becak, the Indonesian cycle rickshaw, side view moving right: the passenger seat rides in front
// under a folding hood, with its wheels beneath; the driver pedals from the saddle behind, over one rear wheel.
const HOOD = "M21.5 24 V14 C21.5 10 25 7.5 30 7.5 C35.5 7.5 39.5 10.5 41 15 L38.6 16.2 C36.5 13.2 33.5 11.5 30 11.5 C27.5 11.5 26 13 26 15.5 V24 Z";
const CAB = "M22 22.5 H40.5 A2.5 2.5 0 0 1 42.9 25.6 L41.6 30.4 A2 2 0 0 1 39.7 32 H24 A2 2 0 0 1 22 30 Z";
const SADDLE = `x="8.5" y="19.5" width="8" height="3.4" rx="1.7"`;
const FRAME_D = "M10.5 37 L16 31 L22 28.5 M16 31 L12.8 22.5";
const wheel = (part, cx, glyph) => glyph
  ? `<g data-part="${part}"><circle cx="${cx}" cy="37" r="6.5"/><circle class="ko" cx="${cx}" cy="37" r="3.6"/><rect class="ko dt" x="${cx - 0.7}" y="31.5" width="1.4" height="11"/></g>`
  : `<g data-part="${part}"><circle cx="${cx}" cy="37" r="6.5" fill="${C.tyre}"/><circle cx="${cx}" cy="37" r="4" fill="${C.light}"/>
    <g class="dt" stroke="${C.tyre}" stroke-width="1.6" stroke-linecap="round"><path d="M${cx} 33.5 V40.5"/><path d="M${cx - 3.5} 37 H${cx + 3.5}"/></g></g>`;
export default {
  name: "becak", label: "Becak", group: "Indonesia", story: "Wheels roll, the bell rings kring-kring", color: C.base, accent: C.hood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${FRAME_D}" fill="none" stroke="${C.frame}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect ${SADDLE} fill="${C.frame}"/>
  ${solid(HOOD, { base: C.hood, shade: C.hoodShade }, 1)}
  ${solid(CAB, C, 1.4)}
  <rect class="dt" x="25" y="25.5" width="13" height="2" rx="1" fill="${C.light}" opacity=".7"/>
  ${wheel("wheelB", 10.5)}
  ${wheel("wheelF", 33.5)}
</svg>`,
  glyph: `
  <path d="M9.4 36 L15 29.9 L12 22.4 L13.6 21.8 L16.9 30 L22.6 27.6 L23.2 29.4 L17 32 L11.6 38 Z"/>
  <rect ${SADDLE}/>
  <path d="${HOOD}"/><path class="gap" d="${CAB}"/><path d="${CAB}"/>
  ${wheel("wheelB", 10.5, true)}
  <g data-part="wheelF"><circle class="gap" cx="33.5" cy="37" r="6.5"/><circle cx="33.5" cy="37" r="6.5"/><circle class="ko" cx="33.5" cy="37" r="3.6"/><rect class="ko dt" x="32.8" y="31.5" width="1.4" height="11"/></g>`,
  line: `
  <path d="${FRAME_D}"/><rect class="s" ${SADDLE}/>
  <path class="s ac" d="${HOOD}"/><path class="s" d="${CAB}"/>
  <g data-part="wheelB"><circle class="s lt" cx="10.5" cy="37" r="6.5"/><circle class="dot" cx="10.5" cy="37" r="1"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="33.5" cy="37" r="6.5"/><circle class="dot" cx="33.5" cy="37" r="1"/></g>`,
  parts: { wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "bike-bell", part: "wheelB", pivot: [10.5, 37], turns: 2, duration: 1000, sound: "whirr" },
    { verb: "spin", part: "wheelF", pivot: [33.5, 37], turns: 2, duration: 1000, sound: "none" },
  ],
  pen: { 1: "M9.8 21.2 L15.2 21.2", 2: "M23.75 22.74 L23.9 14.34 Q23.92 13.51 24.22 12.73 Q24.53 11.95 25.13 11.37 Q25.76 10.75 26.55 10.42 L27.06 10.2 Q28.37 9.65 29.79 9.65 L30.21 9.65 Q31.87 9.64 33.45 10.14 Q35.03 10.64 36.37 11.62 L39.94 14.25", 3: [10.4, 6.2], 4: [0.2, 6.2] },
};
