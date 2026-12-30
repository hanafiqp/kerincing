import { solid, gloss } from "./kit.js";
const C = { base: "#F2578B", shade: "#C03566", light: "#FFF3F7", bar: "#F9A9C3" };
// One entry of a key-value store: the key on the colored side, its value on the plain side.
const CARD = "M9 9 H39 A5 5 0 0 1 44 14 V34 A5 5 0 0 1 39 39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z";
const SIDE = "M9 9 H22.5 V39 H9 A5 5 0 0 1 4 34 V14 A5 5 0 0 1 9 9 Z";
// Small key hanging down: round bow with a hole, stem, two teeth.
const KEY = "M13.2 13 A5 5 0 0 1 14.7 22.8 V25.5 H18 V28.5 H14.7 V30.5 H17.2 V33.5 A1.5 1.5 0 0 1 15.7 35 H13.2 A1.5 1.5 0 0 1 11.7 33.5 V22.8 A5 5 0 0 1 13.2 13 Z";
export default {
  name: "key-value", label: "Key-value", group: "Databases", story: "Key turns, its value appears", color: C.base,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CARD, { base: C.light, shade: C.shade }, 1.8)}<path d="${SIDE}" fill="${C.base}"/>
  <g data-part="key"><path d="${KEY}" fill="${C.light}"/><circle cx="13.2" cy="18" r="1.7" fill="${C.base}"/></g>
  <rect data-part="v1" x="27" y="18" width="12.5" height="3.6" rx="1.8" fill="${C.base}"/><rect data-part="v2" x="27" y="26.5" width="8.5" height="3.6" rx="1.8" fill="${C.bar}"/>
</svg>`,
  glyph: `
  <path d="${CARD}"/><rect class="ko" x="21.4" y="9" width="2.2" height="30"/>
  <g data-part="key"><path class="ko" d="${KEY}"/><circle cx="13.2" cy="18" r="1.8"/></g>
  <rect data-part="v1" class="ko" x="27.5" y="17.7" width="12" height="3.8" rx="1.9"/><rect data-part="v2" class="ko" x="27.5" y="26.5" width="8" height="3.8" rx="1.9"/>`,
  line: `
  <path class="s lt" d="${CARD}"/><path class="s" d="${SIDE}"/>
  <g data-part="key"><path d="M13.2 23 V34 M13.2 33.4 H17 M13.2 28.4 H16.4"/><circle class="s lt" cx="13.2" cy="18.4" r="4.6"/></g>
  <path data-part="v1" d="M28.5 20 H38"/><path data-part="v2" d="M28.5 28 H34.5"/>`,
  parts: { key: null, v1: null, v2: null },
  motion: [
    { verb: "open", sfx: "click", part: "key", hinge: [13.2, 24], mode: "fold", axis: "x", fold: 0.2, hold: 90 },
    { verb: "open", sfx: "none", part: "v1", hinge: [27, 20], mode: "fold", axis: "x", fold: 0.1, hold: 120, delay: 120 },
    { verb: "open", sfx: "beep", part: "v2", hinge: [27, 28], mode: "fold", axis: "x", fold: 0.1, hold: 200, delay: 200 },
  ],
  pen: { 0: [39.2, 7.4], 1: [19.4, 6.6] },
};
