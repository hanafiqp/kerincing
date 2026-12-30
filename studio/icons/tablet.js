import { solid, gloss } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0E8C7E", light: "#D2F5EF", accent: "#FFC940" };
// Held sideways, so it reads as a tablet, not a phone. App tiles light up one by one as it wakes.
const BODY = "M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z";
const SCREEN = `x="8" y="13" width="32" height="22" rx="2.5"`;
const TILES = [10.5, 20.5, 30.5];
const tiles = (attrs) => TILES.map((x, i) => `<rect data-part="app${i + 1}"${attrs} x="${x}" y="20.5" width="7" height="7" rx="2" opacity="0"/>`).join("");
export default {
  name: "tablet", label: "Tablet", group: "Devices", story: "Wakes up, app tiles pop on", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <rect ${SCREEN} fill="${C.light}"/>
  <circle class="dt" cx="6" cy="24" r=".9" fill="${C.shade}"/>
  ${tiles(` fill="${C.accent}"`)}
  ${gloss(10, 15, 8)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${SCREEN}/><circle class="ko dt" cx="6" cy="24" r=".9"/>
  ${tiles("")}`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/>
  ${tiles(' class="s ac"')}`,
  parts: { app1: null, app2: null, app3: null },
  motion: [{ verb: "light", sfx: "boot", sequence: ["app1", "app2", "app3"], fill: true, hold: 600 }],
  pen: { 0: [39.8, 7.4], 1: 0 },
};
