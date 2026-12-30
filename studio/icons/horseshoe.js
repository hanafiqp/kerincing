import { solid, gloss } from "./kit.js";
const C = { base: "#6F8FC2", shade: "#4D6C9E", light: "#DCE6F5", nail: "#FFF1D6", nailShade: "#E3CFA8", star: "#FFD65C" };
// Lucky horseshoe nailed up through its toe: a wide iron shoe whose heels curve back in, with nail holes.
// It swings on its nail and clinks, then a lucky glint sparkles.
const SHOE = "M12.4 42.6 C8 37 5 29.5 5 22 A19 18 0 0 1 43 22 C43 29.5 40 37 35.6 42.6 A2 2 0 0 1 33 43 L28.6 40.2 A2 2 0 0 1 28 37.4 C31 33 33 28.5 33 23 A9 9 0 0 0 15 23 C15 28.5 17 33 20 37.4 A2 2 0 0 1 19.4 40.2 L15 43 A2 2 0 0 1 12.4 42.6 Z";
const STAR = "M42 1.8 L43.2 4.8 L46.2 6 L43.2 7.2 L42 10.2 L40.8 7.2 L37.8 6 L40.8 4.8 Z";
const holes = [[13.4, 13], [34.6, 13], [10, 23.5], [38, 23.5], [14, 34.2], [34, 34.2]];
export default {
  name: "horseshoe", label: "Horseshoe", group: "Pets & farm", story: "Horseshoe swings on its nail, clinks, glints", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shoe">${solid(SHOE, C, 1.4)}
    ${holes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${C.shade}"/>`).join("")}
    ${gloss(28, 6.8, 5)}</g>
  <circle class="sh" cx="24" cy="10" r="2.6" fill="${C.shade}"/><circle cx="24" cy="9" r="2.6" fill="${C.nail}"/>
  <path data-part="glint" d="${STAR}" fill="${C.star}" opacity="0"/>
</svg>`,
  glyph: `
  <g data-part="shoe"><path d="${SHOE}"/>
    ${holes.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="1.7"/>`).join("")}</g>
  <circle class="gap" cx="24" cy="9" r="2"/><circle cx="24" cy="9" r="2"/>
  <path data-part="glint" class="lit" d="${STAR}" opacity="0"/>`,
  line: `
  <g data-part="shoe"><path class="s" d="${SHOE}"/>
    ${holes.slice(2).map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.2"/>`).join("")}</g>
  <circle class="s lt" cx="24" cy="9" r="2.6"/>
  <path data-part="glint" class="lit" d="${STAR}" opacity="0"/>`,
  parts: { shoe: null, glint: null },
  face: { part: "shoe", x: 24, y: 9, s: 1.5 },
  motion: [
    { verb: "ring", sfx: "clink", part: "shoe", pivot: [24, 9], style: "swing", amp: 12, cycles: 2, tone: "none" },
    { verb: "light", sfx: "sparkle", glow: "glint", blink: 1, hold: 220, tone: "none", delay: 520 },
  ],
  pen: { 0: "M16.47 40.64 L14.12 36.6 Q12.71 34.18 11.76 31.54 Q10.82 28.91 10.43 26.13 L10.31 25.31 Q10.02 23.22 10.25 21.13 Q10.47 19.04 11.36 17.13 L11.42 17 Q12.35 15.01 13.88 13.42 Q15.42 11.84 17.37 10.82 L17.5 10.75 Q19.48 9.72 21.68 9.36 Q23.89 9 26.1 9.33 Q28.31 9.66 30.31 10.66 L30.44 10.72 Q32.41 11.71 33.97 13.27 Q35.53 14.84 36.49 16.82 L36.51 16.86 Q37.47 18.84 37.73 21.03 Q37.98 23.22 37.67 25.4 L37.57 26.13 Q37.18 28.91 36.24 31.54 Q35.29 34.18 33.88 36.6 L31.53 40.64" },
};
