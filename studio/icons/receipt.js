import { solid } from "./kit.js";
const C = { base: "#FAF7F0", shade: "#D9D1C1", ink: "#8D93A1", accent: "#14B8A6" };
const TOP = "M14 5 H34 A2 2 0 0 1 36 7 V29 L34 30.2 L32 29 L30 30.2 L28 29 L26 30.2 L24 29 L22 30.2 L20 29 L18 30.2 L16 29 L14 30.2 L12 29 V7 A2 2 0 0 1 14 5 Z";
const STUB = "M12 29 L14 30.2 L16 29 L18 30.2 L20 29 L22 30.2 L24 29 L26 30.2 L28 29 L30 30.2 L32 29 L34 30.2 L36 29 V41 L34 43 L32 41 L30 43 L28 41 L26 43 L24 41 L22 43 L20 41 L18 43 L16 41 L14 43 L12 41 Z";
const TOP_R = "M15 5 H33 A3 3 0 0 1 36 8 V29 L34 30.2 L32 29 L30 30.2 L28 29 L26 30.2 L24 29 L22 30.2 L20 29 L18 30.2 L16 29 L14 30.2 L12 29 V8 A3 3 0 0 1 15 5 Z"; // rounder copy for glyph/line
const bar = (x, w) => `<rect class="dt" x="${x}" y="33.5" width="${w}" height="5" fill="${C.ink}"/>`;
export default {
  name: "receipt", label: "Receipt", group: "Front desk", story: "Bottom strip tears off", color: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(6 24 24)"><g data-part="receipt">
    <g data-part="top">${solid(TOP, C, 1.5)}
      <rect class="dt" x="16" y="10" width="12" height="2" rx="1" fill="${C.ink}"/>
      <rect class="dt" x="16" y="15" width="16" height="2" rx="1" fill="${C.ink}" opacity=".55"/>
      <rect class="dt" x="16" y="19" width="10" height="2" rx="1" fill="${C.ink}" opacity=".55"/>
      <rect x="16" y="23.5" width="16" height="3" rx="1.5" fill="${C.accent}"/></g>
    <g data-part="stub">${solid(STUB, C, 1.5)}
      ${bar(16, 1.2)}${bar(18.4, 0.8)}${bar(20.2, 1.8)}${bar(23, 0.8)}${bar(25, 1.4)}${bar(27.6, 0.8)}${bar(29.4, 1.6)}${bar(31.8, 0.8)}</g>
  </g></g>
</svg>`,
  glyph: `
  <g transform="rotate(6 24 24)"><g data-part="receipt">
    <g data-part="top"><path d="${TOP_R}"/>
      <rect class="ko" x="16" y="9" width="12" height="3" rx="1.5"/>
      <rect class="ko dt" x="16" y="15" width="16" height="2" rx="1"/><rect class="ko dt" x="16" y="18.5" width="10" height="2" rx="1"/>
      <rect class="ko" x="16" y="23" width="16" height="3" rx="1.5"/></g>
    <g data-part="stub"><path class="gap" d="M13 29.6 L14 30.2 L16 29 L18 30.2 L20 29 L22 30.2 L24 29 L26 30.2 L28 29 L30 30.2 L32 29 L34 30.2 L35 29.6"/><path d="${STUB}"/>
      <path class="ko dt" d="M16 33.5 h1.6 v5 h-1.6 Z M19.4 33.5 h1 v5 h-1 Z M22.2 33.5 h2 v5 h-2 Z M26 33.5 h1 v5 h-1 Z M28.8 33.5 h1.6 v5 h-1.6 Z M31.4 33.5 h0.8 v5 h-0.8 Z"/></g>
  </g></g>`,
  line: `
  <g transform="rotate(6 24 24)"><g data-part="receipt">
    <g data-part="top"><path class="s lt" d="${TOP_R}"/><path d="M16.5 10.5 H27.5"/><path class="dt" d="M16.5 15 H31.5 M16.5 18.5 H25.5"/><rect class="s" x="16" y="22" width="16" height="4" rx="2"/></g>
    <g data-part="stub"><path class="s lt" d="${STUB}"/><path class="dt" d="M17 34 V38 M21.5 34 V38 M26.5 34 V38 M31 34 V38"/></g>
  </g></g>`,
  parts: { receipt: null, top: "receipt", stub: "receipt" },
  motion: [{ verb: "tear", a: "top", b: "stub", whole: "receipt", hingeA: [36, 29.5], hingeB: [12, 30], angleA: -3, angleB: 14, driftB: [1, 3] }],
  pen: { 0: [24.2, 6.9], 3: "M30.7 24 L17.3 24" },
};
