import { solid, gloss } from "./kit.js";
const C = {base: "#4C6EF5",shade: "#3451D1",light: "#DFE6FF"};
const CLOUD = "M13 38 A8.5 8.5 0 1 1 13.51 21.02 A11.5 11.5 0 1 1 36.22 24.01 A7 7 0 1 1 36.5 38 Z";
const ARROW = "M24 43 L15.5 33.5 H20.5 V19 A1.5 1.5 0 0 1 22 17.5 H26 A1.5 1.5 0 0 1 27.5 19 V33.5 H32.5 Z";
export default {
  name: "cloud-download", label: "Cloud download", group: "Files & documents", story: "Arrow drops out of the cloud, done", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CLOUD, C, 1.8)}
  <path class="hl" d="M15.5 25 A11 11 0 0 1 20 13.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
  <g data-part="arrow">${solid(ARROW, { base: C.light, shade: C.shade }, 1.2)}</g>
</svg>`,
  glyph: `
  <path d="${CLOUD}"/>
  <g data-part="arrow"><path class="gap" d="${ARROW}"/><path d="${ARROW}"/></g>`,
  line: `
  <path class="s" d="${CLOUD}"/>
  <g data-part="arrow"><path class="s lt" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [{ verb: "slide", part: "arrow", by: [0, 3], hold: 300, material: "whoosh", sfx: "success" }],
  pen: { 0: [56, 7.4], 1: "M24 41.5 L24 18.8 M16.01 33.98 L24 41.5 L31.99 33.98" },
};
