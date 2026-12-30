import { solid } from "./kit.js";
const C = { base: "#FF6F61", shade: "#D94C40", light: "#FFD3CD", bulb: "#FFF1C2", glow: "#FFD54A", beam: "#FFE58A" };
const BASE = "M10 38 H22 A4 4 0 0 1 26 42 V43 H6 V42 A4 4 0 0 1 10 38 Z";
// Shade points down-right; its mouth runs from (31.5,29.5) to (44,25).
const HEAD = "M29.5 14 A3.5 3.5 0 0 1 35 10.5 L43.2 23.6 A1.5 1.5 0 0 1 42.4 25.8 L33 29.3 A1.5 1.5 0 0 1 31.1 28.3 Z";
const BULB = "M34.46 28.44 A3.5 3.5 0 0 0 41.04 26.06 Z";
// Line layer: the shade a little bigger (scaled 1.12 round the middle of its mouth, so it hides more of the arm)
// and a bigger cream bulb under it: more color and light area, less navy in fun.
const HEAD_L = "M28.51 12.41 A3.92 3.92 0 0 1 34.67 8.49 L43.85 23.16 A1.68 1.68 0 0 1 42.96 25.63 L32.43 29.55 A1.68 1.68 0 0 1 30.3 28.43 Z";
const BULB_L = "M33.52 28.77 A4.5 4.5 0 0 0 41.98 25.73 Z";
// Glyph has no strokes: a line becomes a filled capsule from (x1,y1) to (x2,y2).
const cap = (x1, y1, x2, y2, w = 2.4) => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, l = Math.hypot(x2 - x1, y2 - y1), f = (v) => +v.toFixed(2);
  return `<rect x="${f(x1 - w / 2)}" y="${f(y1 - w / 2)}" width="${f(l + w)}" height="${w}" rx="${w / 2}" transform="rotate(${f(a)} ${f(x1)} ${f(y1)})"/>`;
};
export default {
  name: "desk-lamp", label: "Desk lamp", group: "Room", story: "Switch clicks, lamp lights the desk", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="beam" d="M31.5 29.5 L43.5 25 L44 43 H27.5 Z" fill="${C.beam}" fill-opacity=".6" opacity="0"/>
  <rect data-part="switch" x="16.5" y="35.4" width="5" height="3" rx="1.2" fill="${C.shade}"/>
  ${solid(BASE, C, 1.2)}
  <path d="M12.5 38.5 L20 19 L31.5 14.5" fill="none" stroke="${C.base}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="20" cy="19" r="2.6" fill="${C.shade}"/>
  <path d="${BULB}" fill="${C.bulb}"/>
  <path data-part="bulbGlow" d="${BULB}" fill="${C.glow}" opacity="0"/>
  ${solid(HEAD, C, 1.2)}
  <path class="hl" d="M32 13.5 L36 20" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="beam" opacity="0">${cap(39.95, 33.37, 40.97, 36.19)}${cap(36.6, 33.65, 36.07, 36.61)}${cap(42.72, 31.44, 43.6, 32.2)}</g>
  <rect data-part="switch" x="16.5" y="35.4" width="5" height="3" rx="1.2"/>
  <path d="${BASE}"/>${cap(12.5, 38.5, 20, 19, 3.2)}${cap(20, 19, 31.5, 14.5, 3.2)}
  <circle class="ko dt" cx="20" cy="19" r="1.1"/>
  <path data-part="bulbGlow" d="${BULB}" opacity="0"/>
  <path d="${HEAD}"/>`,
  line: `
  <g data-part="beam" opacity="0"><path d="M39.95 33.37 L40.97 36.19 M36.6 33.65 L36.07 36.61 M42.72 31.44 L43.6 32.2"/></g>
  <rect data-part="switch" class="s" x="16.5" y="35" width="5" height="3.5" rx="1.75"/>
  <path class="s" d="${BASE}"/>
  <path d="M12.5 38.5 L20 19 L31.5 14.5"/>
  <path class="s lt" d="${BULB_L}"/><path data-part="bulbGlow" class="s lt" d="${BULB_L}" opacity="0"/>
  <path class="s" d="${HEAD_L}"/>`,
  parts: { beam: null, switch: null, bulbGlow: null },
  motion: [{ verb: "light", glow: ["bulbGlow", "beam"], press: "switch", hold: 800, tone: "none" }],
  pen: { 2: "M7.3 40.7 L24.7 40.7", 6: [14.6, 5.6] },
};
