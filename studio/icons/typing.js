import { solid, gloss } from "./kit.js";
const C = { base: "#7CC437", shade: "#5B9A22", light: "#EEF9DF", key: "#FFFFFF", keyShade: "#C9DDB2" };
// Chunky keyboard seen from the front: one slab, a row of three big keys and a space bar.
const SLAB = "M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z";
const KEYS = [["k1", 8.5], ["k2", 19.85], ["k3", 31.2]].map(([n, x]) => [n, `x="${x}" y="17.5" width="8.3" height="7" rx="2"`]);
const SPACE = `x="13" y="27.5" width="22" height="5.5" rx="2.2"`;
const key = (n, attrs, dy = 1.2) => `<g data-part="${n}"><rect ${attrs} fill="${C.keyShade}" transform="translate(0 ${dy})" class="sh"/><rect ${attrs} fill="${C.key}"/></g>`;
export default {
  name: "typing", label: "Typing", group: "Communication", story: "Keys clack down one after another", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SLAB, C, 2)}${gloss(9, 14.6, 10)}
  ${KEYS.map(([n, a]) => key(n, a)).join("")}
  ${key("space", SPACE)}
  <rect class="dt" x="7" y="28.2" width="3.4" height="3.4" rx="1.2" fill="${C.light}"/><rect class="dt" x="37.6" y="28.2" width="3.4" height="3.4" rx="1.2" fill="${C.light}"/>
</svg>`,
  glyph: `
  <path d="${SLAB}"/>
  ${KEYS.map(([n, a]) => `<rect data-part="${n}" class="ko" ${a}/>`).join("")}
  <rect data-part="space" class="ko" ${SPACE}/>`,
  line: `
  <path class="s" d="${SLAB}"/>
  ${KEYS.map(([n, a]) => `<rect data-part="${n}" class="s lt" ${a}/>`).join("")}
  <rect data-part="space" class="s lt" ${SPACE}/>`,
  parts: { k1: null, k2: null, k3: null, space: null },
  motion: [
    { verb: "press", sfx: "typing", part: "k1", depth: 1.6 },
    { verb: "press", sfx: "none", part: "k3", depth: 1.6, delay: 130 },
    { verb: "press", sfx: "none", part: "k2", depth: 1.6, delay: 260 },
    { verb: "press", sfx: "none", part: "space", depth: 1.4, delay: 420 },
  ],
  pen: { 0: [39.8, 7.4], 4: "M14.3 30.25 L33.7 30.25" },
};
