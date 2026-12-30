import { solid } from "./kit.js";
const C = { base: "#3F7BF2", shade: "#2A5BC4", paper: "#FBF8F1", paperShade: "#DCD5C6", ink: "#9AA1B0" };
// Open spread, seen flat: the right page turns over the fold to the left, showing its back.
const LEFT = "M9 8 H24 V40 H9 A3 3 0 0 1 6 37 V11 A3 3 0 0 1 9 8 Z";
const RIGHT = "M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z";
const lines = (x, ys, w) => ys.map((y) => `<rect class="dt" x="${x}" y="${y}" width="${w}" height="1.4" rx=".7" fill="${C.ink}"/>`).join("");
export default {
  name: "newspaper", label: "Newspaper", group: "Concierge", story: "Page turns over the fold", color: C.base,
  body: "paper", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LEFT, { base: C.paper, shade: C.paperShade }, 1.5)}
  <rect x="9" y="12" width="12" height="3.5" rx="1.5" fill="${C.base}"/>
  <rect x="9" y="19" width="12" height="8" rx="1.5" fill="${C.base}" opacity=".55"/>${lines(9, [30.5, 34], 12)}
  <g data-part="page">${solid(RIGHT, { base: C.paper, shade: C.paperShade }, 1.5)}
    <rect x="27" y="12" width="12" height="9" rx="1.5" fill="${C.base}" opacity=".55"/>
    <rect x="27" y="24" width="12" height="3.5" rx="1.5" fill="${C.base}"/>${lines(27, [30.5, 34], 12)}
    <rect class="sh" x="24" y="8" width="1.6" height="32" fill="${C.paperShade}"/></g>
  <g data-part="pageBack" opacity="0">${solid(RIGHT, { base: C.paper, shade: C.paperShade }, 1.5)}
    <rect x="27" y="12" width="12" height="3.5" rx="1.5" fill="${C.base}"/>
    <rect x="27" y="19" width="12" height="15" rx="1.5" fill="${C.base}" opacity=".55"/></g>
</svg>`,
  glyph: `
  <path d="${LEFT}"/><rect class="ko" x="9" y="12" width="12" height="3.5" rx="1.5"/><rect class="ko" x="9" y="19" width="12" height="8" rx="1.5"/>
  <rect class="ko dt" x="9" y="30.5" width="12" height="1.4" rx=".7"/><rect class="ko dt" x="9" y="34" width="12" height="1.4" rx=".7"/>
  <g data-part="page"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/>
    <rect class="ko" x="27" y="12" width="12" height="9" rx="1.5"/><rect class="ko" x="27" y="24" width="12" height="3.5" rx="1.5"/>
    <rect class="ko dt" x="27" y="30.5" width="12" height="1.4" rx=".7"/><rect class="ko dt" x="27" y="34" width="12" height="1.4" rx=".7"/></g>
  <g data-part="pageBack" opacity="0"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/>
    <rect class="ko" x="27" y="12" width="12" height="3.5" rx="1.5"/><rect class="ko" x="27" y="19" width="12" height="15" rx="1.5"/></g>`,
  line: `
  <path class="s lt" d="${LEFT}"/><rect class="s" x="9" y="12" width="12" height="3.5" rx="1.75"/><path d="M9.5 21 H20.5"/><path class="dt" d="M9.5 25 H20.5 M9.5 29 H17"/>
  <g data-part="page"><path class="s lt" d="${RIGHT}"/><rect class="s" x="27" y="12" width="12" height="9" rx="2"/><path d="M27.5 25 H38.5"/><path class="dt" d="M27.5 29 H38.5 M27.5 33 H34"/></g>
  <g data-part="pageBack" opacity="0"><path class="s lt" d="${RIGHT}"/><rect class="s" x="27" y="12" width="12" height="3.5" rx="1.75"/><path d="M27.5 21 H38.5"/><path class="dt" d="M27.5 25 H38.5"/></g>`,
  parts: { page: null, pageBack: null },
  motion: [{ verb: "open", sfx: "rustle", part: "page", hinge: [24, 24], mode: "fold", axis: "x", fold: -1, back: "pageBack", hold: 600, material: "paper" }],
  pen: { 0: [1.4, 6.9], 1: "M19.7 13.75 L10.3 13.75", 4: [32, 6.9], 9: "M37.7 13.75 L28.3 13.75" },
};
