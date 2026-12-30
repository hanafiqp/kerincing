import { solid, gloss } from "./kit.js";
const C = { base: "#8D6DF0", shade: "#6A4BCB", light: "#E6DEFF", milk: "#FFFDF4", milkShade: "#E6E0F5" };
// Measuring jug: spout top-left, loop handle right, milk seen through a window with level marks. It tips and pours.
const BODY = "M9 7 L15 8.5 H34 V39 A4 4 0 0 1 30 43 H19 A4 4 0 0 1 15 39 V14 Z";
const MILK = "M18 18 H31 V38 A2 2 0 0 1 29 40 H20 A2 2 0 0 1 18 38 Z";
const HANDLE = "M34 13 H38.5 A3.5 3.5 0 0 1 42 16.5 V27.5 A3.5 3.5 0 0 1 38.5 31 H34";
const HANDLE_G = "M34 11.4 H38.5 A5.1 5.1 0 0 1 43.6 16.5 V27.5 A5.1 5.1 0 0 1 38.5 32.6 H34 V29.4 H38.5 A1.9 1.9 0 0 0 40.4 27.5 V16.5 A1.9 1.9 0 0 0 38.5 14.6 H34 Z";
export default {
  name: "measuring-cup", label: "Measuring cup", group: "Kitchen", story: "Jug tips, milk pours from the spout", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="stream" x="3.8" y="12.6" width="2.4" height="23" rx="1.2" fill="${C.milk}" opacity="0"/>
  <g data-part="cup">
    <path d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3.2" stroke-linejoin="round"/>
    ${solid(BODY, C, 1.6)}
    <path d="${MILK}" fill="${C.milk}"/>
    <path d="M18 24 H22 M18 30 H22" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <rect class="dt" x="18" y="18" width="13" height="2" fill="${C.milkShade}"/>
    ${gloss(17, 11, 10)}</g>
</svg>`,
  glyph: `
  <rect data-part="stream" x="3.8" y="12.6" width="2.4" height="23" rx="1.2" opacity="0"/>
  <g data-part="cup">
    <path d="${HANDLE_G}"/><path d="${BODY}"/><path class="ko" d="${MILK}"/>
    <rect x="18" y="23.2" width="4.5" height="1.8" rx=".9"/><rect class="dt" x="18" y="29.2" width="4.5" height="1.8" rx=".9"/></g>`,
  line: `
  <path data-part="stream" d="M5 12.6 V35.6" opacity="0"/>
  <g data-part="cup">
    <path d="${HANDLE}"/>
    <path class="s" d="${BODY}"/><path class="s lt" d="${MILK}"/>
    <path d="M18.5 25 H22.5"/><path class="dt" d="M18.5 31.5 H22.5"/></g>`,
  parts: { stream: null, cup: null },
  // Tilted -22deg about (20, 20), the spout tip lands near (5, 12): the stream starts there.
  motion: [{ verb: "pour", part: "cup", pivot: [20, 20], angle: -22, hold: 750, stream: "stream" }],
  pen: { 2: [13.4, 7.4] },
};
