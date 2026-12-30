import { solid, gloss } from "./kit.js";
const C = { base: "#3BA7F0", shade: "#1F7FC4", light: "#D6EEFF", glow: "#FFD84D", annex: "#6CC0F5" };
// A glass office tower with a slanted roof and a low annex beside it.
// One glass curtain wall; each floor is a band inside it that lights up (bottom to top).
const ANNEX = "M30 22 H39.5 A2.5 2.5 0 0 1 42 24.5 V44 H30 Z";
const TOWER = "M8.5 9.8 L28.6 4.6 A2.5 2.5 0 0 1 31.5 7 V44 H6 V12.3 A2.5 2.5 0 0 1 8.5 9.8 Z";
const GLASS = "M11.7 14.2 L26.5 10.6 A1.2 1.2 0 0 1 28 11.8 V40 H10 V16.4 A2.2 2.2 0 0 1 11.7 14.2 Z";
const FLOORS = [["floor1", 34], ["floor2", 26.5], ["floor3", 19]];
const band = (y, extra = "") => `<rect x="11.5" y="${y}" width="15" height="5" rx="1.4"${extra}/>`;
const AWIN = `x="34" y="27" width="4.5" height="9" rx="1.5"`;
export default {
  name: "office-tower", label: "Office tower", group: "Buildings", story: "Floors light up from the ground to the top", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(ANNEX, { base: C.annex, shade: C.shade }, 1.4)}
  <rect ${AWIN} fill="${C.light}"/>
  ${solid(TOWER, C, 1.4)}
  <path d="${GLASS}" fill="${C.light}"/>
  ${FLOORS.map(([n, y]) => band(y, ` data-part="${n}" fill="${C.glow}" opacity="0"`)).join("")}
  <path class="dt" d="M10 25 H28 M10 32.5 H28 M19 13 V40" stroke="${C.base}" stroke-width="1.4" opacity=".45"/>
</svg>`,
  glyph: `
  <path d="${ANNEX}"/><rect class="ko" ${AWIN}/>
  <path class="gap" d="${TOWER}"/><path d="${TOWER}"/>
  <path class="ko" d="${GLASS}"/>
  <rect x="10" y="24.5" width="18" height="1.6"/><rect x="10" y="32" width="18" height="1.6"/>
  ${FLOORS.map(([n, y]) => `<rect data-part="${n}" x="12.5" y="${y + 1}" width="13" height="3" rx="1.5" opacity="0"/>`).join("")}`,
  line: `
  <path class="s" d="${ANNEX}"/><path class="dt" d="M36 28 V35"/>
  <path class="s" d="${TOWER}"/>
  <path class="s lt" d="${GLASS}"/><path d="M19 13 V39"/>
  ${FLOORS.map(([n, y]) => band(y, ` data-part="${n}" class="lit" opacity="0"`)).join("")}`,
  parts: { floor1: null, floor2: null, floor3: null },
  motion: [{ verb: "light", sequence: ["floor1", "floor2", "floor3"], fill: true, hold: 600, tone: "none", sfx: "typing" }],
  pen: { 2: [27.2, 7.4], 3: [31.4, 6.5] },
};
