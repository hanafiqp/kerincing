import { solid, gloss } from "./kit.js";
const C = { base: "#4D9DF0", shade: "#2A74C4", light: "#DCEBFF", cabinet: "#F4F7FB", cabinetShade: "#C9D3E0", tap: "#2A74C4", cup: "#FFFFFF", cupShade: "#D5DEE8" };
// Office water cooler: a big blue bottle upside down on a white cabinet. The tap on the front
// is pressed, water runs into a paper cup on the drip tray, and the bottle glugs (bubbles rise).
// The tap is two groups: the outer one carries the pour, the inner lever takes the press,
// so the two motions do not override each other.
const BOTTLE = "M18 3 H30 A4 4 0 0 1 34 7 V15 A4 4 0 0 1 30 19 H18 A4 4 0 0 1 14 15 V7 A4 4 0 0 1 18 3 Z";
const NECK = `x="20.5" y="17" width="7" height="5"`;
const CAB = "M15 21 H33 A3 3 0 0 1 36 24 V41 A3 3 0 0 1 33 44 H15 A3 3 0 0 1 12 41 V24 A3 3 0 0 1 15 21 Z";
const LEVER = `x="20.5" y="24.5" width="7" height="4.5" rx="1.5"`;
const CUP = "M19 31.5 H29 L27.8 39.5 H20.2 Z";
const WATER = "M19.5 35 H28.5 L27.8 39.5 H20.2 Z";
const BUBBLES = [[20, 13.5, 2], [27, 9, 1.6]];
export default {
  name: "water-cooler", label: "Water cooler", group: "Drinks", story: "Tap pressed, cup fills, bottle glugs", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${NECK} fill="${C.shade}"/>
  ${solid(BOTTLE, C, 1.4)}
  <rect class="hl" x="17" y="6" width="2" height="7" rx="1" fill="#fff" opacity=".45"/>
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}"/>`).join("")}</g>
  ${solid(CAB, { base: C.cabinet, shade: C.cabinetShade }, 1.6)}
  <rect x="16.5" y="39.5" width="15" height="2" rx="1" fill="${C.cabinetShade}"/>
  <rect data-part="stream" x="23.1" y="29" width="1.8" height="7" rx=".9" fill="${C.base}" opacity="0"/>
  <path d="${CUP}" fill="${C.cup}" stroke="${C.cupShade}" stroke-width="1.6" stroke-linejoin="round"/>
  <path data-part="water" d="${WATER}" fill="${C.base}"/>
  <g data-part="tap"><g data-part="lever"><rect ${LEVER} fill="${C.tap}"/></g></g>
</svg>`,
  glyph: `
  <rect ${NECK}/>
  <path class="gap" d="${BOTTLE}"/><path d="${BOTTLE}"/>
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle class="ko" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <path class="gap" d="${CAB}"/><path d="${CAB}"/>
  <path class="ko" d="${CUP}"/>
  <rect data-part="stream" x="23" y="29" width="2" height="7" rx="1" opacity="0"/>
  <path data-part="water" d="M20.4 35.8 H27.6 L27 38.5 H21 Z"/>
  <g data-part="tap"><g data-part="lever"><rect class="gap" ${LEVER}/><rect ${LEVER}/></g></g>`,
  line: `
  <rect class="s" ${NECK}/>
  <path class="s" d="${BOTTLE}"/>
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y]) => `<circle class="s lt" cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
  <path class="s lt" d="${CAB}"/>
  <path data-part="stream" class="liq" d="M24 30 V34.5" opacity="0"/>
  <path class="s lt" d="${CUP}"/>
  <path data-part="water" class="s" d="${WATER}"/>
  <g data-part="tap"><g data-part="lever"><rect class="s" ${LEVER}/></g></g>`,
  parts: { bubbles: null, stream: null, water: null, tap: null, lever: "tap" },
  motion: [
    { verb: "press", sfx: "none", part: "lever", depth: 1.2 },
    { verb: "pour", part: "tap", pivot: [24, 27], angle: 0, stream: "stream", fill: "water", hold: 800, delay: 120 },
    { verb: "light", sfx: "bubble", glow: "bubbles", hold: 520, tone: "none", delay: 420 },
  ],
  pen: { 1: [18.8, 5.6], 4: [24.2, 6.4] },
};
