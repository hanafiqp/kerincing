import { solid } from "./kit.js";
const C = { base: "#4C8DFF", shade: "#2D68D6", light: "#D5E5FF", flap: "#6EA3FF", inner: "#3B7BEE" };
const BACK = "M6 15 H42 V35 A3 3 0 0 1 39 38 H9 A3 3 0 0 1 6 35 Z";
const POCKET = "M6 16 L21.9 26.9 A3.6 3.6 0 0 0 26.1 26.9 L42 16 V35 A3 3 0 0 1 39 38 H9 A3 3 0 0 1 6 35 Z";
const FLAP = "M6 15 H42 L26.3 26.6 A3.6 3.6 0 0 1 21.7 26.6 Z";
export default {
  name: "envelope", label: "Envelope", story: "Flap folds back, letter slides up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BACK}" fill="${C.shade}"/>
  <path data-part="flapBack" d="${FLAP}" fill="${C.inner}" opacity="0"/>
  <g data-part="letter"><rect x="11" y="17" width="26" height="16" rx="2" fill="#fff"/>
    <rect x="15" y="21" width="14" height="2" rx="1" fill="${C.light}"/><rect x="15" y="25" width="10" height="2" rx="1" fill="${C.light}"/></g>
  ${solid(POCKET, C, 1.6)}
  <g data-part="flap"><path d="${FLAP}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${FLAP}" fill="${C.flap}"/></g>
</svg>`,
  parts: { flapBack: null, letter: null, flap: null },
  motion: [{ verb: "open", part: "flap", hinge: [24, 15], mode: "fold", fold: -0.8, back: "flapBack", reveal: "letter", revealBy: -10, hold: 260, material: "paper" }],
};
