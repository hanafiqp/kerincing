import { solid, gloss } from "./kit.js";
const C = { base: "#FF9233", shade: "#D96A12", light: "#FFE6CC", note: "#3FA9F5" };
// Alto sax: mouthpiece and curved neck at top left, the body tube down, a U-bend at the bottom
// and the bell turned up on the right. The keys press, the sax honks and sways like its player.
const SAX = "M5.5 2.5 H11 C17 2.5 23.5 5.5 23.5 11.5 L23 31 C23 34 24.3 35.5 26.2 35.5 C28.2 35.5 29.5 34 29.9 31 L30.6 26 C30.9 23.5 30.4 22 29 20.5 H44.5 C44.5 24.5 42 27 39 28 L38.3 33 C37.8 40 33 44 26 44 C19 44 14.2 40 14.3 33 L15.5 13 C15.6 10 13.8 8.2 10.5 8.2 H5.5 A2.85 2.85 0 0 1 5.5 2.5 Z";
const MOUTH = "M5.5 2.5 H8.5 V8.2 H5.5 A2.85 2.85 0 0 1 5.5 2.5 Z";
const RIM = `cx="36.75" cy="20.5" rx="7.75" ry="2.8"`;
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(35, 2);
const KEYS = [[19.4, 17], [19, 23.5], [18.7, 30]];
export default {
  name: "saxophone", label: "Saxophone", group: "Music", story: "Keys press, the sax honks and sways", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="sax">
    ${solid(SAX, C, 1.4)}
    <path d="${MOUTH}" fill="${C.shade}"/>
    <ellipse ${RIM} fill="${C.light}"/><ellipse cx="36.75" cy="20.8" rx="5" ry="1.5" fill="${C.shade}" opacity=".7"/>
    <path class="dt" d="M15.2 26 H22.6" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="M18 34 C18.5 38 21 40.5 24.5 41" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
    <g data-part="keys">${KEYS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9" fill="${C.light}"/>`).join("")}</g></g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="sax"><path d="${SAX}"/><rect class="ko" x="8.5" y="3.4" width="1.4" height="3.8"/>
    <ellipse class="ko" cx="36.75" cy="20.8" rx="5.4" ry="1.6"/>
    <g data-part="keys">${KEYS.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="1.6"/>`).join("")}</g></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="sax"><path class="s" d="${SAX}"/><path d="M8.5 3.4 V7.3"/>
    <ellipse class="s lt" ${RIM}/>
    <g data-part="keys">${KEYS.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1"/>`).join("")}</g></g>`,
  parts: { note: null, sax: null, keys: "sax" },
  motion: [
    { verb: "press", sfx: "reed", part: "keys", depth: 1, hold: 420, glow: "note" },
    { verb: "ring", part: "sax", pivot: [24, 43], style: "swing", amp: 5, cycles: 2, tone: "none" },
  ],
  pen: { 1: [93.2, 7.4], 3: "M43.2 20.45 L30.3 20.45" },
};
