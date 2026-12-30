import { solid, gloss } from "./kit.js";
const C = { base: "#FF6F5B", shade: "#D24A38", light: "#FFDCD5", soup: "#FFC15E", soupShade: "#E79A2C" };
// Soup ladle seen from the side: deep round bowl, long handle with a hanging hook. It tips and soup pours from the far lip.
const BOWL = "M6 34 H26 A10 10 0 0 1 6 34 Z";
const SOUP = "M6 34 A10 2.6 0 1 0 26 34 A10 2.6 0 1 0 6 34 Z";
const HANDLE = "M21.8 31.85 L34.8 6.85 A2.5 2.5 0 0 1 39.2 9.15 L26.2 34.15 Z";
export default {
  name: "ladle", label: "Ladle", group: "Kitchen", story: "Ladle tips, soup pours out", color: C.base, accent: "#eaa33c",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="stream" x="4.7" y="38.5" width="2.6" height="6.5" rx="1.3" fill="${C.soup}" opacity="0"/>
  <g data-part="ladle">
    ${solid(HANDLE, C, 1)}
    <circle class="dt" cx="37" cy="8" r="1.1" fill="${C.shade}"/>
    ${solid(BOWL, C, 1.4)}
    <path d="${SOUP}" fill="${C.soup}"/>
    <path class="dt" d="M10 33.6 A7 1.4 0 0 0 20 34.6" fill="none" stroke="${C.soupShade}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(10, 38.5, 5)}</g>
</svg>`,
  glyph: `
  <rect data-part="stream" x="4.7" y="38.5" width="2.6" height="6.5" rx="1.3" opacity="0"/>
  <g data-part="ladle">
    <path d="${HANDLE}"/><circle class="ko dt" cx="37" cy="8" r="1.2"/>
    <path class="gap" d="${BOWL}"/><path d="${BOWL}"/><path class="ko" d="${SOUP}"/></g>`,
  line: `
  <path data-part="stream" class="liq" d="M6 38.5 V44.5" opacity="0"/>
  <g data-part="ladle">
    <path class="s" d="${HANDLE}"/>
    <path class="s" d="${BOWL}"/><path class="s lt" d="${SOUP}"/></g>`,
  parts: { stream: null, ladle: null },
  // Tilted -22deg about the bowl, the left lip lands near (6, 38): the stream starts there.
  motion: [{ verb: "pour", part: "ladle", pivot: [16, 36], angle: -22, hold: 700, stream: "stream" }],
  pen: { 1: "M24.6 31.85 L37.42 7.2", 2: [25.4, 6.2], 3: "M7.3 33.97 L24.7 33.97" },
};
