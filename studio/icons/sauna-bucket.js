import { solid, gloss } from "./kit.js";
const C = { base: "#E8913A", shade: "#B86A1F", light: "#FFE1BC", stone: "#8C9BB4", stoneShade: "#66758E", water: "#3FA9F5", steam: "#AFC0D6" };
// A wooden bucket with two hoops. The ladle rests on its right rim, cup out over the hot stones.
const BUCKET = "M7 22 H25 A2 2 0 0 1 27 24.2 L25 40.5 A3 3 0 0 1 22 43 H10 A3 3 0 0 1 7 40.5 L5 24.2 A2 2 0 0 1 7 22 Z";
const BOWL = "M27.5 20.5 H38.5 A5.5 4.5 0 0 1 27.5 20.5 Z";
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
const STONE_B = oval(37, 40.5, 7, 3.5), STONE_T = oval(34.5, 36.2, 4.5, 2.8);
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
const WISPS = [[33, 32.5, 6, 1.6], [39, 32.5, 6.5, 1.8]];
// Where the cup's lip ends up once the ladle tips 30 degrees round the rim.
const STREAM = [37.8, 28.6, 38.3, 33];
export default {
  name: "sauna-bucket", label: "Sauna bucket", group: "Spa & wellness", story: "Ladle tips water on stones, steam rises", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0"><g data-part="puffs" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    ${WISPS.map(([x, y, h, a]) => `<path d="${wispL(x, y, h, a)}"/>`).join("")}</g></g>
  ${solid(STONE_B, { base: C.stone, shade: C.stoneShade }, 1.2)}${solid(STONE_T, { base: C.stone, shade: C.stoneShade }, 1.2)}
  <path data-part="stream" d="M${STREAM[0]} ${STREAM[1]} L${STREAM[2]} ${STREAM[3]}" fill="none" stroke="${C.water}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="2 2.2" opacity="0"/>
  ${solid(BUCKET, C, 1.6)}
  <rect x="5.6" y="27" width="20.8" height="2.6" rx="1.2" fill="${C.shade}"/>
  <rect x="6.6" y="36" width="18.8" height="2.6" rx="1.2" fill="${C.shade}"/>
  <path class="dt" d="M11.5 23 V26.5 M16 23 V26.5 M20.5 23 V26.5 M11.8 30.5 V35 M16 30.5 V35 M20.2 30.5 V35" fill="none" stroke="${C.shade}" stroke-width="1" opacity=".5"/>
  <g data-part="ladle">
    <path d="M10 15 L28 21.6" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"/>
    ${solid(BOWL, C, 1.2)}</g>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><g data-part="puffs">${WISPS.map(([x, y, h, a]) => `<path d="${wispG(x, y, h, a)}"/>`).join("")}</g></g>
  <path d="${STONE_B}"/><path class="gap" d="${STONE_T}"/><path d="${STONE_T}"/>
  <g data-part="stream" opacity="0">${bar(37.8, 28.6, 38, 30.2, 2)}${bar(38.15, 31.6, 38.3, 33, 2)}</g>
  <path d="${BUCKET}"/>
  <rect class="ko" x="5.6" y="27.4" width="20.8" height="1.8"/><rect class="ko" x="6.6" y="36.4" width="18.8" height="1.8"/>
  <g data-part="ladle">${bar(10, 15, 28, 21.6, 2.6).replace("<path ", '<path class="gap" ')}${bar(10, 15, 28, 21.6, 2.6)}<path class="gap" d="${BOWL}"/><path d="${BOWL}"/></g>`,
  line: `
  <g data-part="steam" opacity="0"><g data-part="puffs">${WISPS.map(([x, y, h, a]) => `<path d="${wispL(x, y, h, a)}"/>`).join("")}</g></g>
  <path class="s" d="${STONE_B}"/><path class="s" d="${STONE_T}"/>
  <path data-part="stream" class="liq" d="M${STREAM[0]} ${STREAM[1]} L${STREAM[2]} ${STREAM[3]}" stroke-dasharray="2 2.2" opacity="0"/>
  <path class="s" d="${BUCKET}"/>
  <path d="M6 28.3 H26 M7.1 37.3 H24.9"/>
  <g data-part="ladle"><path d="M10 15 L27.5 21.4"/><path class="s" d="${BOWL}"/></g>`,
  parts: { steam: null, puffs: "steam", stream: null, ladle: null },
  motion: [
    { verb: "pour", sfx: "sizzle", part: "ladle", pivot: [25.5, 22], angle: 30, hold: 480, stream: "stream" },
    { verb: "light", glow: "steam", rays: "puffs", hold: 600, tone: "none", delay: 620 },
  ],
  pen: { 2: "M31.39 39.77 L34.2 40.13 Q37 40.5 39.8 40.13 L42.61 39.77", 5: [4.4, 6.2] },
};
