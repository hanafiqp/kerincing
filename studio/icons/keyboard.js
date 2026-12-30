import { solid, gloss } from "./kit.js";
const C = { base: "#F472B6", shade: "#C94C8E", light: "#FFE3F1" };
// A wide board: one row of three big keys, then a long spacebar between two small keys.
const BODY = "M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z";
const KEY = { keyA: 8, keyB: 20, keyC: 32 };
const key = (name, attrs) => `<rect data-part="${name}"${attrs} x="${KEY[name]}" y="17.5" width="8" height="6" rx="1.8"/>`;
const SPACE = `x="15" y="26.5" width="18" height="6" rx="1.8"`;
const SIDE = (attrs) => `<rect${attrs} x="8" y="26.5" width="4" height="6" rx="1.4"/><rect${attrs} x="36" y="26.5" width="4" height="6" rx="1.4"/>`;
export default {
  name: "keyboard", label: "Keyboard", group: "Devices", story: "Keys tap out a quick rhythm", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  ${key("keyA", ` fill="${C.light}"`)}${key("keyB", ` fill="${C.light}"`)}${key("keyC", ` fill="${C.light}"`)}
  <rect data-part="space" ${SPACE} fill="${C.light}"/>
  ${SIDE(` class="dt" fill="${C.light}"`)}
  ${gloss(9, 14.8, 10)}
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  ${key("keyA", ' class="ko"')}${key("keyB", ' class="ko"')}${key("keyC", ' class="ko"')}
  <rect data-part="space" class="ko" ${SPACE}/>
  ${SIDE(' class="ko dt"')}`,
  line: `
  <path class="s" d="${BODY}"/>
  ${key("keyA", ' class="s lt"')}${key("keyB", ' class="s lt"')}${key("keyC", ' class="s lt"')}
  <rect data-part="space" class="s lt" ${SPACE}/>
  ${SIDE(' class="s lt dt"')}`,
  parts: { keyA: null, keyB: null, keyC: null, space: null },
  motion: [
    { verb: "press", sfx: "typing", part: "keyA", depth: 1.2 },
    { verb: "press", sfx: "none", part: "keyC", depth: 1.2, delay: 140 },
    { verb: "press", sfx: "none", part: "keyB", depth: 1.2, delay: 280 },
    { verb: "press", sfx: "none", part: "space", depth: 1.2, delay: 420 },
  ],
  pen: { 0: [39.8, 7.4], 1: "M9.3 20.5 L14.7 20.5", 2: "M21.3 20.5 L26.7 20.5", 3: "M33.3 20.5 L38.7 20.5", 4: "M16.3 29.5 L31.7 29.5" },
};
