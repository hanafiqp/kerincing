import { solid } from "./kit.js";
const C = { base: "#C9543D", shade: "#9C3A27", light: "#FBE1C8", roof: "#7B4A36", roofShade: "#5A3324", glow: "#FFD34D" };
// Minangkabau rumah gadang, long side: a saddle roof sweeping up into horn-like gonjong,
// two tall ones on the main roof and two lower ones on the end wings; carved walls on posts.
const ROOF = "M11 5 C15 11 19 14 24 14 C29 14 33 11 37 5 C37.5 9 38 13 39 16 C41 15.5 43 14 44 11 C44 15 43.5 19 42 23 H6 C4.5 19 4 15 4 11 C5 14 7 15.5 9 16 C10 13 10.5 9 11 5 Z";
const BODY = "M8.5 23 H39.5 L38.5 34 V41 A1 1 0 0 1 37.5 42 H35.5 A1 1 0 0 1 34.5 41 V34 H13.5 V41 A1 1 0 0 1 12.5 42 H10.5 A1 1 0 0 1 9.5 41 V34 Z";
const WINS = [13, 21.5, 30];
const win = (x, attrs) => `<rect x="${x}" y="26" width="5" height="5.5" rx="1"${attrs}/>`;
export default {
  name: "rumah-gadang", label: "Rumah gadang", group: "Indonesia", story: "Windows light up one by one", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="dt" x="18" y="34" width="2.4" height="7" fill="${C.shade}"/><rect class="dt" x="27.6" y="34" width="2.4" height="7" fill="${C.shade}"/>
  ${solid(BODY, C, 1.2)}
  <rect class="dt" x="9" y="32" width="30" height="1.6" fill="${C.shade}"/>
  <rect class="dt" x="9" y="23.6" width="30" height="1.4" fill="${C.light}" opacity=".6"/>
  ${WINS.map((x) => win(x, ` fill="${C.light}"`)).join("")}
  ${WINS.map((x, i) => `<rect data-part="win${i + 1}" x="${x}" y="26" width="5" height="5.5" rx="1" fill="${C.glow}" opacity="0"/>`).join("")}
  ${solid(ROOF, { base: C.roof, shade: C.roofShade }, 1.2)}
  <path class="dt" d="M14 19 C18 20.2 30 20.2 34 19" fill="none" stroke="${C.light}" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path d="${BODY}"/>${WINS.map((x) => win(x, ` class="ko"`)).join("")}
  ${WINS.map((x, i) => `<rect data-part="win${i + 1}" class="lit" x="${x}" y="26" width="5" height="5.5" rx="1" opacity="0"/>`).join("")}
  <path class="gap" d="${ROOF}"/><path d="${ROOF}"/>`,
  line: `
  <path class="s" d="${BODY}"/>${WINS.map((x) => win(x, ` class="s lt"`)).join("")}
  ${WINS.map((x, i) => `<rect data-part="win${i + 1}" class="lit" x="${x}" y="26" width="5" height="5.5" rx="1" opacity="0"/>`).join("")}
  <path class="s" d="${ROOF}"/>`,
  parts: { win1: null, win2: null, win3: null },
  motion: [{ verb: "light", sequence: ["win1", "win2", "win3"], fill: true, hold: 600, tone: "none" }],
};
