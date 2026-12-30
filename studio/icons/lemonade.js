import { solid, gloss } from "./kit.js";
const C = { base: "#FFD23F", shade: "#D9A800", light: "#FFF6CC", lemon: "#FFF0A8", rind: "#F2B705", stream: "#FFE066" };
// A lemonade pitcher: handle on the left, a pinched spout on the right, a lemon wheel floating
// at the front. It tips right around its middle and lemonade pours from the spout. The stream
// hangs where the spout lands at 30 degrees (about x 41.5, y 16.5), not where it sits at rest.
const JUG = "M13 11.5 H30.5 L35.4 9.8 A.8 .8 0 0 1 36.3 11 L32.5 16 V39 A4 4 0 0 1 28.5 43 H16 A4 4 0 0 1 12 39 V12.5 A1 1 0 0 1 13 11.5 Z";
const HANDLE = "M12 17 H9 A3.5 3.5 0 0 0 5.5 20.5 V28.5 A3.5 3.5 0 0 0 9 32 H12";
const LEMON = [22.2, 29, 6];
export default {
  name: "lemonade", label: "Lemonade", group: "Drinks", story: "Pitcher tips, lemonade pours", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="stream" x="40" y="16.5" width="3" height="27" rx="1.5" fill="${C.stream}" opacity="0"/>
  <g data-part="pitcher">
    <path class="sh" d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3.2" stroke-linecap="round" transform="translate(0 1.5)"/><path d="${HANDLE}" fill="none" stroke="${C.base}" stroke-width="3.2" stroke-linecap="round"/>
    ${solid(JUG, C, 1.5)}
    <rect class="dt" x="12" y="16" width="20.5" height="1.6" fill="${C.light}" opacity=".7"/>
    <circle cx="${LEMON[0]}" cy="${LEMON[1]}" r="${LEMON[2]}" fill="${C.rind}"/><circle cx="${LEMON[0]}" cy="${LEMON[1]}" r="4.6" fill="${C.lemon}"/>
    <path class="dt" d="M22.2 25.4 V32.6 M18.6 29 H25.8" stroke="${C.rind}" stroke-width="1"/>
    <rect class="hl" x="14.5" y="20" width="2" height="6" rx="1" fill="#fff" opacity=".45"/></g>
</svg>`,
  glyph: `
  <rect data-part="stream" x="40.2" y="16.5" width="2.6" height="27" rx="1.3" opacity="0"/>
  <g data-part="pitcher">
    <path d="M12 15 H9 A5.5 5.5 0 0 0 3.5 20.5 V28.5 A5.5 5.5 0 0 0 9 34 H12 V30 H9 A1.5 1.5 0 0 1 7.5 28.5 V20.5 A1.5 1.5 0 0 1 9 19 H12 Z"/>
    <path class="gap" d="${JUG}"/><path d="${JUG}"/>
    <circle class="ko" cx="${LEMON[0]}" cy="${LEMON[1]}" r="${LEMON[2]}"/></g>`,
  line: `
  <rect data-part="stream" class="s" x="40" y="16.5" width="3" height="27" rx="1.5" opacity="0"/>
  <g data-part="pitcher">
    <path d="${HANDLE}"/>
    <path class="s" d="${JUG}"/>
    <circle class="s lt" cx="${LEMON[0]}" cy="${LEMON[1]}" r="${LEMON[2]}"/></g>`,
  parts: { stream: null, pitcher: null },
  motion: [{ verb: "pour", part: "pitcher", pivot: [26, 26], angle: 30, hold: 850, stream: "stream" }],
  pen: { 0: "M41.5 17.8 L41.5 42.2", 2: [32.6, 7.4] },
};
