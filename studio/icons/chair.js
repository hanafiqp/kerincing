import { solid, gloss } from "./kit.js";
const C = { base: "#2BB5A0", shade: "#1C8A79", light: "#FFF1DC", pad: "#FFE6C7" };
// A wooden dining chair seen from the side, facing right: tall back post that runs down into the back leg,
// seat, front leg, and a fat cream seat cushion. Someone leans back: it tips on its back leg, then thuds down.
const FRAME = "M11.5 4 H12.5 A3.75 3.75 0 0 1 16.25 7.75 V25 H35.5 A3 3 0 0 1 38.5 28 V41.5 A1.5 1.5 0 0 1 37 43 H32.5 A1.5 1.5 0 0 1 31 41.5 V32.5 H16.25 V41.5 A1.5 1.5 0 0 1 14.75 43 H9.25 A1.5 1.5 0 0 1 7.75 41.5 V7.75 A3.75 3.75 0 0 1 11.5 4 Z";
const SEAT = "M16.25 17.5 H35 A3.75 3.75 0 0 1 35 25 H16.25 Z";
export default {
  name: "chair", label: "Chair", group: "Home & furniture", story: "Tips back on two legs, thuds down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chair">${solid(FRAME, C, 1)}
    <path d="${SEAT}" fill="${C.pad}"/>
    ${gloss(19, 27, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="chair"><path d="${FRAME}"/>
    <path class="gap" d="${SEAT}"/><path class="t2" d="${SEAT}"/></g>`,
  line: `
  <g data-part="chair"><path class="s" d="${FRAME}"/>
    <path class="s lt" d="${SEAT}"/></g>`,
  parts: { chair: null },
  motion: [{ verb: "open", part: "chair", hinge: [9, 43], angle: -10, hold: 320, material: "hard" }],
  pen: { 0: "M11.98 41.7 L12.03 5.33 M11.99 28.75 L34.75 28.75 M34.75 28.75 L34.75 41.61", 1: "M17.55 21.25 L37.45 21.25" },
};
