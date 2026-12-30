import { solid, gloss } from "./kit.js";
const C = {base: "#3FA9F5",shade: "#1F86D6",light: "#DDF0FF"};
const CLOUD = "M12 38 A7 7 0 1 1 12.18 24 A11.5 11.5 0 1 1 34.96 21.02 A8.5 8.5 0 1 1 35.5 38 Z";
const ARROW = "M24 16.5 L32.5 26 H27.5 V40.5 A1.5 1.5 0 0 1 26 42 H22 A1.5 1.5 0 0 1 20.5 40.5 V26 H15.5 Z";
export default {
  name: "cloud-upload", label: "Cloud upload", group: "Files & documents", story: "Arrow shoots up into the cloud", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CLOUD, C, 1.8)}
  <path class="hl" d="M14.5 26 A11 11 0 0 1 19 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
  <g data-part="arrow">${solid(ARROW, { base: C.light, shade: C.shade }, 1.2)}</g>
</svg>`,
  glyph: `
  <path d="${CLOUD}"/>
  <g data-part="arrow"><path class="gap" d="${ARROW}"/><path d="${ARROW}"/></g>`,
  line: `
  <path class="s" d="${CLOUD}"/>
  <g data-part="arrow"><path class="s lt" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [{ verb: "slide", part: "arrow", by: [0, -5], hold: 300, material: "whoosh", sfx: "swoosh" }],
  pen: { 0: [50, 7.4], 1: "M24 18 L24 40.7 M31.99 25.52 L24 18 L16.01 25.52" },
};
