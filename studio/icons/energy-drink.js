import { solid, gloss } from "./kit.js";
const C = { base: "#6E5BFF", shade: "#4A38D6", light: "#E6E2FF", bolt: "#FFE14D", lid: "#E4E8EE", lidShade: "#A9B2C0" };
// A tall slim energy-drink can seen a little from above, so its round lid and pull tab show.
// The tab cracks up from its rivet, the can hisses and fizz sprays out of the opening.
const CAN = "M16 9.5 A8 2.6 0 0 0 32 9.5 V41.4 A8 2.6 0 0 1 16 41.4 Z";
const LID = "M16 9.5 A8 2.6 0 0 1 32 9.5 A8 2.6 0 0 1 16 9.5 Z";
const TAB = "M20.5 8.2 H26 A1.5 1.5 0 0 1 26 11.2 H20.5 A1.5 1.5 0 0 1 20.5 8.2 Z";
const BOLT = "M26.5 17 L18.8 29 H23.6 L21.2 38.5 L29.6 25.6 H24.6 L27.6 17 Z";
const FIZZ = [[14.5, 5.5, 1.8], [19, 2, 1.5], [12, 1.5, 1.3]];
export default {
  name: "energy-drink", label: "Energy drink", group: "Drinks", story: "Tab cracks open, fizz hisses out", color: C.base, accent: C.bolt,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="fizz" opacity="0">${FIZZ.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}"/>`).join("")}</g>
  ${solid(CAN, C, 1.4)}
  <path d="${LID}" fill="${C.lid}"/>
  <rect class="dt" x="16" y="13.5" width="16" height="1.6" fill="${C.shade}"/>
  <path d="${BOLT}" fill="${C.bolt}" stroke="${C.bolt}" stroke-width="1" stroke-linejoin="round"/>
  <rect class="hl" x="18.5" y="18" width="2" height="7" rx="1" fill="#fff" opacity=".4"/>
  <g data-part="tab"><path d="${TAB}" fill="${C.lidShade}"/></g>
</svg>`,
  glyph: `
  <g data-part="fizz" opacity="0">${FIZZ.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <path d="${CAN}"/>
  <path class="ko" d="M17.2 9.5 A6.8 1.8 0 0 1 30.8 9.5 A6.8 1.8 0 0 1 17.2 9.5 Z"/>
  <path class="ko" d="${BOLT}"/>
  <g data-part="tab"><path d="${TAB}"/></g>`,
  line: `
  <g data-part="fizz" opacity="0">${FIZZ.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>
  <path class="s" d="${CAN}"/>
  <path class="s lt" d="${LID}"/>
  <path class="s ac" d="${BOLT}"/>
  <g data-part="tab"><path class="s" d="${TAB}"/></g>`,
  parts: { fizz: null, tab: null },
  motion: [
    { verb: "open", sfx: "steam", part: "tab", hinge: [26.5, 9.7], angle: -40, hold: 500, material: "hard" },
    { verb: "light", glow: "fizz", hold: 450, tone: "none", delay: 120 },
  ],
  pen: { 3: [22.4, 7], 4: "M17.3 9.53 L30.7 9.53", 6: "M20.3 9.7 L26.2 9.7" },
};
