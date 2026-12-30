import { solid, gloss } from "./kit.js";
const C = { base: "#FFC233", shade: "#E09A00", light: "#FFF4D1", ink: "#C27C00" };
// Discount coupon: a percent sign on the main part, a stub on the right, notched where the perforation runs.
const MAIN = "M7 12 H30.5 A2.5 2.5 0 0 0 33 14.5 V33.5 A2.5 2.5 0 0 0 30.5 36 H7 A3 3 0 0 1 4 33 V15 A3 3 0 0 1 7 12 Z";
const STUB = "M35.5 12 H41 A3 3 0 0 1 44 15 V33 A3 3 0 0 1 41 36 H35.5 A2.5 2.5 0 0 0 33 33.5 V14.5 A2.5 2.5 0 0 0 35.5 12 Z";
const SLASH = "M23.2 15.8 L25.4 17.4 L14.8 32.2 L12.6 30.6 Z";
const dots = [17, 20.5, 24, 27.5, 31].map((y) => `<rect class="dt" x="32.3" y="${y - 0.8}" width="1.4" height="1.6" rx=".7" fill="${C.shade}"/>`).join("");
export default {
  name: "coupon", label: "Coupon", group: "Shopping", story: "Stub tears off along the dashes", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="coupon">
    <g data-part="main">${solid(MAIN, C, 1.6)}
      <circle cx="13.5" cy="19.5" r="3" fill="${C.light}"/><circle cx="24.5" cy="28.5" r="3" fill="${C.light}"/>
      <path d="${SLASH}" fill="${C.light}"/>${dots}
      ${gloss(8, 14.5, 10)}</g>
    <g data-part="stub">${solid(STUB, C, 1.6)}
      <rect class="dt" x="37.4" y="17" width="2.4" height="14" rx="1.2" fill="${C.ink}" opacity=".45"/></g>
  </g>
</svg>`,
  glyph: `
  <g data-part="coupon">
    <g data-part="main"><path d="${MAIN}"/>
      <circle class="ko" cx="13.5" cy="19.5" r="3"/><circle class="ko" cx="24.5" cy="28.5" r="3"/><path class="ko" d="${SLASH}"/></g>
    <g data-part="stub"><path class="gap" d="${STUB}"/><path d="${STUB}"/><rect class="ko dt" x="37.4" y="17" width="2.4" height="14" rx="1.2"/></g>
  </g>`,
  line: `
  <g data-part="coupon">
    <g data-part="main"><path class="s" d="${MAIN}"/>
      <circle class="s lt" cx="13.5" cy="19.5" r="2.8"/><circle class="s lt" cx="24.5" cy="28.5" r="2.8"/><path d="M24 17 L14 31"/></g>
    <g data-part="stub"><path class="s" d="${STUB}"/></g>
  </g>`,
  parts: { coupon: null, main: "coupon", stub: "coupon" },
  motion: [{ verb: "tear", a: "main", b: "stub", whole: "coupon", hingeA: [33, 36], hingeB: [33, 36], angleA: -3, angleB: 14, driftB: [2, 1] }],
  pen: { 0: [13.4, 7.1] },
};
