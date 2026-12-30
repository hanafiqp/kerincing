import { solid } from "./kit.js";
const C = { base: "#F4574A", shade: "#C2342A", light: "#FFF1E2", under: "#FFC94D" };
// Trucker cap seen from the front: pale front panel, round crown, wide curved bill hinged on the front seam.
const CROWN = "M7.5 28 C6.6 14 13.4 7 24 7 C34.6 7 41.4 14 40.5 28 C30 25.4 18 25.4 7.5 28 Z";
const PANEL = "M14.6 27 C14 17.4 17 10.6 24 10.6 C31 10.6 34 17.4 33.4 27 C27 25.6 21 25.6 14.6 27 Z";
const BILL = "M7.5 26.6 C18 24 30 24 40.5 26.6 C43.4 29.4 45 34 43.8 38 C43.2 39.8 41.2 40 39.6 39 C30.4 33.4 17.6 33.4 8.4 39 C6.8 40 4.8 39.8 4.2 38 C3 34 4.6 29.4 7.5 26.6 Z";
export default {
  name: "cap", label: "Cap", group: "Clothing", story: "Bill flips up, snaps back down", color: C.base, accent: C.under,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="7" r="2.4" fill="${C.shade}"/>
  <path d="${CROWN}" fill="${C.base}"/>
  <path d="${PANEL}" fill="${C.light}"/>
  <path class="dt" d="M24 15 L25.3 17.7 L28.2 18.1 L26.1 20.1 L26.6 23 L24 21.6 L21.4 23 L21.9 20.1 L19.8 18.1 L22.7 17.7 Z" fill="${C.base}"/>
  <g data-part="bill">${solid(BILL, { base: C.base, shade: C.shade }, 1.4)}
    <path class="dt" d="M8.4 33.4 C18 28.6 30 28.6 39.6 33.4" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="sh" d="M7.5 26.6 C18 24 30 24 40.5 26.6 L41.6 28 C30 25.6 18 25.6 6.4 28 Z" fill="${C.shade}"/></g>
  <g data-part="under" opacity="0"><path d="${BILL}" fill="${C.under}"/></g>
</svg>`,
  glyph: `
  <circle cx="24" cy="6.8" r="2.4"/><path d="${CROWN}"/>
  <path class="ko" d="M14.2 27 C13.4 18 16 11.4 21.8 9.6 L22.6 11 C17.4 13 15.4 19 16 27 Z M33.8 27 C34.6 18 32 11.4 26.2 9.6 L25.4 11 C30.6 13 32.6 19 32 27 Z"/>
  <g data-part="bill"><path class="gap" d="${BILL}"/><path d="${BILL}"/></g>
  <g data-part="under" opacity="0"><path class="gap" d="${BILL}"/><path class="t2" d="${BILL}"/></g>`,
  line: `
  <path class="dt" d="M24 7 V5"/><path class="s" d="${CROWN}"/>
  <path class="s lt" d="${PANEL}"/>
  <g data-part="bill"><path class="s" d="${BILL}"/></g>
  <g data-part="under" opacity="0"><path class="s ac" d="${BILL}"/></g>`,
  parts: { bill: null, under: null },
  motion: [{ verb: "open", part: "bill", hinge: [24, 26], mode: "fold", fold: -0.85, back: "under", hold: 420, sfx: "pop", sfxAt: 780 }],
  pen: { 1: [41.6, 6.7], 3: [52.4, 7] },
};
