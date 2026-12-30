import { solid } from "./kit.js";
const C = { base: "#39B8F5", shade: "#1E8CCB", light: "#DDF3FF", tile: "#8ED6FF", cap: "#7C8AA0", capShade: "#5B677B" };
const CX = 24, CY = 26, R = 15;
const BALL = `M${CX - R} ${CY} A${R} ${R} 0 1 0 ${CX + R} ${CY} A${R} ${R} 0 1 0 ${CX - R} ${CY} Z`;
const CAP = `x="20.5" y="7.5" width="7" height="4.5" rx="1.6"`;
// Mirror tile grid: straight seams, two each way, so it reads as square tiles (not a globe).
const ch = (d) => +Math.sqrt(R * R - d * d).toFixed(2); // half chord at distance d from the middle
const GRID = `M${CX - ch(5.5)} 20.5 H${CX + ch(5.5)} M${CX - ch(5.5)} 31.5 H${CX + ch(5.5)} M18.5 ${CY - ch(5.5)} V${CY + ch(5.5)} M29.5 ${CY - ch(5.5)} V${CY + ch(5.5)}`;
// Three tiles catch the light one after another, left to right, so the ball seems to turn.
const TILES = [["fL", 13.5, 26], ["fC", 24, 26], ["fR", 34.5, 26]];
const tile = (x, y) => `x="${x - 2.2}" y="${y - 2.2}" width="4.4" height="4.4" rx="1.2"`;
// Four-point sparkles flung out on both sides.
const spark = (cx, cy, s) => { const k = s * 0.32;
  return `M${cx} ${cy - s} Q${cx + k} ${cy - k} ${cx + s} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + s} Q${cx - k} ${cy + k} ${cx - s} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - s} Z`; };
const SPARKS = [spark(7.5, 11.5, 3.6), spark(40.5, 11.5, 3.6), spark(6.5, 40, 2.8), spark(41.5, 40, 2.8)];
export default {
  name: "disco-ball", label: "Disco ball", group: "Celebration", story: "Ball sways, tiles flash, sparkles fly", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sparkles" opacity="0">${SPARKS.map((d) => `<path d="${d}" fill="${C.tile}"/>`).join("")}</g>
  <g data-part="ball">
    <path d="M24 4 V8" fill="none" stroke="${C.capShade}" stroke-width="2" stroke-linecap="round"/>
    <rect ${CAP} fill="${C.cap}"/>
    ${solid(BALL, C, 1.4)}
    <path d="${GRID}" fill="none" stroke="${C.light}" stroke-opacity=".7" stroke-width="1.6"/>
    <rect class="dt" x="22" y="14" width="4" height="4" rx="1" fill="${C.tile}"/><rect class="dt" x="31" y="33.5" width="4" height="4" rx="1" fill="${C.shade}"/>
    <rect class="dt" x="22" y="34" width="4" height="4" rx="1" fill="${C.shade}" opacity=".6"/>
    <rect class="hl" x="13.5" y="14.5" width="3.6" height="3.6" rx="1" fill="#fff" opacity=".55"/>
    ${TILES.map(([n, x, y]) => `<rect data-part="${n}" ${tile(x, y)} fill="#fff" opacity="0"/>`).join("")}</g>
</svg>`,
  glyph: `
  <g data-part="sparkles" opacity="0">${SPARKS.map((d) => `<path d="${d}"/>`).join("")}</g>
  <g data-part="ball">
    <rect x="23" y="4" width="2" height="4.5" rx="1"/>
    <rect ${CAP}/>
    <path class="gap" d="${BALL}"/><path d="${BALL}"/>
    <path class="ko" d="${GRID.replace(/M([\d.]+) ([\d.]+) H([\d.]+)/g, (m, a, y, b) => `M${a} ${y - 0.8} H${b} V${+y + 0.8} H${a} Z`).replace(/M([\d.]+) ([\d.]+) V([\d.]+)/g, (m, x, a, b) => `M${x - 0.8} ${a} H${+x + 0.8} V${b} H${x - 0.8} Z`)}"/>
    ${TILES.map(([n, x, y]) => `<rect data-part="${n}" class="lit" ${tile(x, y)} opacity="0"/>`).join("")}</g>`,
  line: `
  <g data-part="sparkles" opacity="0">${SPARKS.map((d) => `<path class="s lt" d="${d}"/>`).join("")}</g>
  <g data-part="ball">
    <path d="M24 4 V7.5"/>
    <rect class="s" ${CAP}/>
    <path class="s" d="${BALL}"/>
    <path d="${GRID}"/>
    ${TILES.map(([n, x, y]) => `<rect data-part="${n}" class="s lt" ${tile(x, y)} opacity="0"/>`).join("")}</g>`,
  parts: { sparkles: null, ball: null, fL: "ball", fC: "ball", fR: "ball" },
  motion: [
    { verb: "ring", sfx: "music", part: "ball", pivot: [24, 4], style: "swing", amp: 5, cycles: 2, tone: "none" },
    { verb: "light", sequence: ["fL", "fC", "fR"], rays: "sparkles", hold: 350, tone: "ping" },
  ],
  pen: { 8: "M12.64 26 L14.36 26 M13.5 26.86 L13.5 25.14", 9: "M23.14 26 L24.86 26 M24 25.14 L24 26.86", 10: "M33.64 26 L35.36 26 M34.5 25.14 L34.5 26.86" },
};
