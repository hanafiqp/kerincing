import { solid } from "./kit.js";
const C = { base: "#C9543D", shade: "#9C3A27", light: "#FBE1C8", roof: "#A0674A", roofShade: "#7A4A32", glow: "#FFD34D" };
// Minangkabau rumah gadang, long side: a saddle roof sweeping up into horn-like gonjong,
// two tall ones on the main roof and two lower ones on the end wings; carved walls on posts.
const ROOF = "M9 3.5 C13 10 18 15 24 15 C30 15 35 10 39 3.5 C38.2 8 38 12 38.8 16.2 C40.8 15.6 42.8 13 44.5 9.5 C44.6 15 43.8 19.5 42 24 H6 C4.2 19.5 3.4 15 3.5 9.5 C5.2 13 7.2 15.6 9.2 16.2 C10 12 9.8 8 9 3.5 Z";
const BODY = "M8 24 H40 L38.8 35.5 V40.5 A1.5 1.5 0 0 1 37.3 42 H35.3 A1.5 1.5 0 0 1 33.8 40.5 V35.5 H14.2 V40.5 A1.5 1.5 0 0 1 12.7 42 H10.7 A1.5 1.5 0 0 1 9.2 40.5 V35.5 Z";
const WINS = [13, 21.5, 30];
// Glyph and line layers: one long window band (fewer outlines); each window lights in turn inside it.
const win = (x, attrs) => `<rect x="${x}" y="27.5" width="5" height="5" rx="1"${attrs}/>`;
export default {
  name: "rumah-gadang", label: "Rumah gadang", group: "Indonesia", story: "Windows light up one by one", color: C.base, accent: C.roof,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="dt" x="18" y="34" width="2.4" height="7" fill="${C.shade}"/><rect class="dt" x="27.6" y="34" width="2.4" height="7" fill="${C.shade}"/>
  ${solid(BODY, C, 1.2)}
  <rect class="dt" x="9" y="32.8" width="30" height="1.6" fill="${C.shade}"/>
  <rect class="dt" x="9" y="24.6" width="30" height="1.4" fill="${C.light}" opacity=".6"/>
  ${WINS.map((x) => win(x, ` fill="${C.light}"`)).join("")}
  ${WINS.map((x, i) => `<rect data-part="win${i + 1}" x="${x}" y="27.5" width="5" height="5" rx="1" fill="${C.glow}" opacity="0"/>`).join("")}
  ${solid(ROOF, { base: C.roof, shade: C.roofShade }, 1.2)}
  <path class="dt" d="M14 20 C18 21.2 30 21.2 34 20" fill="none" stroke="${C.light}" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" x="13" y="27.5" width="22" height="5" rx="1"/>
  ${WINS.map((x, i) => `<rect data-part="win${i + 1}" class="lit" x="${x}" y="27.5" width="5" height="5" rx="1" opacity="0"/>`).join("")}
  <path class="gap" d="${ROOF}"/><path d="${ROOF}"/>`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" x="13" y="27.5" width="22" height="5" rx="1"/>
  ${WINS.map((x, i) => `<rect data-part="win${i + 1}" class="lit" x="${x}" y="27.5" width="5" height="5" rx="1" opacity="0"/>`).join("")}
  <path class="s ac" d="${ROOF}"/>`,
  parts: { win1: null, win2: null, win3: null },
  motion: [{ verb: "light", sequence: ["win1", "win2", "win3"], fill: true, hold: 600, tone: "none", sfx: "clink" }],
  pen: { 0: [38, 7.4], 1: "M14.3 30 L33.7 30", 5: [24.2, 7.4] },
};
