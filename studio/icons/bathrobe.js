import { solid } from "./kit.js";
const C = { base: "#F2789F", shade: "#C44F78", light: "#FFE1EB" };
// Front view, hanging from its loop. Sleeves hang down and out from the shoulders.
const BODY = "M17 10 H31 Q35 10 35.2 14 L36.5 39 Q36.7 43 32.7 43 H15.3 Q11.3 43 11.5 39 L12.8 14 Q13 10 17 10 Z";
const SLEEVE_L = `<rect x="10" y="11" width="8" height="21" rx="3.5" transform="rotate(16 14 12)"/>`;
const SLEEVE_R = `<rect x="30" y="11" width="8" height="21" rx="3.5" transform="rotate(-16 34 12)"/>`;
// Shawl collar: a V band from the shoulders down to the belt.
const COLLAR = "M17.5 10 L24 25 L30.5 10 H26.5 L24 16.5 L21.5 10 Z";
const BELT = `<rect x="12" y="25.5" width="24" height="4" rx="1.6"/>`;
// Knot and the two loose belt tails: they swing on their own.
const TAILS = `<rect x="21.2" y="28" width="4" height="10" rx="2" transform="rotate(14 23.2 28)"/><rect x="23" y="28" width="4" height="8.5" rx="2" transform="rotate(-12 25 28)"/><rect x="21.5" y="24.5" width="5" height="6" rx="2"/>`;
const paint = (m, fill) => m.replace(/<rect /g, `<rect fill="${fill}" `);
const cls = (m, c) => m.replace(/<rect /g, `<rect class="${c}" `);
export default {
  name: "bathrobe", label: "Bathrobe", group: "Spa & wellness", story: "Robe sways on its hook, belt swings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="robe">
    <circle cx="24" cy="6.5" r="3" fill="none" stroke="${C.shade}" stroke-width="2"/>
    ${paint(SLEEVE_L, C.shade)}${paint(SLEEVE_R, C.shade)}
    <rect class="dt" x="5" y="28.5" width="8" height="3" rx="1.5" fill="${C.light}" transform="rotate(16 9 30)"/>
    <rect class="dt" x="35" y="28.5" width="8" height="3" rx="1.5" fill="${C.light}" transform="rotate(-16 39 30)"/>
    ${solid(BODY, C, 1.4)}
    <path d="${COLLAR}" fill="${C.light}"/>
    <rect class="dt" x="28" y="33" width="5.5" height="5" rx="1.6" fill="${C.shade}" opacity=".5"/>
    ${paint(BELT, C.shade)}
    <g data-part="tails">${paint(TAILS, C.shade)}</g></g>
</svg>`,
  glyph: `
  <g data-part="robe">
    <path d="M21 6.5 A3 3 0 1 1 27 6.5 A3 3 0 1 1 21 6.5 Z M22.6 6.5 A1.4 1.4 0 1 0 25.4 6.5 A1.4 1.4 0 1 0 22.6 6.5 Z" fill-rule="evenodd"/>
    ${SLEEVE_L}${SLEEVE_R}
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko" d="${COLLAR}"/>
    <rect class="ko" x="12" y="26" width="24" height="3" rx="1.2"/>
    <rect class="ko dt" x="28" y="33" width="5.5" height="2" rx="1"/>
    <g data-part="tails">${cls(TAILS, "gap")}${TAILS}</g></g>`,
  line: `
  <g data-part="robe">
    <circle cx="24" cy="6.5" r="2.6"/>
    ${cls(SLEEVE_L, "s")}${cls(SLEEVE_R, "s")}
    <path class="s" d="${BODY}"/>
    <path class="s lt" d="${COLLAR}"/>
    ${cls(BELT, "s")}
    <path class="dt" d="M28 33.5 H33"/>
    <g data-part="tails"><path d="M23 29.5 L20.8 37.5 M25.2 29.5 L26.8 36"/>${cls(`<rect x="21.5" y="24.5" width="5" height="6" rx="2"/>`, "s")}</g></g>`,
  parts: { robe: null, tails: "robe" },
  motion: [{ verb: "ring", part: "robe", pivot: [24, 4], amp: 5, cycles: 3, tone: "none", sfx: "rustle", lag: { part: "tails", pivot: [24, 28], amp: 12 } }],
  pen: { 3: [22.4, 7.4], 5: "M13.3 27.5 L34.7 27.5" },
};
