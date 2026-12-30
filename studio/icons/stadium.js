import { solid, gloss } from "./kit.js";
const C = { base: "#8CC63F", shade: "#5E9A1E", light: "#EAF7D6", field: "#4CAF50", pole: "#6B8E2E", lamp: "#F2F6EA", glow: "#FFE36B" };
// A stadium bowl seen from the side, its field showing over the rim, with two floodlight towers.
const BOWL = "M4 25 Q24 17 44 25 L42 37 Q24 43 6 37 Z";
const FIELD = `cx="24" cy="25" rx="15" ry="3.6"`;
const STANDS = "M8.4 30.6 Q24 36.4 39.6 30.6 L39 34.4 Q24 40 9 34.4 Z";
const POLES = [7, 38];
const pole = (x, extra = "") => `<rect x="${x}" y="8" width="3" height="18" rx="1"${extra}/>`;
const HEADS = [["lampL", 4.5], ["lampR", 35.5]];
const head = (x, extra = "") => `<rect x="${x}" y="4.5" width="8" height="5.5" rx="1.8"${extra}/>`;
export default {
  name: "stadium", label: "Stadium", group: "Buildings", story: "Floodlights blaze on, the whistle blows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${POLES.map((x) => pole(x, ` fill="${C.pole}"`)).join("")}
  ${HEADS.map(([n, x]) => head(x, ` fill="${C.lamp}"`) + head(x, ` data-part="${n}" fill="${C.glow}" opacity="0"`)).join("")}
  ${solid(BOWL, C, 1.6)}
  <ellipse ${FIELD} fill="${C.field}"/>
  <path d="${STANDS}" fill="${C.light}"/>
  <path class="dt" d="M24 21.4 V28.6" stroke="#fff" stroke-width="1.2" opacity=".7"/>
  ${gloss(9, 26.5, 5)}
</svg>`,
  glyph: `
  ${POLES.map((x) => pole(x)).join("")}
  ${HEADS.map(([n, x]) => head(x) + `<rect data-part="${n}" x="${x + 1.5}" y="6" width="5" height="2.5" rx="1.2" class="ko" opacity="0"/>`).join("")}
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/><ellipse class="ko" ${FIELD}/><path class="ko" d="${STANDS}"/>`,
  line: `
  ${POLES.map((x) => pole(x, ' class="s"')).join("")}
  ${HEADS.map(([n, x]) => head(x, ' class="s lt"') + `<rect data-part="${n}" class="lit" x="${x + 1.2}" y="5.7" width="5.6" height="3.1" rx="1.2" opacity="0"/>`).join("")}
  <path class="s" d="${BOWL}"/><ellipse class="s lt" ${FIELD}/>`,
  parts: { lampL: null, lampR: null },
  motion: [{ verb: "light", glow: ["lampL", "lampR"], flicker: true, hold: 700, tone: "none", sfx: "cheer" }],
  pen: { 0: "M8.5 9.3 L8.5 24.7", 1: "M39.5 9.3 L39.5 24.7", 6: [42.8, 7.1], 7: "M37.7 24.95 L10.3 24.95" },
};
