import { solid, gloss } from "./kit.js";
const C = { base: "#AE3EC9", shade: "#862E9C", light: "#F3D9FA", sock: "#2BB3C0", sockShade: "#1A8792" };
// Laundry hamper with a lid; a sock pops out when the lid flips up.
const BODY = "M8.5 21 H39.5 L37 39.5 A3 3 0 0 1 34 42.5 H14 A3 3 0 0 1 11 39.5 Z";
const LID = "M9.25 15.5 H38.75 A2.75 2.75 0 0 1 41.5 18.25 A2.75 2.75 0 0 1 38.75 21 H9.25 A2.75 2.75 0 0 1 6.5 18.25 A2.75 2.75 0 0 1 9.25 15.5 Z";
const KNOB = "M22.5 12 H25.5 A2 2 0 0 1 27.5 14 V16 H20.5 V14 A2 2 0 0 1 22.5 12 Z";
const SOCK = "M22 14 H27 V24 L31.2 27.4 A2.4 2.4 0 0 1 28.6 31.4 L22.8 27.2 A2 2 0 0 1 22 25.6 Z";
const SLOT = "M20.75 25 H27.25 A1.75 1.75 0 0 1 29 26.75 A1.75 1.75 0 0 1 27.25 28.5 H20.75 A1.75 1.75 0 0 1 19 26.75 A1.75 1.75 0 0 1 20.75 25 Z";
export default {
  name: "laundry-basket", label: "Laundry basket", group: "Housekeeping", story: "Lid flips up, a sock pops out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sock"><path d="${SOCK}" fill="${C.sock}"/><rect class="dt" x="22" y="15.5" width="5" height="1.8" fill="${C.sockShade}"/></g>
  <g data-part="body">${solid(BODY, C, 1.5)}
    <path d="${SLOT}" fill="${C.shade}"/>
    <path class="dt" d="M11.5 32 H36.5 M12.2 37 H35.8" fill="none" stroke="${C.light}" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="2.4 2"/></g>
  <g data-part="lid">
    <path d="${KNOB}" fill="${C.shade}"/>
    ${solid(LID, C, 1.2)}
    ${gloss(10, 16.6, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="sock"><path d="${SOCK}"/></g>
  <g data-part="body"><path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${SLOT}"/>
    <path class="ko dt" d="M11.5 31.4 H36.5 V32.6 H11.5 Z M12.2 36.4 H35.8 V37.6 H12.2 Z"/></g>
  <g data-part="lid"><path class="gap" d="${KNOB}"/><path d="${KNOB}"/><path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <g data-part="sock"><path class="s lt" d="${SOCK}"/></g>
  <g data-part="body"><path class="s" d="${BODY}"/><path d="M21 26.75 H27"/><path class="dt" d="M12.5 34 H35.5"/></g>
  <g data-part="lid"><path class="s" d="${KNOB}"/><path class="s" d="${LID}"/></g>`,
  parts: { sock: null, body: null, lid: null },
  motion: [{ verb: "open", part: "lid", hinge: [6.5, 21], angle: -24, lift: [0, -1], hold: 380, reveal: "sock", revealBy: -10, material: "soft" }],
  pen: { 0: "M24.5 15.3 L24.5 23.77 Q24.5 24.23 24.53 24.68 L24.53 24.73 Q24.56 25.14 24.84 25.44 Q25.12 25.74 25.44 25.99 L30.56 29.91", 1: [35.6, 6.9], 4: "M26.2 14 L21.8 14", 5: "M40.2 18.25 L7.8 18.25" },
};
