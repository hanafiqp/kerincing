import { solid, gloss } from "./kit.js";
const C = { base: "#FF9F43", shade: "#D97A1E", light: "#FFE0BF", chrome: "#A3AEC0", chromeShade: "#7D899D", water: "#6CC4FF", foam: "#F2F9FF" };
// Clawfoot tub seen from the side: rim lip, round belly, two feet behind it.
const TUB = "M5.5 21 H42.5 A1.5 1.5 0 0 1 44 22.5 V24 A1.5 1.5 0 0 1 42.5 25.5 H41.5 C40.5 33 36 37 29 37 H19 C12 37 7.5 33 6.5 25.5 H5.5 A1.5 1.5 0 0 1 4 24 V22.5 A1.5 1.5 0 0 1 5.5 21 Z";
// Gooseneck tap rising from the rim, tip opening down at x 16..19.
const TAP = "M7.5 21 V10 A5 5 0 0 1 12.5 5 H15 A4 4 0 0 1 19 9 V11 H16 V9.5 A1.5 1.5 0 0 0 14.5 8 H12.5 A2 2 0 0 0 10.5 10 V21 Z";
const CROSS = "M7.7 11 H10.3 V13.7 H13 V16.3 H10.3 V19 H7.7 V16.3 H5 V13.7 H7.7 Z";
const FOAM = "M22 22.5 C22 19.5 24 17.5 26.5 18 C27.5 15 31.5 14 33.5 16.5 C35.5 14.5 39.5 15.5 39.5 18.5 C42 18.5 43 20.5 42.5 22.5 Z";
export default {
  name: "bathtub", label: "Bathtub", group: "Room", story: "Tap turns, water pours, bubbles rise", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="11" y="33" width="5" height="8" rx="2" fill="${C.chromeShade}"/><rect x="32" y="33" width="5" height="8" rx="2" fill="${C.chromeShade}"/>
  <rect data-part="water" x="16" y="11.5" width="3" height="10" rx="1.5" fill="${C.water}" opacity="0"/>
  <g data-part="foam"><path d="${FOAM}" fill="${C.foam}"/>
    <circle class="dt" cx="31" cy="11" r="1.3" fill="${C.foam}"/><circle class="dt" cx="37" cy="12.5" r="1" fill="${C.foam}"/></g>
  ${solid(TUB, C, 1.5)}${gloss(12, 27.5, 10)}
  <rect class="dt" x="6" y="22.4" width="36" height="1.6" rx=".8" fill="${C.light}" opacity=".6"/>
  ${solid(TAP, { base: C.chrome, shade: C.chromeShade }, 1)}
  <path data-part="handle" d="${CROSS}" fill="${C.chromeShade}"/>
</svg>`,
  glyph: `
  <rect x="11" y="33" width="5" height="8" rx="2"/><rect x="32" y="33" width="5" height="8" rx="2"/>
  <rect data-part="water" x="16" y="11.5" width="3" height="10" rx="1.5" opacity="0"/>
  <g data-part="foam"><path d="${FOAM}"/></g>
  <path class="gap" d="${TUB}"/><path d="${TUB}"/>
  <path class="gap" d="${TAP}"/><path d="${TAP}"/>
  <g data-part="handle"><path class="gap" d="${CROSS}"/><path d="${CROSS}"/></g>`,
  line: `
  <rect class="s" x="11" y="33" width="5" height="8" rx="2.5"/><rect class="s" x="32" y="33" width="5" height="8" rx="2.5"/>
  <path data-part="water" class="liq" d="M17.5 13 V20" opacity="0"/>
  <path data-part="foam" class="s lt" d="${FOAM}"/>
  <path class="s" d="${TUB}"/>
  <path d="M9 21 V10 A3.5 3.5 0 0 1 12.5 6.5 H14.5 A3 3 0 0 1 17.5 9.5 V11"/>
  <path data-part="handle" class="s" d="${CROSS}"/>`,
  parts: { water: null, foam: null, handle: null },
  motion: [{ verb: "pour", part: "handle", pivot: [9, 15], angle: -45, hold: 1000, stream: "water", fill: "foam" }],
  pen: { 4: [24.2, 7] },
};
