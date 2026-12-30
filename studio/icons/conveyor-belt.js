import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFE6CC", box: "#FFC266", boxShade: "#D99A3A" };
// Belt loop round two end rollers; a parcel rides along the top.
const BELT = "M10.5 28 H37.5 A6.5 6.5 0 0 1 37.5 41 H10.5 A6.5 6.5 0 0 1 10.5 28 Z";
const BOX = "M15 9 H31 A2.5 2.5 0 0 1 33.5 11.5 V28 H12.5 V11.5 A2.5 2.5 0 0 1 15 9 Z";
const TAPE = "M21 9 H25 V18 H21 Z";
const roller = (part, cx, kind) => {
  if (kind === "svg") return `<g data-part="${part}"><circle cx="${cx}" cy="34.5" r="3.6" fill="${C.light}"/><rect x="${cx - 0.8}" y="31.5" width="1.6" height="6" rx=".8" fill="${C.shade}"/></g>`;
  if (kind === "glyph") return `<g data-part="${part}"><circle class="ko" cx="${cx}" cy="34.5" r="3.6"/><rect x="${cx - 0.8}" y="31.5" width="1.6" height="6" rx=".8"/></g>`;
  return `<g data-part="${part}"><circle class="s lt" cx="${cx}" cy="34.5" r="3.4"/><path d="M${cx} 33 V36"/></g>`;
};
export default {
  name: "conveyor-belt", label: "Conveyor belt", group: "Airport", story: "Belt rolls, parcel rides along", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BELT, C, 1.6)}
  ${roller("rollerL", 10.5, "svg")}${roller("rollerR", 37.5, "svg")}
  <g data-part="box">${solid(BOX, { base: C.box, shade: C.boxShade }, 0)}<path d="${TAPE}" fill="${C.light}"/>
    <rect class="dt" x="16" y="22" width="6" height="1.8" rx=".9" fill="${C.boxShade}"/></g>
</svg>`,
  glyph: `
  <path d="${BELT}"/>
  ${roller("rollerL", 10.5, "glyph")}${roller("rollerR", 37.5, "glyph")}
  <g data-part="box"><path class="gap" d="${BOX}"/><path d="${BOX}"/><path class="ko" d="${TAPE}"/></g>`,
  line: `
  <path class="s" d="${BELT}"/>
  ${roller("rollerL", 10.5, "line")}${roller("rollerR", 37.5, "line")}
  <g data-part="box"><path class="s" d="${BOX}"/><path class="s lt" d="${TAPE}"/></g>`,
  parts: { rollerL: null, rollerR: null, box: null },
  motion: [
    { verb: "slide", part: "box", by: [6, 0], hold: 260, material: "drawer" },
    { verb: "spin", part: "rollerL", pivot: [10.5, 34.5], turns: 1, duration: 600, sound: "none" },
    { verb: "spin", part: "rollerR", pivot: [37.5, 34.5], turns: 1, duration: 600, sound: "none" },
  ],
  pen: { 0: [55.4, 6.7], 5: [21.8, 6.2], 6: "M23 10.3 L23 16.7" },
};
