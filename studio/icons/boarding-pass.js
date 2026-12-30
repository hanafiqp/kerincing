import { solid } from "./kit.js";
const C = { base: "#FAF7F0", shade: "#D9D1C1", ink: "#8D93A1", accent: "#6E7BFF" };
// Pass and stub meet on the dotted seam at x 31, with a half notch on each side.
const MAIN = "M7 12 H29 A2 2 0 0 0 31 14 V34 A2 2 0 0 0 29 36 H7 A3 3 0 0 1 4 33 V15 A3 3 0 0 1 7 12 Z";
const STUB = "M31 14 A2 2 0 0 0 33 12 H39 A3 3 0 0 1 42 15 V33 A3 3 0 0 1 39 36 H33 A2 2 0 0 0 31 34 Z";
const PLANE = "M8.5 22.6 L10.5 22.6 L12 24 H15 L12.6 17.5 H15.4 L20 24 H24.2 A1.3 1.3 0 0 1 24.2 26.6 H20 L15.4 33 H12.6 L15 26.6 H12 L10.5 28 H8.5 L9.6 25.3 Z";
const bar = (x, w) => `<rect class="dt" x="${x}" y="18" width="${w}" height="13" fill="${C.ink}"/>`;
export default {
  name: "boarding-pass", label: "Boarding pass", group: "Travel", story: "Stub tears off at the gate", color: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pass">
    <g data-part="main">${solid(MAIN, C, 1.5)}
      <path d="${PLANE}" fill="${C.accent}"/>
      <rect class="dt" x="8" y="30.5" width="14" height="1.8" rx=".9" fill="${C.ink}" opacity=".6"/>
      <rect class="dt" x="8" y="15" width="9" height="1.8" rx=".9" fill="${C.ink}"/>
      <g class="dt" fill="${C.shade}">${[15, 18.5, 22, 25.5, 29, 32.5].map((y) => `<rect x="30.2" y="${y}" width="1.6" height="1.8" rx=".6"/>`).join("")}</g></g>
    <g data-part="stub">${solid(STUB, C, 1.5)}
      ${bar(34.5, 1.2)}${bar(36.4, 0.8)}${bar(37.9, 1.6)}${bar(40.1, 0.8)}</g>
  </g>
</svg>`,
  glyph: `
  <g data-part="pass">
    <g data-part="main"><path d="${MAIN}"/><path class="ko" d="${PLANE}"/>
      <rect class="ko dt" x="8" y="15" width="9" height="1.8" rx=".9"/><rect class="ko dt" x="8" y="30.5" width="14" height="1.8" rx=".9"/></g>
    <g data-part="stub"><path class="gap" d="${STUB}"/><path d="${STUB}"/>
      ${[[34.5, 1.2], [36.4, 0.8], [37.9, 1.6], [40.1, 0.8]].map(([x, w]) => `<rect class="ko dt" x="${x}" y="18" width="${w}" height="13"/>`).join("")}</g>
  </g>`,
  line: `
  <g data-part="pass">
    <g data-part="main"><path class="s lt" d="${MAIN}"/>
      <path d="M10 25.3 H24.5 M13.5 18.5 L18.5 25.3 L13.5 32 M9.5 22.5 L11.5 25.3 L9.5 28"/>
      <path class="dt" d="M8 15.5 H16"/></g>
    <g data-part="stub"><path class="s" d="${STUB}"/><path class="dt" d="M34.8 19 V30 M38.3 19 V30"/></g>
  </g>`,
  parts: { pass: null, main: "pass", stub: "pass" },
  motion: [{ verb: "tear", a: "main", b: "stub", whole: "pass", hingeA: [31, 36], hingeB: [31, 36], angleA: -3, angleB: 8, driftB: [1, 3] }],
  pen: { 0: [9.8, 6.9], 3: [15.2, 6.2] },
};
