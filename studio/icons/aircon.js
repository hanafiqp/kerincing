import { solid, gloss } from "./kit.js";
const C = { base: "#DDEFF6", shade: "#9FC3D3", flap: "#C3DCE8", vent: "#4F6577", air: "#2FB4D6", led: "#9FC3D3", on: "#3DDC84" };
const BODY = "M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z";
// The louver sits along the bottom front; it flips down over its bottom edge.
const FLAP = "M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z";
// Glyph has no strokes: a line becomes a filled capsule from (x1,y1) to (x2,y2).
const cap = (x1, y1, x2, y2, w = 2.4) => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, l = Math.hypot(x2 - x1, y2 - y1), f = (v) => +v.toFixed(2);
  return `<rect x="${f(x1 - w / 2)}" y="${f(y1 - w / 2)}" width="${f(l + w)}" height="${w}" rx="${w / 2}" transform="rotate(${f(a)} ${f(x1)} ${f(y1)})"/>`;
};
export default {
  name: "aircon", label: "Air conditioner", group: "Room", story: "Louver flips open, cool air blows", color: C.air,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="air" opacity="0" fill="none" stroke="${C.air}" stroke-width="2.4" stroke-linecap="round">
    <path d="M14 36.5 C12 39 16 41 14 44"/><path d="M24 36.5 C22 39 26 41 24 44"/><path d="M34 36.5 C32 39 36 41 34 44"/></g>
  ${solid(BODY, C, 1.5)}${gloss(9, 10.5, 14)}
  <path d="${FLAP}" fill="${C.vent}"/>
  <rect class="dt" x="9" y="16" width="10" height="1.6" rx=".8" fill="${C.shade}"/>
  <circle cx="36" cy="16.8" r="1.8" fill="${C.led}"/>
  <circle data-part="ledOn" cx="36" cy="16.8" r="1.8" fill="${C.on}" opacity="0"/>
  <path data-part="flap" d="${FLAP}" fill="${C.flap}"/>
</svg>`,
  glyph: `
  <g data-part="air" opacity="0">${cap(14, 36.5, 14, 43)}${cap(24, 36.5, 24, 43)}${cap(34, 36.5, 34, 43)}</g>
  <path d="${BODY}"/><path class="ko" d="${FLAP}"/>
  <circle class="ko" cx="36" cy="16.8" r="1.8"/><circle data-part="ledOn" cx="36" cy="16.8" r="1.8" opacity="0"/>
  <g data-part="flap"><path class="gap" d="${FLAP}"/><path d="${FLAP}"/></g>`,
  line: `
  <g data-part="air" opacity="0"><path d="M14 36.5 C12 39 16 41 14 44"/><path d="M24 36.5 C22 39 26 41 24 44"/><path d="M34 36.5 C32 39 36 41 34 44"/></g>
  <path class="s" d="${BODY}"/><path d="${FLAP}"/>
  <circle class="dot" cx="36" cy="16.8" r="1.6"/><circle data-part="ledOn" class="s lt" cx="36" cy="16.8" r="2.4" opacity="0"/>
  <path data-part="flap" class="s" d="${FLAP}"/>`,
  parts: { air: null, ledOn: null, flap: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 30], mode: "fold", axis: "y", fold: -0.9, hold: 900, material: "hard" },
    { verb: "light", glow: "ledOn", rays: "air", hold: 650, tone: "hum", delay: 150 },
  ],
  pen: { 3: [39.8, 7.4], 7: "M37.7 27 L10.3 27" },
};
