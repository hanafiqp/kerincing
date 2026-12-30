import { solid } from "./kit.js";
const C = { base: "#2FBF71", shade: "#249156" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const BOX = "M15 6 H33 A9 9 0 0 1 42 15 V33 A9 9 0 0 1 33 42 H15 A9 9 0 0 1 6 33 V15 A9 9 0 0 1 15 6 Z";
const CHECK = "M16.98 23.02 L21.34 27.38 L31.37 15.68 A2.8 2.8 0 0 1 35.63 19.32 L21.66 35.62 L13.02 26.98 A2.8 2.8 0 0 1 16.98 23.02 Z";
export default {
  name: "checkbox", label: "Checkbox", group: "Form controls", story: "Check wipes in and the box clicks", color: C.base,
  body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="box">${solid(BOX, C, 1.4)}
    <g data-part="check"><path d="${CHECK}" fill="${P.base}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="box"><path d="${BOX}"/>
    <g data-part="check"><path class="ko" d="${CHECK}"/></g></g>`,
  line: `
  <g data-part="box"><path class="s" d="${BOX}"/>
    <g data-part="check"><path class="s lt" d="${CHECK}"/></g></g>`,
  parts: { box: null, check: "box" },
  motion: [
    { verb: "open", part: "check", hinge: [12, 24], mode: "fold", axis: "x", fold: 0, hold: 160, sfx: "success" },
    { verb: "press", part: "box", depth: 1.6, delay: 460, sfx: "none" },
  ],
  pen: { 0: [33.2, 7.4], 1: "M34.48 16.36 L21.5 31.5 L13.94 23.94" },
};
