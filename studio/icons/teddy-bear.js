import { solid } from "./kit.js";
const C = { base: "#E39A55", shade: "#BC7434", light: "#FBE3C8", nose: "#5A3420" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
// A sitting teddy seen from the front: round ears, big head, plump body, arms out, feet forward.
const EARS = [disc(14.2, 8.8, 4.4), disc(33.8, 8.8, 4.4)];
const HEAD = disc(24, 15.5, 10);
const MUZZLE = oval(24, 19.8, 5.8, 4.2);
const BODY = oval(24, 32.5, 10.5, 9.5);
const ARMS = ["M14.8 25.4 C10.4 25.6 7.6 29 8.2 32.6 C8.8 35.6 12.4 35.8 14.6 33.4 Z", "M33.2 25.4 C37.6 25.6 40.4 29 39.8 32.6 C39.2 35.6 35.6 35.8 33.4 33.4 Z"];
const FEET = [oval(15.6, 39.2, 5.4, 4.6), oval(32.4, 39.2, 5.4, 4.6)];
export default {
  name: "teddy-bear", label: "Teddy bear", group: "Games & toys", story: "Squeezed teddy squeaks, head wobbles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bear">
    ${ARMS.map((d) => solid(d, C, 1.2)).join("")}
    ${solid(BODY, C, 1.4)}<path class="dt" d="${oval(24, 33.5, 5.6, 5.4)}" fill="${C.light}"/>
    ${FEET.map((d) => solid(d, C, 1.2)).join("")}
    <circle class="dt" cx="15.6" cy="39.6" r="2.2" fill="${C.light}"/><circle class="dt" cx="32.4" cy="39.6" r="2.2" fill="${C.light}"/>
    <g data-part="head">
      ${EARS.map((d) => solid(d, C, 1.2)).join("")}
      <circle class="dt" cx="14.2" cy="8.8" r="2" fill="${C.light}"/><circle class="dt" cx="33.8" cy="8.8" r="2" fill="${C.light}"/>
      ${solid(HEAD, C, 1.4)}
      <path d="${MUZZLE}" fill="${C.light}"/>
      <ellipse cx="24" cy="18" rx="1.9" ry="1.4" fill="${C.nose}"/>
      <circle cx="18.8" cy="12.6" r="1.5" fill="${C.nose}"/><circle cx="29.2" cy="12.6" r="1.5" fill="${C.nose}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="bear">
    ${ARMS.map((d) => `<path d="${d}"/>`).join("")}
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    ${FEET.map((d) => `<path class="gap" d="${d}"/><path d="${d}"/>`).join("")}
    <g data-part="head">${EARS.map((d) => `<path d="${d}"/>`).join("")}<path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
      <path class="ko" d="${MUZZLE}"/><ellipse cx="24" cy="18" rx="1.9" ry="1.4"/>
      <circle class="ko" cx="18.8" cy="12.6" r="1.5"/><circle class="ko" cx="29.2" cy="12.6" r="1.5"/></g></g>`,
  line: `
  <g data-part="bear">
    ${ARMS.map((d) => `<path class="s" d="${d}"/>`).join("")}
    <path class="s" d="${BODY}"/>
    ${FEET.map((d) => `<path class="s" d="${d}"/>`).join("")}
    <g data-part="head">${EARS.map((d) => `<path class="s" d="${d}"/>`).join("")}<path class="s" d="${HEAD}"/>
      <path class="s lt" d="${MUZZLE}"/><circle class="dot" cx="24" cy="18.6" r="1.4"/>
      <circle class="dot" cx="18.8" cy="12.4" r="1.4"/><circle class="dot" cx="29.2" cy="12.4" r="1.4"/></g></g>`,
  parts: { bear: null, head: "bear" },
  // A squeeze: the whole bear squashes down from its seat and springs back (pop below 1), squeaking;
  // the head wobbles after.
  motion: [
    { verb: "pop", part: "bear", scale: 0.88, origin: "50% 100%", tone: "none", sfx: "squeak" },
    { verb: "ring", part: "head", pivot: [24, 25], style: "swing", amp: 9, cycles: 2, tone: "none", delay: 140 },
  ],
  pen: { 8: "M19.7 18.78 L21.81 19.29 Q23.93 19.8 26.06 19.34 L28.34 18.85" },
};
