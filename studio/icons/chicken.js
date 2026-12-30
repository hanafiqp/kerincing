import { solid, gloss } from "./kit.js";
const C = { base: "#F59E42", shade: "#CC7A1F", light: "#FFE6C2", comb: "#FF4D4F", combShade: "#D12F35", beak: "#FFD15C" };
// Hen, side view facing right: one plump body with the tail fanned up at the back, a round head,
// a red comb and wattle, a short beak, two thin legs. The feet stay put while the body tips forward from the hips.
const BODY = "M8 13.5 C10.5 15.5 12.5 19.5 14.5 21.5 C18 19 22.5 18.5 26 19.5 C26 14.5 27.5 10.5 31.5 10 C36 9.5 38.5 13 38.5 17 V22 C40.5 26 40.5 31 37.5 35 C34 39.5 27.5 41 20.5 40.5 C12.5 40 7.5 34 7 27 C6.8 21.5 7 17 8 13.5 Z";
const COMB = "M28.2 11.5 C27.4 8.4 29.4 6.6 31.2 8.2 C31.8 5.6 35 5.4 35.6 8.2 C37.6 7.8 38.6 10.4 37 12.4 Z";
const WATTLE = "M36.2 19.5 H39.6 V22 A1.7 1.7 0 0 1 36.2 22 Z";
const BEAK = "M38 13.8 L43.4 16.2 L38 18.6 Z";
const WING = "M30.5 25.5 C30.5 30.5 26 33.5 20.5 33 C17.5 32.7 15 31.5 13 29.5 C17 29.5 19 27.5 20.5 25.5 C23.5 22.5 30.5 22 30.5 25.5 Z";
const LEGS = "M19.8 39 H22.8 V44 H19.8 Z M26 39 H29 V44 H26 Z";
export default {
  name: "chicken", label: "Chicken", group: "Pets & farm", story: "Hen dips her head twice, clucks", color: C.base, accent: C.comb,
  body: "creature", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LEGS}" fill="${C.beak}"/>
  <path class="dt" d="M17.5 43.6 H24.5 M24 43.6 H31" stroke="${C.beak}" stroke-width="1.8" stroke-linecap="round"/>
  <g data-part="hen">
    ${solid(COMB, { base: C.comb, shade: C.combShade }, 0.8)}
    ${solid(BODY, C, 1.4)}
    <path d="${WATTLE}" fill="${C.comb}"/>
    ${solid(BEAK, { base: C.beak, shade: "#E0A82E" }, 0.8)}
    <path d="${WING}" fill="${C.shade}"/>
    <path class="dt" d="M9.5 17 C11 20 12.5 23 14.5 24.5" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="33" cy="14.5" r="1.7" fill="#3B2A24"/><circle class="dt" cx="33.5" cy="14" r=".5" fill="#fff"/>
    ${gloss(28, 12, 4)}</g>
</svg>`,
  glyph: `
  <path d="${LEGS}"/>
  <g data-part="hen">
    <path d="${COMB}"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path d="${WATTLE}"/><path d="${BEAK}"/>
    <circle class="ko" cx="33" cy="14.5" r="1.8"/>
    <path class="gap" d="${WING}"/><path d="${WING}"/></g>`,
  line: `
  <path d="M21.3 38 V44 M27.5 38 V44"/>
  <g data-part="hen">
    <path class="s ac" d="${COMB}"/>
    <path class="s" d="${BODY}"/>
    <path class="s ac" d="${WATTLE}"/><path class="s lt" d="${BEAK}"/>
    <circle class="dot" cx="33" cy="14.5" r="1.2"/>
    <path class="s" d="${WING}"/></g>`,
  parts: { hen: null },
  face: { part: "hen", x: 32.5, y: 15, s: 0.7 },
  motion: [
    { verb: "open", sfx: "cluck", part: "hen", hinge: [22, 36], angle: 22, hold: 70, material: "soft" },
    { verb: "open", sfx: "none", part: "hen", hinge: [22, 36], angle: 22, hold: 70, material: "soft", delay: 560 },
  ],
  pen: { 2: [60.2, 7.4], 6: "M28.21 24.18 L24.48 28.05 L14.76 30.88" },
};
