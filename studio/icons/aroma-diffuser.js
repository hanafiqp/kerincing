import { solid, gloss } from "./kit.js";
const C = { base: "#D16BD8", shade: "#A443AD", light: "#F7DDF8", mist: "#C9B8FF", glow: "#FFE45C" };
// A teardrop on a wide wooden foot. A thread of mist always curls from the top hole; on play the light
// strip glows and more mist puffs out.
const DOME = "M22 13 H26 C28.5 17 37.5 23 37.5 31 C37.5 34.5 36 37 33 37 H15 C12 37 10.5 34.5 10.5 31 C10.5 23 19.5 17 22 13 Z";
const FOOT = "M9.5 35 H38.5 A3.5 3.5 0 0 1 42 38.5 V40 A3.5 3.5 0 0 1 38.5 43.5 H9.5 A3.5 3.5 0 0 1 6 40 V38.5 A3.5 3.5 0 0 1 9.5 35 Z";
const CAP = `<rect x="20" y="10.5" width="8" height="4.5" rx="2"/>`;
const STRIP = `<rect x="11" y="37.8" width="26" height="3" rx="1.5"/>`;
// Mist curls: cubic curves [x0,y0, c1x,c1y, c2x,c2y, x1,y1]. A line in the color and line drawings,
// a filled ribbon (the curve shifted 1.2 left and right) in the glyph.
const curl = ([a, b, c, d, e, f, g, h]) => `M${a} ${b} C${c} ${d} ${e} ${f} ${g} ${h}`;
const ribbon = ([a, b, c, d, e, f, g, h], w = 1.2) =>
  `M${a - w} ${b} C${c - w} ${d} ${e - w} ${f} ${g - w} ${h} A${w} ${w} 0 0 1 ${g + w} ${h} C${e + w} ${f} ${c + w} ${d} ${a + w} ${b} A${w} ${w} 0 0 1 ${a - w} ${b} Z`;
const WISPS = [[20.5, 9, 18.5, 7, 19.5, 5, 16.5, 3.5], [27.5, 9, 29.5, 7, 28.5, 5, 31.5, 3.5]];
const THREAD = [24, 9.5, 22.3, 7.5, 25.7, 5.5, 24, 3];
const cls = (m, c) => m.replace(/<rect /g, `<rect class="${c}" `);
const paint = (m, fill) => m.replace(/<rect /g, `<rect fill="${fill}" `);
export default {
  name: "aroma-diffuser", label: "Aroma diffuser", group: "Spa & wellness", story: "Light glows, scented mist curls up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="mist" opacity="0"><g data-part="puffs" fill="none" stroke="${C.mist}" stroke-width="2.4" stroke-linecap="round">
    ${WISPS.map((w) => `<path d="${curl(w)}"/>`).join("")}</g></g>
  <path d="${curl(THREAD)}" fill="none" stroke="${C.mist}" stroke-width="2.4" stroke-linecap="round"/>
  ${paint(CAP, C.shade)}
  ${solid(DOME, C, 1.4)}
  <path class="dt" d="M14 31 C14.5 26.5 17 22.5 20 19.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
  ${solid(FOOT, { base: C.shade, shade: "#7E2E86" }, 1.4)}
  ${paint(STRIP, C.light)}
  <rect data-part="lamp" x="11" y="37.8" width="26" height="3" rx="1.5" fill="${C.glow}" opacity="0"/>
</svg>`,
  glyph: `
  <g data-part="mist" opacity="0"><g data-part="puffs">${WISPS.map((w) => `<path d="${ribbon(w)}"/>`).join("")}</g></g>
  <path d="${ribbon(THREAD)}"/>
  ${CAP}
  <path class="gap" d="${DOME}"/><path d="${DOME}"/>
  <path class="gap" d="${FOOT}"/><path d="${FOOT}"/>
  ${cls(STRIP, "ko")}
  <rect data-part="lamp" class="lit" x="11" y="37.8" width="26" height="3" rx="1.5" opacity="0"/>`,
  line: `
  <g data-part="mist" opacity="0"><g data-part="puffs">${WISPS.map((w) => `<path d="${curl(w)}"/>`).join("")}</g></g>
  <path d="${curl(THREAD)}"/>
  ${cls(CAP, "s")}
  <path class="s" d="${DOME}"/>
  <path class="s" d="${FOOT}"/>
  <path d="M13 39.25 H35"/>
  <rect data-part="lamp" class="lit" x="12" y="38" width="24" height="2.5" rx="1.25" opacity="0"/>`,
  parts: { mist: null, puffs: "mist", lamp: null },
  motion: [{ verb: "light", glow: ["lamp", "mist"], rays: "puffs", hold: 900, tone: "hum" }],
  pen: { 4: [13.4, 6.2], 5: [14.6, 6.2] },
};
