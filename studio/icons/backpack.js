import { solid, gloss } from "./kit.js";
const C = { base: "#E0483E", shade: "#AE2C24", light: "#FFD6D1", pocket: "#F06A5E", mouth: "#7A1F19" };
const BODY = "M17 10 H31 A8 8 0 0 1 39 18 V40 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 40 V18 A8 8 0 0 1 17 10 Z";
const POCKET = "M16 26 H32 A3 3 0 0 1 35 29 V37 A3 3 0 0 1 32 40 H16 A3 3 0 0 1 13 37 V29 A3 3 0 0 1 16 26 Z";
const HANDLE_FILL = "M18.7 11 V9 A5.3 5.3 0 0 1 29.3 9 V11 H26.7 V9 A2.7 2.7 0 0 0 21.3 9 V11 Z";
const MOUTH = "M16 26 H32 A3 3 0 0 1 35 29 V33 H13 V29 A3 3 0 0 1 16 26 Z";
export default {
  name: "backpack", label: "Backpack", group: "Travel", story: "Zip slides, pocket opens, zips shut", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 11 V9 A4 4 0 0 1 28 9 V11" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"/>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="11.5" y="16" width="2" height="22" rx="1" fill="${C.shade}"/><rect class="dt" x="34.5" y="16" width="2" height="22" rx="1" fill="${C.shade}"/>
  <rect class="dt" x="17" y="16.5" width="14" height="1.6" rx=".8" fill="${C.shade}"/>
  ${gloss(16, 13.5, 8)}
  <path d="M16 26 H32 A3 3 0 0 1 35 29 V33 H13 V29 A3 3 0 0 1 16 26 Z" fill="${C.mouth}"/>
  <g data-part="pocket">
    <path class="sh" d="${POCKET}" fill="${C.shade}" transform="translate(0 1.2)"/>
    <path d="${POCKET}" fill="${C.pocket}"/>
    <path class="dt" d="M16 28 H32" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1.2 1.2"/>
    <rect data-part="pull" x="16" y="29" width="3.2" height="5" rx="1.4" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${HANDLE_FILL}"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko dt" x="11.5" y="16" width="2" height="22" rx="1"/><rect class="ko dt" x="34.5" y="16" width="2" height="22" rx="1"/>
  <rect class="ko dt" x="17" y="16.5" width="14" height="1.6" rx=".8"/>
  <path class="ko" d="${MOUTH}"/>
  <g data-part="pocket"><path class="gap" d="${POCKET}"/><path d="${POCKET}"/>
    <rect data-part="pull" class="ko" x="16" y="29" width="3.2" height="5" rx="1.4"/></g>`,
  line: `
  <path d="M20 11 V9 A4 4 0 0 1 28 9 V11"/>
  <path class="s" d="${BODY}"/>
  <path class="dt" d="M17 17.3 H31"/>
  <path class="s lt" d="${MOUTH}"/>
  <g data-part="pocket"><path class="s" d="${POCKET}"/>
    <path data-part="pull" d="M17.6 30 V33"/></g>`,
  parts: { pocket: null, pull: "pocket" },
  motion: [
    { verb: "slide", part: "pull", by: [12, 0], hold: 850, material: "zip" },
    { verb: "open", part: "pocket", hinge: [24, 40], mode: "fold", fold: 0.68, hold: 380, material: "soft", delay: 300 },
  ],
  pen: { 1: [23.6, 7.4], 3: "M33.7 29.5 L14.3 29.5" },
};
