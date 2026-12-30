import { solid } from "./kit.js";
const C = { base: "#E85D75", shade: "#BE3D56", light: "#FFE1E7" };
const P = { base: "#FFFBF5", shade: "#E6DCCF" };
// Day-per-page pad: a glued binding strip on top, a thick stack of pages; today's sheet rips off.
// The binding is wider than the pad and has a hanging hole; today's sheet has a curled corner.
const BIND = "M8 4.5 H40 A3.5 3.5 0 0 1 43.5 8 V10 A3.5 3.5 0 0 1 40 13.5 H8 A3.5 3.5 0 0 1 4.5 10 V8 A3.5 3.5 0 0 1 8 4.5 Z";
const PAGE = "M9 12 H39 V39.5 A3 3 0 0 1 36 42.5 H12 A3 3 0 0 1 9 39.5 Z";
const SHEET = "M9 12 H39 V35 L31.5 42.5 H12 A3 3 0 0 1 9 39.5 Z";
const CURL = "M39 35 H33.5 A2 2 0 0 0 31.5 37 V42.5 Z";
const DAY = `x="14" y="19.5" width="20" height="12.5" rx="3"`;
export default {
  name: "tear-off-calendar", label: "Tear-off calendar", group: "Time", story: "Today's page rips off the pad", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pad">
    <g data-part="stack">${solid(PAGE, P, 2)}
      <rect ${DAY} fill="${C.light}"/></g>
    <g data-part="sheet"><path d="${SHEET}" fill="${P.base}"/>
      <rect x="16" y="15" width="16" height="2.2" rx="1.1" fill="${C.base}"/>
      <rect ${DAY} fill="${C.base}"/>
      <rect class="dt" x="18" y="23" width="12" height="2.2" rx="1.1" fill="${C.light}"/><rect class="dt" x="18" y="27" width="12" height="2.2" rx="1.1" fill="${C.light}"/>
      <path d="${CURL}" fill="${P.shade}"/></g>
    <g data-part="binding">${solid(BIND, C, 1.4)}
      <circle cx="24" cy="9" r="1.8" fill="${C.shade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="pad">
    <g data-part="stack"><path d="${PAGE}"/></g>
    <g data-part="sheet"><path class="gap" d="${SHEET}"/><path d="${SHEET}"/><rect class="ko" x="16" y="15" width="16" height="2.2" rx="1.1"/><rect class="ko" ${DAY}/>
      <path class="ko" d="${CURL}"/></g>
    <g data-part="binding"><path class="gap" d="${BIND}"/><path d="${BIND}"/><circle class="ko" cx="24" cy="9" r="1.9"/></g></g>`,
  line: `
  <g data-part="pad">
    <g data-part="stack"><path class="s lt" d="${PAGE}"/></g>
    <g data-part="sheet"><path class="s lt" d="${SHEET}"/><path d="M17 16.5 H31"/><rect class="s" ${DAY}/><path class="s lt" d="${CURL}"/></g>
    <g data-part="binding"><path class="s" d="${BIND}"/><circle class="dot" cx="24" cy="9" r="1.6"/></g></g>`,
  parts: { pad: null, stack: "pad", sheet: "pad", binding: "pad" },
  motion: [{ verb: "tear", a: "binding", b: "sheet", whole: "pad", hingeA: [24, 9], hingeB: [9, 12.5], angleA: -2, angleB: 16, driftB: [2, 5] }],
  pen: { 3: [18.2, 6.2], 5: [23.6, 6.5] },
};
