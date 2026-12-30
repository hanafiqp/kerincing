import { solid, gloss } from "./kit.js";
const C = { base: "#FFC233", shade: "#D99A0B", light: "#FFF0C7", accent: "#C9D3E0", accentShade: "#8E99A7", spark: "#FF8A3D" };
// Round-pin wall plug, drawn upright then tilted. It pushes in along its pins and sparks.
const HEAD = "M16 11 H32 A4 4 0 0 1 36 15 V22 C36 28 32.5 31.5 28.5 32.5 V37 H19.5 V32.5 C15.5 31.5 12 28 12 22 V15 A4 4 0 0 1 16 11 Z";
const PIN_L = `x="16.5" y="3" width="4.5" height="10" rx="2.2"`;
const PIN_R = `x="27" y="3" width="4.5" height="10" rx="2.2"`;
const CABLE = `x="21.5" y="35" width="5" height="10" rx="2"`;
const GRIP = `x="16" y="15.5" width="16" height="8" rx="3"`;
const SPARKS = ["M14.5 6 L11.5 4.5", "M24 5 V2", "M33.5 6 L36.5 4.5"];
// Spark bars as filled shapes for the glyph layer (it has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return `<rect x="${cx - L / 2 - w / 2}" y="${cy - w / 2}" width="${L + w}" height="${w}" rx="${w / 2}" transform="rotate(${a.toFixed(2)} ${cx} ${cy})"/>`;
};
const TILT = `transform="rotate(30 24 24)"`;
export default {
  name: "power-plug", label: "Power plug", group: "Devices", story: "Pushes into the socket, sparks hum", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g ${TILT}><g data-part="plug">
    <g data-part="sparks" opacity="0" fill="none" stroke="${C.spark}" stroke-width="2.2" stroke-linecap="round">${SPARKS.map((d) => `<path d="${d}"/>`).join("")}</g>
    <rect ${PIN_L} fill="${C.accent}"/><rect ${PIN_R} fill="${C.accent}"/>
    <rect ${CABLE} fill="${C.shade}"/>
    ${solid(HEAD, C, 1.4)}
    <rect ${GRIP} fill="${C.light}"/>
    <rect class="dt" x="19" y="18.6" width="10" height="1.8" rx=".9" fill="${C.shade}" opacity=".5"/>
    ${gloss(15, 12.6, 6)}</g></g>
</svg>`,
  glyph: `
  <g ${TILT}><g data-part="plug">
    <g data-part="sparks" opacity="0">${bar(14.5, 6, 11.5, 4.5)}${bar(24, 5, 24, 2)}${bar(33.5, 6, 36.5, 4.5)}</g>
    <rect ${PIN_L}/><rect ${PIN_R}/><rect ${CABLE}/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/><rect class="ko" ${GRIP}/></g></g>`,
  line: `
  <g ${TILT}><g data-part="plug">
    <g data-part="sparks" opacity="0">${SPARKS.map((d) => `<path d="${d}"/>`).join("")}</g>
    <rect class="s ac" ${PIN_L}/><rect class="s ac" ${PIN_R}/><rect class="s" ${CABLE}/>
    <path class="s" d="${HEAD}"/><rect class="s lt" ${GRIP}/></g></g>`,
  parts: { plug: null, sparks: "plug" },
  motion: [
    { verb: "slide", part: "plug", by: [0, -3], hold: 700, material: "switch" },
    { verb: "light", glow: "sparks", blink: 1, hold: 300, tone: "hum", delay: 90 },
  ],
  pen: { 3: "M18.75 4.3 L18.75 11.7", 4: "M29.25 4.3 L29.25 11.7", 5: "M24 36.3 L24 43.7", 6: [23.6, 6.4] },
};
