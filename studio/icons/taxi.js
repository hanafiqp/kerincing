import { solid, gloss } from "./kit.js";
const C = { base: "#FFC21A", shade: "#D99A00", light: "#FFF0BF", tyre: "#3A3A42", glass: "#5A6275", glow: "#FFF7D6", sign: "#3A3A42" };
// Front view: cabin and body are one shape, tyres peek out below.
const BODY = "M15.5 10 H32.5 A2.5 2.5 0 0 1 34.9 11.8 L38 20 H40 A3 3 0 0 1 43 23 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V23 A3 3 0 0 1 8 20 H10 L13.1 11.8 A2.5 2.5 0 0 1 15.5 10 Z";
const SHIELD = "M16.6 13.5 H31.4 A1 1 0 0 1 32.3 14.1 L34.1 18 H13.9 L15.7 14.1 A1 1 0 0 1 16.6 13.5 Z";
const sq = (x, y) => `<rect class="dt" x="${x}" y="${y}" width="2" height="2" fill="${C.sign}"/>`;
export default {
  name: "taxi", label: "Taxi", group: "Transport", story: "Roof sign and headlights blink: for hire", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="33" width="7" height="9" rx="2" fill="${C.tyre}"/>
  <rect x="33" y="33" width="7" height="9" rx="2" fill="${C.tyre}"/>
  <rect x="18" y="4.5" width="12" height="6" rx="1.6" fill="${C.sign}"/>
  <rect data-part="signGlow" x="18" y="4.5" width="12" height="6" rx="1.6" fill="${C.base}" opacity="0"/>
  ${solid(BODY, C, 1.5)}
  <path d="${SHIELD}" fill="${C.glass}"/>
  ${gloss(17.5, 14.6, 7)}
  ${[10, 14, 18, 22, 26, 30, 34].map((x, i) => sq(x + 1, 30 + (i % 2) * 2)).join("")}
  <rect class="dt" x="18" y="24.5" width="12" height="3.2" rx="1.6" fill="${C.shade}"/>
  <circle cx="11.5" cy="26" r="3" fill="${C.light}"/>
  <circle cx="36.5" cy="26" r="3" fill="${C.light}"/>
  <circle data-part="lampL" cx="11.5" cy="26" r="3" fill="${C.glow}" opacity="0"/>
  <circle data-part="lampR" cx="36.5" cy="26" r="3" fill="${C.glow}" opacity="0"/>
</svg>`,
  glyph: `
  <rect x="8" y="33" width="7" height="9" rx="2"/><rect x="33" y="33" width="7" height="9" rx="2"/>
  <rect x="18" y="4.5" width="12" height="6" rx="3"/>
  <rect data-part="signGlow" class="lit" x="20.5" y="6.2" width="7" height="2.4" rx="1.2" opacity="0"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="ko" d="${SHIELD}"/>
  <rect class="ko dt" x="18" y="24.5" width="12" height="3.2" rx="1.6"/>
  ${[10, 14, 18, 22, 26, 30, 34].map((x, i) => `<rect class="ko dt" x="${x + 1}" y="${30 + (i % 2) * 2}" width="2" height="2"/>`).join("")}
  <circle class="ko" cx="11.5" cy="26" r="3"/><circle class="ko" cx="36.5" cy="26" r="3"/>
  <circle data-part="lampL" cx="11.5" cy="26" r="1.6" opacity="0"/>
  <circle data-part="lampR" cx="36.5" cy="26" r="1.6" opacity="0"/>`,
  line: `
  <rect class="s" x="8" y="33" width="7" height="9" rx="3"/><rect class="s" x="33" y="33" width="7" height="9" rx="3"/>
  <rect class="s" x="18" y="4.5" width="12" height="6" rx="3"/>
  <rect data-part="signGlow" class="lit" x="20.5" y="6.5" width="7" height="2" rx="1" opacity="0"/>
  <path class="s" d="${BODY}"/>
  <path class="s lt" d="${SHIELD}"/>
  <path class="dt" d="M19.5 26.5 H28.5"/>
  <circle class="s lt" cx="11.5" cy="26" r="2.6"/><circle class="s lt" cx="36.5" cy="26" r="2.6"/>
  <circle data-part="lampL" class="lit" cx="11.5" cy="26" r="2.6" opacity="0"/>
  <circle data-part="lampR" class="lit" cx="36.5" cy="26" r="2.6" opacity="0"/>`,
  parts: { signGlow: null, lampL: null, lampR: null },
  motion: [{ verb: "light", sfx: "horn", glow: ["signGlow", "lampL", "lampR"], blink: 2, hold: 500, tone: "ping" }],
  pen: { 4: [36.2, 7.4], 5: "M32.8 15.75 L15.2 15.75" },
};
