import { solid, gloss } from "./kit.js";
const C = { base: "#F07B2A", shade: "#C25812", light: "#FFE2CC", post: "#4B5563", postShade: "#323A46", hub: "#D7DCE3" };
const POST = "M7.5 22 H14.5 A2.5 2.5 0 0 1 17 24.5 V40.5 A2.5 2.5 0 0 1 14.5 43 H7.5 A2.5 2.5 0 0 1 5 40.5 V24.5 A2.5 2.5 0 0 1 7.5 22 Z";
const ARM = "M10 27 H39 A3 3 0 0 1 42 30 A3 3 0 0 1 39 33 H10 A3 3 0 0 1 7 30 A3 3 0 0 1 10 27 Z";
const stripe = (x) => `<rect class="dt" x="${x}" y="27" width="4" height="6" fill="${C.light}"/>`;
const POST_R = "M8 22 H14 A3 3 0 0 1 17 25 V40 A3 3 0 0 1 14 43 H8 A3 3 0 0 1 5 40 V25 A3 3 0 0 1 8 22 Z";
// Line layer (fun): a bigger post and a thicker arm; two cream stripes kept, screws dropped.
const POST_L = "M7.5 18 H16.5 A3.5 3.5 0 0 1 20 21.5 V40.5 A3.5 3.5 0 0 1 16.5 44 H7.5 A3.5 3.5 0 0 1 4 40.5 V21.5 A3.5 3.5 0 0 1 7.5 18 Z";
const ARM_L = "M11 25 H38 A5 5 0 0 1 43 30 A5 5 0 0 1 38 35 H11 A5 5 0 0 1 6 30 A5 5 0 0 1 11 25 Z";
export default {
  name: "parking-barrier", label: "Parking barrier", group: "Transport", story: "Arm lifts on its pivot, drops back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(POST, { base: C.post, shade: C.postShade }, 1.5)}
  <rect class="dt" x="8" y="37" width="6" height="3" rx="1" fill="${C.hub}"/>
  <g data-part="arm">
    ${solid(ARM, C, 1.4)}
    ${stripe(20)}${stripe(28)}${stripe(35.5)}
    ${gloss(17, 28.2, 18)}
    <circle cx="11" cy="30" r="4" fill="${C.hub}"/>
    <circle class="dt" cx="11" cy="30" r="1.4" fill="${C.postShade}"/></g>
</svg>`,
  glyph: `
  <path d="${POST_R}"/><rect class="ko dt" x="8" y="37" width="6" height="3" rx="1"/>
  <g data-part="arm"><path class="gap" d="${ARM}"/><path d="${ARM}"/>
    <rect class="ko dt" x="20" y="28.6" width="3" height="2.8" rx="1"/><rect class="ko dt" x="28" y="28.6" width="3" height="2.8" rx="1"/><rect class="ko dt" x="35.5" y="28.6" width="3" height="2.8" rx="1"/>
    <circle class="gap" cx="11" cy="30" r="4"/><circle cx="11" cy="30" r="4"/><circle class="ko" cx="11" cy="30" r="1.5"/></g>`,
  line: `
  <path class="s" d="${POST_L}"/>
  <g data-part="arm"><path class="s" d="${ARM_L}"/><rect class="s lt" x="21" y="25" width="5" height="10"/><rect class="s lt" x="32" y="25" width="5" height="10"/></g>`,
  parts: { arm: null },
  motion: [{ verb: "open", part: "arm", hinge: [11, 30], angle: -55, hold: 600, material: "hard" }],
  pen: { 0: [2, 5.9], 1: [66.2, 6.3] },
};
