import { solid, gloss } from "./kit.js";
const C = { base: "#6366F1", shade: "#4447C9", light: "#E0E1FF", beam: "#FFF1A8" };
// Box projector: big lens at the front right, power button on top. The beam shines out to the right.
const BODY = "M9 16 H35 A5 5 0 0 1 40 21 V31 A5 5 0 0 1 35 36 H9 A5 5 0 0 1 4 31 V21 A5 5 0 0 1 9 16 Z";
const KNOB = `x="9" y="12.5" width="7" height="5" rx="1.6"`;
const LENS = `cx="29" cy="26" r="7"`;
const EYE = `cx="29" cy="26" r="3"`;
const BEAM = "M30 22 L46 15 V37 L30 30 Z";
// Beam as three filled rays for the glyph layer (it has no strokes, and a lit area is a hole there).
const bar = (x1, y1, x2, y2, w = 2.2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return `<rect x="${cx - L / 2 - w / 2}" y="${cy - w / 2}" width="${L + w}" height="${w}" rx="${w / 2}" transform="rotate(${a.toFixed(2)} ${cx} ${cy})"/>`;
};
export default {
  name: "projector", label: "Projector", group: "Devices", story: "Clicks on, beam flickers and shines", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="knob" ${KNOB} fill="${C.shade}"/>
  <rect class="dt" x="8" y="35" width="4" height="3" rx="1" fill="${C.shade}"/><rect class="dt" x="32" y="35" width="4" height="3" rx="1" fill="${C.shade}"/>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="9" y="22" width="1.8" height="8" rx=".9" fill="${C.shade}"/><rect class="dt" x="13" y="22" width="1.8" height="8" rx=".9" fill="${C.shade}"/>
  <path data-part="beam" d="${BEAM}" fill="${C.beam}" opacity="0"/>
  <circle ${LENS} fill="${C.light}"/><circle ${EYE} fill="${C.shade}"/>
  ${gloss(8, 18, 8)}
</svg>`,
  glyph: `
  <rect data-part="knob" ${KNOB}/>
  <path d="${BODY}"/><rect class="ko dt" x="9" y="22" width="1.8" height="8" rx=".9"/><rect class="ko dt" x="13" y="22" width="1.8" height="8" rx=".9"/>
  <g data-part="beam" opacity="0">${bar(39, 21, 45, 17.5)}${bar(39.5, 26, 46, 26)}${bar(39, 31, 45, 34.5)}</g>
  <circle class="ko" ${LENS}/><circle ${EYE}/>`,
  line: `
  <rect data-part="knob" class="s" ${KNOB}/>
  <path class="s" d="${BODY}"/><path class="dt" d="M10 23 V29 M14 23 V29"/>
  <path data-part="beam" class="lit" d="${BEAM}" opacity="0"/>
  <circle class="s lt" ${LENS}/><circle class="s" ${EYE}/>`,
  parts: { knob: null, beam: null },
  motion: [{ verb: "light", glow: "beam", press: "knob", flicker: true, hold: 900, tone: "hum" }],
  pen: { 1: [33.8, 7.2] },
};
