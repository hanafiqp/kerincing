import { solid, gloss } from "./kit.js";
const C = { base: "#4FD1A5", shade: "#2FA57E", light: "#D9F7EC" };
const W = { base: "#F2B56B", shade: "#C98A3E" }; // waffle cone
// One big mint scoop with a drippy rim, sitting in a waffle cone.
const SCOOP = "M11 24 C9.5 14.5 15.5 7 24 7 C32.5 7 38.5 14.5 37 24 Q34.5 27.5 32 25 Q29 28.5 26 25.5 Q23 29 20 25.5 Q17 28.5 14 25 Q12.5 26.5 11 24 Z";
const CONE = "M13 23 H35 L25.6 42.6 A1.8 1.8 0 0 1 22.4 42.6 Z";
const CHIPS = [[18, 15], [28, 13], [31, 20], [21, 21]];
export default {
  name: "ice-cream", label: "Ice cream", group: "Food", story: "Scoop wobbles on the cone, boing", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CONE, W, 0)}
  <path class="dt" d="M17 27 L27 38 M22 26 L30 34 M31 27 L21 38 M26 26 L18 34" fill="none" stroke="${W.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="scoop">${solid(SCOOP, C, 1.4)}
    ${CHIPS.map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r="1.3" fill="#6B3E26"/>`).join("")}
    ${gloss(14, 15, 5)}</g>
</svg>`,
  glyph: `
  <path d="${CONE}"/>
  <path class="ko dt" d="M18.2 28.6 L26 37.2 L27 36 L19.2 27.4 Z M29.8 28.6 L22 37.2 L21 36 L28.8 27.4 Z"/>
  <g data-part="scoop"><path class="gap" d="${SCOOP}"/><path d="${SCOOP}"/>
    ${CHIPS.map(([x, y]) => `<circle class="ko dt" cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>`,
  line: `
  <path class="s lt" d="${CONE}"/>
  <path class="dt" d="M19 29 L26 37 M29 29 L22 37"/>
  <g data-part="scoop"><path class="s" d="${SCOOP}"/>
    ${CHIPS.slice(0, 3).map(([x, y]) => `<circle class="dot dt" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>`,
  parts: { scoop: null },
  motion: [{ verb: "ring", sfx: "boing", part: "scoop", pivot: [24, 26], style: "swing", amp: 10, cycles: 2, tone: "none" }],
  pen: { 0: [30.8, 6.2], 2: [32.6, 6.2] },
};
