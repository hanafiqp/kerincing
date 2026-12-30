import { solid, gloss } from "./kit.js";
const C = { base: "#B07CD8", shade: "#8655B0", light: "#EBD9F7", door: "#C597E6", inside: "#5E3D80", shirt: "#FF8A65", dress: "#4DB6AC" };
// Cabinet with two short legs; the doors sit 3 units inside its edge.
const BODY = "M10 5 H38 A3 3 0 0 1 41 8 V40 H38 V43 H34 V40 H14 V43 H10 V40 H7 V8 A3 3 0 0 1 10 5 Z";
const DOOR_L = "M13 8 H24 V37 H13 A3 3 0 0 1 10 34 V11 A3 3 0 0 1 13 8 Z";
const DOOR_R = "M24 8 H35 A3 3 0 0 1 38 11 V34 A3 3 0 0 1 35 37 H24 Z";
const SHIRT = "M16.5 13 H20 L23.5 15.5 L22 19 L21 18.5 V30 H15.5 V18.5 L14.5 19 L13 15.5 Z";
const DRESS = "M29.5 13 H32.5 L33.5 17 L35.5 30 H26.5 L28.5 17 Z";
export default {
  name: "wardrobe", label: "Wardrobe", group: "Room", story: "Both doors swing open, clothes inside", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.5)}${gloss(12, 5.8, 10)}
  <rect x="10" y="8" width="28" height="29" rx="3" fill="${C.inside}"/>
  <rect class="dt" x="11" y="11" width="26" height="1.6" rx=".8" fill="${C.light}"/>
  <path d="${SHIRT}" fill="${C.shirt}"/><path d="${DRESS}" fill="${C.dress}"/>
  <g data-part="doorL"><path d="${DOOR_L}" fill="${C.door}"/>
    <rect class="dt" x="13" y="11" width="8" height="23" rx="1.2" fill="${C.base}" opacity=".45"/>
    <rect x="18" y="19" width="3" height="8" rx="1.5" fill="${C.shade}"/></g>
  <g data-part="doorR"><path d="${DOOR_R}" fill="${C.door}"/>
    <rect class="dt" x="27" y="11" width="8" height="23" rx="1.2" fill="${C.base}" opacity=".45"/>
    <rect x="27" y="19" width="3" height="8" rx="1.5" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" x="10" y="8" width="28" height="29" rx="3"/>
  <path d="${SHIRT}"/><path d="${DRESS}"/>
  <g data-part="doorL"><path d="${DOOR_L}"/><rect class="ko" x="22.5" y="8" width="1.5" height="29"/><rect class="ko" x="17" y="19" width="3" height="8" rx="1.5"/></g>
  <g data-part="doorR"><path d="${DOOR_R}"/><rect class="ko" x="24" y="8" width="1.5" height="29"/><rect class="ko" x="28" y="19" width="3" height="8" rx="1.5"/></g>`,
  line: `
  <path class="s" d="M9 3.5 H39 A3.5 3.5 0 0 1 42.5 7 V38 A3 3 0 0 1 39.5 41 H8.5 A3 3 0 0 1 5.5 38 V7 A3.5 3.5 0 0 1 9 3.5 Z"/><path d="M11 41 V43.5 M37 41 V43.5"/>
  <rect class="s lt" x="10" y="8" width="28" height="29" rx="3"/>
  <path class="s" d="${SHIRT}"/><path class="s" d="${DRESS}"/>
  <g data-part="doorL"><path class="s" d="${DOOR_L}"/><path d="M19.5 20 V26"/></g>
  <g data-part="doorR"><path class="s" d="${DOOR_R}"/><path d="M28.5 20 V26"/></g>`,
  parts: { doorL: null, doorR: null },
  motion: [
    { verb: "open", part: "doorL", hinge: [10, 22], mode: "fold", axis: "x", fold: 0.3, hold: 500, material: "hard" },
    { verb: "open", part: "doorR", hinge: [38, 22], mode: "fold", axis: "x", fold: 0.3, hold: 500, material: "hard", delay: 50 },
  ],
  pen: { 0: [37.4, 7.4] },
};
