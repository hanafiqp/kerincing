import { solid, gloss } from "./kit.js";
const C = { base: "#E85A9B", shade: "#BE3A77", light: "#FFD6E8", gold: "#F7C548", goldShade: "#C9961C" };
const BODY = "M7 24 H38 V37 A3 3 0 0 1 35 40 H10 A3 3 0 0 1 7 37 Z";
const LID = "M8.5 14.5 H37.5 A3.5 3.5 0 0 1 41 18 V22.5 A1.5 1.5 0 0 1 39.5 24 H6.5 A1.5 1.5 0 0 1 5 22.5 V18 A3.5 3.5 0 0 1 8.5 14.5 Z";
// An eighth note waits under the lid; when the lid lifts it shows and rocks to the tune.
const NOTE = "M23.6 15 H25.2 C27.5 15.7 29 17 28.2 19.1 C27.6 17.9 26.6 17.4 25.2 17.4 V20.1 A2.7 2.2 -20 1 1 23.6 19.1 Z";
export default {
  name: "music-box", label: "Music box", group: "Leisure", story: "Lid opens, a note dances to the tune", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="36" y="30.5" width="6" height="3" fill="${C.goldShade}"/><rect x="41" y="27" width="3" height="10" rx="1.5" fill="${C.gold}"/>
  <g data-part="body">${solid(BODY, C)}
    <rect class="dt" x="7" y="28" width="31" height="2.4" fill="${C.gold}"/>
    <rect class="dt" x="21" y="32.5" width="3" height="4.5" rx="1.5" fill="${C.shade}"/></g>
  <path data-part="tune" d="${NOTE}" fill="${C.gold}"/>
  <g data-part="lid">${solid(LID, C, 1.6)}
    <rect class="dt" x="5" y="20.5" width="36" height="1.6" fill="${C.gold}" opacity=".8"/>${gloss(10, 16.8, 10)}</g>
</svg>`,
  glyph: `
  <rect x="36" y="30.5" width="6" height="3"/><rect x="41" y="27" width="3" height="10" rx="1.5"/>
  <g data-part="body"><path d="${BODY}"/><rect class="ko dt" x="7" y="28" width="31" height="2"/><rect class="ko" x="21" y="32" width="3" height="5" rx="1.5"/></g>
  <path data-part="tune" d="${NOTE}"/>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/><rect class="ko dt" x="9" y="20.5" width="28" height="1.6" rx=".8"/></g>`,
  line: `
  <path d="M38 32 H40.5"/><rect class="s" x="40.8" y="27" width="3.4" height="10" rx="1.7"/>
  <g data-part="body"><path class="s" d="${BODY}"/><path class="dt" d="M10 29 H35"/><circle class="dot" cx="22.5" cy="34.5" r="1"/></g>
  <path data-part="tune" class="s lt" d="${NOTE}"/>
  <g data-part="lid"><path class="s" d="${LID}"/><path class="dt" d="M9 20.5 H37"/></g>`,
  parts: { body: null, tune: null, lid: null },
  motion: [
    { verb: "open", sfx: "music", part: "lid", hinge: [5, 24], angle: -24, lift: [0, -1], hold: 950, material: "hard" },
    { verb: "ring", part: "tune", pivot: [22, 22], amp: 14, cycles: 2, pitch: 1760, delay: 300 },
  ],
  pen: { 1: "M42.5 28.3 L42.5 35.7", 2: [50, 6.6], 6: [25.4, 6.3] },
};
