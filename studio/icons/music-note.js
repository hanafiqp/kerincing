import { solid } from "./kit.js";
const C = { base: "#12B8A6", shade: "#0B8A7C", light: "#C5F3EC" };
// Two beamed notes: one shape for the beam and both stems, two tilted note heads.
const STEMS = "M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z";
const head = (cx, cy) => `cx="${cx}" cy="${cy}" rx="5.8" ry="4.4" transform="rotate(-20 ${cx} ${cy})"`;
const H1 = head(13, 37), H2 = head(33, 33);
export default {
  name: "music-note", label: "Music note", group: "Celebration", story: "Notes bob to the beat and chime", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="notes">
    ${solid(STEMS, C, 1.4)}
    <ellipse class="sh" ${H1.replace('cy="37"', 'cy="38.4"')} fill="${C.shade}"/><ellipse ${H1} fill="${C.base}"/>
    <ellipse class="sh" ${H2.replace('cy="33"', 'cy="34.4"')} fill="${C.shade}"/><ellipse ${H2} fill="${C.base}"/>
    <path class="hl" d="M10 35.5 A4 3 -20 0 1 13.5 33.6 M30 31.5 A4 3 -20 0 1 33.5 29.6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>
    <rect class="hl" x="20.5" y="13.2" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35" transform="rotate(-14.7 20.5 13.2)"/></g>
</svg>`,
  glyph: `
  <g data-part="notes"><path d="${STEMS}"/><ellipse ${H1}/><ellipse ${H2}/></g>`,
  line: `
  <g data-part="notes"><path class="s" d="${STEMS}"/><ellipse class="s" ${H1}/><ellipse class="s" ${H2}/>
    <path class="dt" d="M10.2 35.6 A4 3 -20 0 1 13.4 33.8"/></g>`,
  parts: { notes: null },
  motion: [{ verb: "ring", part: "notes", pivot: [24, 42], style: "swing", amp: 9, cycles: 2, tone: "bell", pitch: 784 }],
  pen: { 0: [101.6, 7.4], 1: "M17.31 35.96 L15.15 36.48 Q13 37 10.85 36.48 L8.69 35.96", 2: "M37.31 31.96 L35.15 32.48 Q33 33 30.85 32.48 L28.69 31.96" },
};
