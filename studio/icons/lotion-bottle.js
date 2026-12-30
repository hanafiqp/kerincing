import { solid, gloss } from "./kit.js";
const C = { base: "#F5B82E", shade: "#C98E0E", light: "#FFF0C2", drop: "#FFD9C7", dropShade: "#F0A98A" };
// A slim pump bottle. The pump head carries its stem and the curved nozzle.
const BODY = "M18 20 H30 A4 4 0 0 1 34 24 V40 A4 4 0 0 1 30 44 H18 A4 4 0 0 1 14 40 V24 A4 4 0 0 1 18 20 Z";
const COLLAR = `<rect x="18.5" y="16" width="11" height="5" rx="1.8"/>`;
const STEM = `<rect x="22.3" y="10" width="3.4" height="7"/>`;
const HEAD = "M18.5 6.5 H31.5 C34.5 6.5 36.2 8 36.2 11 V12.5 H33 V11 C33 10.4 32.6 10 32 10 H18.5 A1.75 1.75 0 0 1 18.5 6.5 Z";
const LABEL = `<rect x="17.5" y="26" width="13" height="12" rx="2.5"/>`;
// The drop hangs from the nozzle tip and stretches down as it leaves.
const DROP = "M34.6 13 C35.8 15.5 36.8 17.2 36.8 18.6 A2.2 2.2 0 0 1 32.4 18.6 C32.4 17.2 33.4 15.5 34.6 13 Z";
const cls = (m, c) => m.replace(/<rect /g, `<rect class="${c}" `);
const paint = (m, fill) => m.replace(/<rect /g, `<rect fill="${fill}" `);
export default {
  name: "lotion-bottle", label: "Lotion bottle", group: "Spa & wellness", story: "Pump presses, a drop of lotion falls", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="drop" d="${DROP}" fill="${C.drop}" stroke="${C.dropShade}" stroke-width=".8" opacity="0"/>
  <g data-part="pump">${paint(STEM, "#E3E0DA")}<path d="${HEAD}" fill="${C.shade}"/></g>
  ${paint(COLLAR, C.shade)}
  ${solid(BODY, C, 1.6)}
  ${paint(LABEL, C.light)}
  <rect class="dt" x="20" y="29.5" width="8" height="1.6" rx=".8" fill="${C.shade}" opacity=".6"/>
  <rect class="dt" x="20" y="33" width="5" height="1.6" rx=".8" fill="${C.shade}" opacity=".6"/>
  <rect class="hl" x="15.8" y="23" width="1.6" height="15" rx=".8" fill="#fff" opacity=".35"/>
</svg>`,
  glyph: `
  <path data-part="drop" d="${DROP}" opacity="0"/>
  <g data-part="pump">${STEM}<path d="${HEAD}"/></g>
  ${COLLAR}
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  ${cls(LABEL, "ko")}
  <rect class="dt" x="20" y="29.5" width="8" height="2" rx="1"/>`,
  line: `
  <path data-part="drop" class="s lt" d="${DROP}" opacity="0"/>
  <g data-part="pump"><path d="M24 11 V16"/><path class="s" d="${HEAD}"/></g>
  ${cls(COLLAR, "s")}
  <path class="s" d="${BODY}"/>
  ${cls(LABEL, "s lt")}
  <path class="dt" d="M20.5 30.5 H27.5"/>`,
  parts: { drop: null, pump: null },
  motion: [
    { verb: "press", part: "pump", depth: 3 },
    { verb: "pour", part: "drop", pivot: [34.6, 13], angle: 0, hold: 420, stream: "drop", delay: 90 },
  ],
  pen: { 2: "M18.06 8.25 L31.82 8.33 Q32.62 8.34 33.31 8.75 Q34.01 9.16 34.25 9.93 L34.78 11.59", 3: "M19.8 18.5 L28.2 18.5", 4: [20, 6.1] },
};
