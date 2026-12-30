import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98600", light: "#FFF4D6", foam: "#FFFBF0", foamShade: "#EADFC4" };
// Beer mug: a full glass with a handle and a foam head that swells over the rim.
const MUG = "M10 15 H32 V39 A4 4 0 0 1 28 43 H14 A4 4 0 0 1 10 39 Z";
const HANDLE = "M32 20.5 H35.5 A5 5 0 0 1 40.5 25.5 V29.5 A5 5 0 0 1 35.5 34.5 H32";
const FOAM = "M8.5 18.5 A4.5 4.5 0 0 1 11.5 10.5 A5.5 5.5 0 0 1 21 7.5 A5.5 5.5 0 0 1 30.5 9.5 A5 5 0 0 1 33.5 18.5 Z";
const BUBBLES = [[17, 31, 1.7], [24.5, 26, 1.5]];
export default {
  name: "beer-mug", label: "Beer mug", group: "Restaurant & bar", story: "Foam swells twice, bubbles fizz", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="4" stroke-linecap="round" transform="translate(0 1.5)"/><path d="${HANDLE}" fill="none" stroke="${C.base}" stroke-width="4" stroke-linecap="round"/>
  ${solid(MUG, C, 1.6)}
  <rect class="hl" x="13" y="21" width="2" height="16" rx="1" fill="#fff" opacity=".4"/>
  <rect class="dt" x="20" y="21" width="2" height="16" rx="1" fill="${C.shade}" opacity=".5"/>
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}"/>`).join("")}</g>
  <g data-part="foam">${solid(FOAM, { base: C.foam, shade: C.foamShade }, 1.2)}</g>
</svg>`,
  glyph: `
  <path d="M32 18.5 H35.5 A7 7 0 0 1 42.5 25.5 V29.5 A7 7 0 0 1 35.5 36.5 H32 V32.5 H35.5 A3 3 0 0 0 38.5 29.5 V25.5 A3 3 0 0 0 35.5 22.5 H32 Z"/>
  <path d="${MUG}"/>
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle class="ko" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <g data-part="foam"><path class="gap" d="${FOAM}"/><path d="${FOAM}"/></g>`,
  line: `
  <path d="${HANDLE}"/>
  <path class="s" d="${MUG}"/>
  <g data-part="bubbles" opacity="0">${BUBBLES.map(([x, y]) => `<circle class="s lt" cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
  <g data-part="foam"><path class="s lt" d="${FOAM}"/></g>`,
  parts: { bubbles: null, foam: null },
  motion: [
    { verb: "pop", sfx: "bubble", part: "foam", scale: 1.16, beats: 2, gap: 100, origin: "50% 100%" },
    { verb: "light", glow: "bubbles", hold: 500, tone: "none" },
  ],
  pen: { 1: [53.6, 6.8], 4: [57.2, 6.2] },
};
