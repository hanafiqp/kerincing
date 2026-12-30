import { solid } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98C00", light: "#FFF0CC" };
// Step ladder side on: the front leg with its treads is one piece (steps stick out in front, on the left),
// a cap on top, and a plain back leg hinged under the cap.
const f = (v) => +v.toFixed(2);
const left = (y) => f(21.5 - (y - 8) * 0.25);           // front edge of the front leg at height y
const TREADS = [14.5, 24, 33.5];
const FRONT = `M21.5 8 ${TREADS.map((y) => `L${left(y)} ${y} H${f(left(y) - 7)} V${y + 4.5} H${left(y + 4.5)}`).join(" ")} L${left(43)} 43 H${f(left(43) + 6.2)} L27.7 8 Z`;
const BACK = "M26 8 H32 L44 43 H37.8 Z";
const CAP = "M19.5 4 H33 A2.5 2.5 0 0 1 35.5 6.5 V9 A2.5 2.5 0 0 1 33 11.5 H19.5 A2.5 2.5 0 0 1 17 9 V6.5 A2.5 2.5 0 0 1 19.5 4 Z";
export default {
  name: "ladder", label: "Step ladder", group: "Tools", story: "Back leg folds in, clacks open", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="back" d="${BACK}" fill="${C.shade}"/>
  <path d="${FRONT}" fill="${C.base}"/>
  ${TREADS.map((y) => `<rect class="dt" x="${f(left(y) - 7)}" y="${y}" width="10" height="1.6" fill="${C.light}"/>`).join("")}
  ${solid(CAP, C, 1.2)}
</svg>`,
  glyph: `
  <path data-part="back" d="${BACK}"/>
  <path class="gap" d="${FRONT}"/><path d="${FRONT}"/>
  <path class="gap" d="${CAP}"/><path d="${CAP}"/>`,
  line: `
  <path data-part="back" class="s" d="${BACK}"/>
  <path class="s" d="${FRONT}"/>
  <path class="s" d="${CAP}"/>`,
  parts: { back: null },
  motion: [
    // The back leg swings in under the cap (240 ms), holds, and slams back open at 240 + 200 + 120 = 560 ms -> clink there.
    { verb: "open", part: "back", hinge: [29, 8], angle: 16, hold: 200, sfx: "clink", sfxAt: 560 },
  ],
  pen: { 0: [18.2, 6.3], 1: [96.2, 7.4] },
};
