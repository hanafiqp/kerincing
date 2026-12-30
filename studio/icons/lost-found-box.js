import { solid } from "./kit.js";
const C = { base: "#E8A35A", shade: "#B97632", light: "#FBE3C4", bear: "#C98A5A", bearLight: "#F3D3B0" };
// Cardboard box with two top flaps and a tag; a lost teddy waits inside, hidden until the flaps open.
const BODY = "M8 22 H40 V40 A3 3 0 0 1 37 43 H11 A3 3 0 0 1 8 40 Z";
const FLAP_L = "M8 17 H23.5 V22 H8 A1.5 1.5 0 0 1 6.5 20.5 V18.5 A1.5 1.5 0 0 1 8 17 Z";
const FLAP_R = "M24.5 17 H40 A1.5 1.5 0 0 1 41.5 18.5 V20.5 A1.5 1.5 0 0 1 40 22 H24.5 Z";
export default {
  name: "lost-found-box", label: "Lost & found box", group: "Concierge", story: "Flaps open, a lost teddy peeks out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="teddy">
    <circle cx="19.2" cy="20.3" r="2.4" fill="${C.bear}"/><circle cx="28.8" cy="20.3" r="2.4" fill="${C.bear}"/>
    <circle cx="24" cy="24.5" r="5.5" fill="${C.bear}"/><ellipse cx="24" cy="26.3" rx="2.6" ry="2" fill="${C.bearLight}"/>
    <circle class="dt" cx="22" cy="23.2" r=".8" fill="#3A2A20"/><circle class="dt" cx="26" cy="23.2" r=".8" fill="#3A2A20"/></g>
  <g data-part="box">${solid(BODY, C, 1.5)}
    <rect x="14" y="29" width="20" height="8" rx="2" fill="${C.light}"/>
    <rect class="dt" x="17" y="31.5" width="14" height="1.4" rx=".7" fill="${C.shade}"/><rect class="dt" x="17" y="34" width="9" height="1.4" rx=".7" fill="${C.shade}"/></g>
  <g data-part="flapL">${solid(FLAP_L, C, 1)}</g>
  <g data-part="flapR">${solid(FLAP_R, C, 1)}</g>
</svg>`,
  glyph: `
  <g data-part="teddy"><circle cx="19.2" cy="20.3" r="2.4"/><circle cx="28.8" cy="20.3" r="2.4"/><circle cx="24" cy="24.5" r="5.5"/>
    <ellipse class="ko" cx="24" cy="26.3" rx="2.4" ry="1.8"/></g>
  <g data-part="box"><path class="gap" d="${BODY}"/><path d="${BODY}"/><rect class="ko" x="14" y="29" width="20" height="8" rx="2"/></g>
  <g data-part="flapL"><path class="gap" d="${FLAP_L}"/><path d="${FLAP_L}"/></g>
  <g data-part="flapR"><path class="gap" d="${FLAP_R}"/><path d="${FLAP_R}"/></g>`,
  line: `
  <g data-part="teddy"><circle class="s" cx="19.2" cy="20.3" r="2.4"/><circle class="s" cx="28.8" cy="20.3" r="2.4"/>
    <circle class="s" cx="24" cy="24.5" r="5.5"/><ellipse class="s lt" cx="24" cy="26.6" rx="3" ry="2.3"/><circle class="dot" cx="24" cy="26" r="1"/></g>
  <g data-part="box"><path class="s" d="${BODY}"/><rect class="s lt" x="14" y="29" width="20" height="8" rx="2"/></g>
  <g data-part="flapL"><path class="s" d="${FLAP_L}"/></g>
  <g data-part="flapR"><path class="s" d="${FLAP_R}"/></g>`,
  parts: { teddy: null, box: null, flapL: null, flapR: null },
  motion: [
    { verb: "open", sfx: "rustle", part: "flapL", hinge: [6.5, 22], angle: -55, hold: 520, reveal: "teddy", revealBy: -10, material: "soft" },
    { verb: "open", part: "flapR", hinge: [41.5, 22], angle: 55, hold: 520, material: "paper" },
  ],
  pen: { 5: [36.8, 7.2], 7: "M7.8 19.5 L22.2 19.5", 8: "M25.8 19.5 L40.2 19.5" },
};
