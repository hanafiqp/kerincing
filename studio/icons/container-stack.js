import { solid } from "./kit.js";
const C = { base: "#0EA5E9", shade: "#0A7DB3" };
const A = { base: "#FFB020", shade: "#D98A00" };
// Three shipping containers, stacked in a pyramid.
const LEFT = "M6.5 24 H21.5 A2.5 2.5 0 0 1 24 26.5 V37.5 A2.5 2.5 0 0 1 21.5 40 H6.5 A2.5 2.5 0 0 1 4 37.5 V26.5 A2.5 2.5 0 0 1 6.5 24 Z";
const RIGHT = "M26.5 24 H41.5 A2.5 2.5 0 0 1 44 26.5 V37.5 A2.5 2.5 0 0 1 41.5 40 H26.5 A2.5 2.5 0 0 1 24 37.5 V26.5 A2.5 2.5 0 0 1 26.5 24 Z";
const TOP = "M16.5 8 H31.5 A2.5 2.5 0 0 1 34 10.5 V21.5 A2.5 2.5 0 0 1 31.5 24 H16.5 A2.5 2.5 0 0 1 14 21.5 V10.5 A2.5 2.5 0 0 1 16.5 8 Z";
export default {
  name: "container-stack", label: "Container stack", group: "Build & deploy", story: "The top container lifts and lands", color: C.base, accent: A.base,
  body: "metal", size: 4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="base">${solid(LEFT, C, 1.8)}${solid(RIGHT, C, 1.8)}<rect x="23.4" y="25" width="1.4" height="15" fill="${C.shade}"/>
    ${[9.5, 15.5, 29.5, 35.5].map((x) => `<rect x="${x}" y="28" width="3" height="8" rx="1.5" fill="${C.shade}"/>`).join("")}</g>
  <g data-part="top">${solid(TOP, A, 1.4)}${[19.5, 25.5].map((x) => `<rect x="${x}" y="12" width="3" height="8" rx="1.5" fill="${A.shade}"/>`).join("")}</g>
</svg>`,
  glyph: `
  <g data-part="base"><path d="${LEFT}"/><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/>
    ${[9, 14.5, 30.5, 36].map((x) => `<rect class="ko" x="${x}" y="28.5" width="3" height="7.5" rx="1.5"/>`).join("")}</g>
  <g data-part="top"><path class="gap" d="${TOP}"/><path d="${TOP}"/>${[19.5, 25.5].map((x) => `<rect class="ko" x="${x}" y="12" width="3" height="7.5" rx="1.5"/>`).join("")}</g>`,
  line: `
  <g data-part="base"><path class="s" d="${LEFT}"/><path class="s" d="${RIGHT}"/><path d="M11 29 V35 M17 29 V35 M31 29 V35 M37 29 V35"/></g>
  <g data-part="top"><path class="s ac" d="${TOP}"/><path d="M21 13 V19 M27 13 V19"/></g>`,
  parts: { base: null, top: null },
  glass: { front: ["base"], back: ["top"] },
  motion: [
    { verb: "slide", part: "top", by: [0, -6], hold: 120 },
    { verb: "press", part: "base", depth: 1.2, delay: 560, sfx: "none" },
  ],
  pen: { 0: [37.4, 6.2], 1: [20.6, 6.2] },
};
