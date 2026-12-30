import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9631A", light: "#FFE3CC" };
// Hang tag: string hole and a little car on the top half, a numbered claim stub below the perforation.
const TOP = "M14 4 H34 A3 3 0 0 1 37 7 V28 H11 V7 A3 3 0 0 1 14 4 Z";
const STUB = "M11 28 H37 V41 A3 3 0 0 1 34 44 H14 A3 3 0 0 1 11 41 Z";
const CAR = "M17.5 23.5 A2 2 0 0 1 15.5 21.5 V19.6 A2.4 2.4 0 0 1 17.6 17.2 L19.8 14.2 A1.6 1.6 0 0 1 21.1 13.5 H26.9 A1.6 1.6 0 0 1 28.2 14.2 L30.4 17.2 A2.4 2.4 0 0 1 32.5 19.6 V21.5 A2 2 0 0 1 30.5 23.5 Z";
const perf = [13.5, 17.5, 21.5, 25.5, 29.5, 33.5].map((x) => `<rect class="dt" x="${x}" y="27.4" width="2" height="1.2" rx=".6" fill="${C.shade}"/>`).join("");
export default {
  name: "valet-ticket", label: "Valet ticket", group: "Concierge", story: "Claim stub tears off the tag", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ticket">
    <g data-part="top">${solid(TOP, C, 1.2)}
      <circle cx="24" cy="8.5" r="2.2" fill="${C.light}"/>
      <path d="${CAR}" fill="${C.light}"/>
      <circle class="dt" cx="19.8" cy="23.5" r="1.6" fill="${C.shade}"/><circle class="dt" cx="28.2" cy="23.5" r="1.6" fill="${C.shade}"/></g>
    <g data-part="stub">${solid(STUB, C, 1.2)}${perf}
      <rect x="16" y="33" width="16" height="4" rx="2" fill="${C.light}"/>
      <rect class="dt" x="18" y="34.4" width="12" height="1.2" rx=".6" fill="${C.shade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="ticket">
    <g data-part="top"><path d="${TOP}"/><circle class="ko" cx="24" cy="8.5" r="2.2"/><path class="ko" d="${CAR}"/></g>
    <g data-part="stub"><rect class="gap" x="11" y="28" width="26" height="1"/><path d="${STUB}"/><rect class="ko" x="16" y="33" width="16" height="4" rx="2"/></g></g>`,
  line: `
  <g data-part="ticket">
    <g data-part="top"><path class="s" d="${TOP}"/><circle class="s lt" cx="24" cy="8.5" r="2"/><path class="s lt" d="${CAR}"/></g>
    <g data-part="stub"><path class="s" d="${STUB}"/><path d="M17 35 H31"/></g></g>`,
  parts: { ticket: null, top: "ticket", stub: "ticket" },
  motion: [{ verb: "tear", a: "top", b: "stub", whole: "ticket", hingeA: [37, 28], hingeB: [11, 28], angleA: -4, angleB: 14, driftB: [1, 3] }],
  pen: { 0: [26, 6.9], 3: [31.4, 6.1] },
};
