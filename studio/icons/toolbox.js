import { solid, gloss } from "./kit.js";
const C = { base: "#F2453D", shade: "#C42C25", light: "#FFDCD9" };
const TOOL = { base: "#FFC93C", shade: "#D99F12" };
// Toolbox with a carry handle on its lid. The lid is hinged at the right end and tips up from the left;
// a wrench and a screwdriver grip rise out of the open end.
const BODY = "M5 23 H43 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z";
const LID = "M5 24 V19 A4 4 0 0 1 9 15 H39 A4 4 0 0 1 43 19 V24 Z";
const HANDLE = "M14 16 V11.5 A4.5 4.5 0 0 1 18.5 7 H29.5 A4.5 4.5 0 0 1 34 11.5 V16 H29 V12 H19 V16 Z";
const GRIP = "M18 36 V22 A3 3 0 0 1 21 19 H22 A3 3 0 0 1 25 22 V36 Z";
const SPANNER = "M9 36 V28 C7 27 6.8 24.5 6.8 23.5 V20 H9.8 V23.5 H13 V20 H16 V23.5 C16 24.5 15.8 27 13.8 28 V36 Z";
const LATCH_L = "M10 20.5 H16 V26.5 A1.5 1.5 0 0 1 14.5 28 H11.5 A1.5 1.5 0 0 1 10 26.5 Z";
const LATCH_R = "M32 20.5 H38 V26.5 A1.5 1.5 0 0 1 36.5 28 H33.5 A1.5 1.5 0 0 1 32 26.5 Z";
export default {
  name: "toolbox", label: "Toolbox", group: "Tools", story: "Latches flip, lid tips, tools rise", color: C.base, accent: TOOL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tools"><path d="${SPANNER}" fill="#B4C3D8"/><path d="${GRIP}" fill="${TOOL.base}"/></g>
  ${solid(BODY, C, 1.4)}<rect class="dt" x="5" y="32" width="38" height="1.6" fill="${C.shade}"/>
  <g data-part="lid"><path d="${HANDLE}" fill="#3D4A66"/><path d="${LID}" fill="${C.base}"/><path class="sh" d="M5 22.4 H43 V24 H5 Z" fill="${C.shade}"/>${gloss(10, 16.6, 28)}
    <path data-part="latchL" d="${LATCH_L}" fill="${C.light}"/><path data-part="latchR" d="${LATCH_R}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="tools"><path d="${SPANNER}"/><path d="${GRIP}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <g data-part="lid"><path d="${HANDLE}"/><path class="gap" d="${LID}"/><path d="${LID}"/>
    <path data-part="latchL" class="ko" d="${LATCH_L}"/><path data-part="latchR" class="ko" d="${LATCH_R}"/></g>`,
  line: `
  <g data-part="tools"><path class="s lt" d="${SPANNER}"/><path class="s ac" d="${GRIP}"/></g>
  <path class="s" d="${BODY}"/>
  <g data-part="lid"><path class="s" d="${HANDLE}"/><path class="s" d="${LID}"/>
    <path data-part="latchL" class="s lt" d="${LATCH_L}"/><path data-part="latchR" class="s lt" d="${LATCH_R}"/></g>`,
  parts: { tools: null, lid: null, latchL: "lid", latchR: "lid" },
  motion: [
    // Two latches click up (0 and 70 ms), the lid tips up 240-480 ms, tools rise with it; thud and two clicks as it shuts.
    { verb: "open", part: "lid", hinge: [43, 23], angle: 25, latches: ["latchL", "latchR"], reveal: "tools", revealBy: -9, hold: 420, material: "hard" },
  ],
  pen: { 2: [45.2, 7.4], 3: "M31.51 14.74 L31.47 12.17 Q31.45 11.44 31.13 10.79 L30.81 10.13 L29.61 9.82 Q28.41 9.5 27.17 9.5 L19.22 9.53 Q18.5 9.54 17.84 9.84 Q17.19 10.13 16.87 10.78 Q16.55 11.44 16.53 12.17 L16.49 14.74", 4: [7.4, 6.5] },
};
