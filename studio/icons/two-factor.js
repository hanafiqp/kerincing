import { solid, gloss } from "./kit.js";
const C = { base: "#4F7BFF", shade: "#3157CC", light: "#E9EFFF", safe: "#35C77B", safeShade: "#1F9657" };
// The second step of a sign-in: a code lands on your phone, and the shield confirms it.
const PHONE = "M10 4 H25 A5 5 0 0 1 30 9 V39 A5 5 0 0 1 25 44 H10 A5 5 0 0 1 5 39 V9 A5 5 0 0 1 10 4 Z";
const SCREEN = `x="9" y="9" width="17" height="27.5" rx="2.5"`;
const SHIELD = "M33 18.5 C35.6 20.8 38.6 21.8 42 22 A1.8 1.8 0 0 1 43.8 23.8 V29.5 C43.8 35.8 39.6 40 33 42.5 C26.4 40 22.2 35.8 22.2 29.5 V23.8 A1.8 1.8 0 0 1 24 22 C27.4 21.8 30.4 20.8 33 18.5 Z";
const TICK = "M28.3 30.6 L31.7 34 L38 27.6";
const TICK_FILL = "M27.2 31.7 A1.55 1.55 0 0 1 29.4 29.5 L31.7 31.8 L36.9 26.5 A1.55 1.55 0 0 1 39.1 28.7 L32.8 35.1 A1.55 1.55 0 0 1 30.6 35.1 Z";
export default {
  name: "two-factor", label: "Two-factor sign-in", group: "Access", story: "Phone buzzes, shield confirms", color: C.base, accent: C.safe,
  body: "plastic", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="phone">${solid(PHONE, C, 1.6)}<rect ${SCREEN} fill="${C.light}"/>
    <rect x="12.5" y="14" width="10" height="3" rx="1.5" fill="${C.base}"/><rect class="dt" x="12.5" y="20" width="6.5" height="2.6" rx="1.3" fill="${C.base}" opacity=".5"/>
    ${gloss(10, 5.6, 6)}</g>
  <g data-part="shield">${solid(SHIELD, { base: C.safe, shade: C.safeShade }, 1.4)}<path d="${TICK}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <g data-part="phone"><path d="${PHONE}"/><rect class="ko" ${SCREEN}/><rect x="12.5" y="13.5" width="10" height="3.2" rx="1.6"/></g>
  <g data-part="shield"><path class="gap" d="${SHIELD}"/><path d="${SHIELD}"/><path class="ko" d="${TICK_FILL}"/></g>`,
  line: `
  <g data-part="phone"><path class="s" d="${PHONE}"/><rect class="s lt" ${SCREEN}/><path d="M13.5 15 H21.5"/></g>
  <g data-part="shield"><path class="s ac" d="${SHIELD}"/><path d="${TICK}"/></g>`,
  parts: { phone: null, shield: null },
  glass: { front: ["shield"], back: ["phone"] },
  motion: [
    { verb: "ring", sfx: "phone-ring", part: "phone", pivot: [17.5, 24], style: "swing", amp: 5, cycles: 1, tone: "none" },
    { verb: "pop", sfx: "success", part: "shield", scale: 1.2, delay: 600, tone: "none" },
  ],
  pen: { 0: [21.2, 7.4], 3: [14, 6.2] },
};
