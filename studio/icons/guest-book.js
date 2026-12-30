import { solid } from "./kit.js";
const C = { base: "#2FB383", shade: "#1F855F", light: "#CBEFDF", ribbon: "#F2B53A" };
const P = { base: "#FFFDF7", shade: "#E3DCCB", ink: "#C9BFAE" };
const COVER = "M7 12 H41 A3 3 0 0 1 44 15 V38 A3 3 0 0 1 41 41 H7 A3 3 0 0 1 4 38 V15 A3 3 0 0 1 7 12 Z";
const LEFT = "M24 11 C20 8.5 12 8.5 7 10 V37 C12 35.5 20 35.5 24 38 Z";
const RIGHT = "M24 11 C28 8.5 36 8.5 41 10 V37 C36 35.5 28 35.5 24 38 Z";
// Signature lines: one guest per line.
const lines = (x, ys) => ys.map((y, i) => `<rect class="dt" x="${x}" y="${y}" width="${i % 2 ? 9 : 12}" height="2" rx="1" fill="${P.ink}"/>`).join("");
export default {
  name: "guest-book", label: "Guest book", group: "Front desk", story: "Page turns over the spine", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(COVER, C)}
  <path d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z" fill="${C.ribbon}"/>
  <path d="${LEFT}" fill="${P.base}"/>${lines(10, [15, 20, 25, 30])}
  <path d="${RIGHT}" fill="${P.base}"/>${lines(27, [15, 20])}
  <g data-part="leaf"><path d="${RIGHT}" fill="${P.base}"/>${lines(27, [15, 20, 25, 30])}</g>
  <path class="dt" d="M24 11.5 V37.5" stroke="${P.shade}" stroke-width="1.6"/>
  <path data-part="leafBack" d="${RIGHT}" fill="${P.shade}" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${COVER}"/>
  <path class="gap" d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z"/><path d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z"/>
  <path class="ko" d="${LEFT}"/><path class="ko" d="${RIGHT}"/>
  ${[15, 20, 25, 30].map((y, i) => `<rect class="dt" x="10" y="${y}" width="${i % 2 ? 9 : 12}" height="2" rx="1"/>`).join("")}
  <g data-part="leaf"><path class="ko" d="${RIGHT}"/>${[15, 20, 25, 30].map((y, i) => `<rect class="dt" x="27" y="${y}" width="${i % 2 ? 9 : 12}" height="2" rx="1"/>`).join("")}</g>
  <rect x="23.2" y="11" width="1.6" height="27" rx=".8"/>
  <g data-part="leafBack" opacity="0"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/></g>`,
  line: `
  <path class="s" d="${COVER}"/><path class="s" d="M30 35 H33.5 V44 L31.75 42.4 L30 44 Z"/>
  <path class="s lt" d="${LEFT}"/><path class="dt" d="M10.5 16 H21 M10.5 21 H19"/>
  <path class="s lt" d="${RIGHT}"/>
  <g data-part="leaf"><path class="s lt" d="${RIGHT}"/><path class="dt" d="M27.5 16 H38 M27.5 21 H36"/></g>
  <path data-part="leafBack" class="s lt" d="${RIGHT}" opacity="0"/>`,
  parts: { leaf: null, leafBack: null },
  motion: [{ verb: "open", part: "leaf", hinge: [24, 24], mode: "fold", axis: "x", fold: -1, back: "leafBack", hold: 300, material: "paper" }],
  pen: { 0: [89, 7.4], 1: "M31.75 36.3 L31.75 42.7", 2: [5.6, 6.4] },
};
