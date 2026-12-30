import { solid, gloss } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0C8577", light: "#FBFAF4", ink: "#24304D", laser: "#FF3B4A" };
// Price sticker with a barcode window; a red scanner line sweeps down over the bars, then the window flashes.
const LABEL = "M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z";
const WIN = { x: 8, y: 13, w: 32, h: 18.5 };
const BARS = [[10.5, 3.2], [16.7, 2.4], [22.1, 4.2], [29.3, 2.4], [34.7, 3]];
const THIN = [[14.6, 1], [20.1, 1], [27.3, 1], [32.7, 1]].map(([x]) => x + 0.5);
const barPath = BARS.map(([x, w]) => `M${x} 15.5 h${w} v13.5 h-${w} Z`).join(" ");
export default {
  name: "barcode", label: "Barcode", group: "Shopping", story: "Red scan line sweeps down, beep", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LABEL, C, 1.6)}
  <rect x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" rx="2" fill="${C.light}"/>
  <path d="${barPath}" fill="${C.ink}"/>
  ${THIN.map((x) => `<rect class="dt" x="${x - 0.4}" y="15.5" width=".8" height="13.5" fill="${C.ink}"/>`).join("")}
  <rect class="dt" x="11" y="34" width="9" height="1.8" rx=".9" fill="${C.light}" opacity=".8"/><rect class="dt" x="23" y="34" width="14" height="1.8" rx=".9" fill="${C.light}" opacity=".8"/>
  <rect data-part="flash" x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" rx="2" fill="#fff" opacity="0"/>
  <g data-part="laser"><rect class="hl" x="3" y="15.8" width="42" height="4.4" rx="2.2" fill="${C.laser}" opacity=".25"/>
    <rect x="3" y="17" width="42" height="2" rx="1" fill="${C.laser}"/></g>
  ${gloss(10, 10.6, 10)}
</svg>`,
  glyph: `
  <path d="${LABEL}"/>
  <rect class="ko" x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" rx="2"/>
  <path d="${barPath}"/>
  <rect class="ko dt" x="11" y="34" width="26" height="1.8" rx=".9"/>
  <rect data-part="flash" class="lit" x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" rx="2" opacity="0"/>
  <g data-part="laser"><rect class="gap" x="3" y="16.8" width="42" height="2.4" rx="1.2"/><rect x="3" y="16.8" width="42" height="2.4" rx="1.2"/></g>`,
  line: `
  <path class="s" d="${LABEL}"/>
  <rect class="s lt" x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" rx="2.5"/>
  <path d="M13 16.5 V28 M19 16.5 V28 M25 16.5 V28 M32 16.5 V28"/>
  <rect data-part="flash" class="lit" x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}" rx="2.5" opacity="0"/>
  <g data-part="laser"><rect class="lit" x="2.5" y="16.5" width="43" height="3" rx="1.5"/></g>`,
  parts: { flash: null, laser: null },
  motion: [
    { verb: "slide", part: "laser", by: [0, 10], hold: 120, material: "none" },
    { verb: "light", sfx: "beep", glow: "flash", hold: 160, delay: 300, tone: "none" },
  ],
  pen: { 0: [20.6, 7.4] },
};
