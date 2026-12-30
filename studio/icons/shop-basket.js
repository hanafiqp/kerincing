import { solid, gloss } from "./kit.js";
const C = { base: "#E5484D", shade: "#B92D33", light: "#FFDADB", apple: "#7BC74D", appleShade: "#55A02E", leaf: "#3E8A22" };
// Plastic hand basket seen from the front: a wide rim, slotted sides and a carry handle standing up.
const BODY = "M8.5 22 H39.5 L37.2 40.6 A3 3 0 0 1 34.2 43.2 H13.8 A3 3 0 0 1 10.8 40.6 Z";
const RIM = "M8 19 H40 A2 2 0 0 1 42 21 V22.5 A2 2 0 0 1 40 24.5 H8 A2 2 0 0 1 6 22.5 V21 A2 2 0 0 1 8 19 Z";
const HANDLE = "M13 20 V14 A6 6 0 0 1 19 8 H29 A6 6 0 0 1 35 14 V20 H31.6 V14 A2.6 2.6 0 0 0 29 11.4 H19 A2.6 2.6 0 0 0 16.4 14 V20 Z";
const HANDLE_L = "M14.7 20 V14 A4.3 4.3 0 0 1 19 9.7 H29 A4.3 4.3 0 0 1 33.3 14 V20";
const APPLE = "M22 13.5 C25 13.5 27.5 15.5 27.5 19 C27.5 22.5 25 25 22 25 C19 25 16.5 22.5 16.5 19 C16.5 15.5 19 13.5 22 13.5 Z";
export default {
  name: "shop-basket", label: "Shopping basket", group: "Shopping", story: "Handle folds down, apple pops up", color: C.base, accent: C.apple,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="apple">${solid(APPLE, { base: C.apple, shade: C.appleShade }, 1)}
    <path d="M22 14 C22.5 11.5 24 10.5 26 10.5 C25.6 12.4 24.4 13.6 22 14 Z" fill="${C.leaf}"/></g>
  ${solid(BODY, C, 1.6)}
  <path class="dt" d="M14.5 28 h3 v10 h-3 Z M22.5 28 h3 v10 h-3 Z M30.5 28 h3 v10 h-3 Z" fill="${C.shade}"/>
  <path d="${RIM}" fill="${C.shade}"/>
  ${gloss(11, 20.2, 12)}
  <g data-part="handle"><path d="${HANDLE}" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="apple"><path class="gap" d="${APPLE}"/><path d="${APPLE}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="ko" d="M14.5 28 h3 v10 h-3 Z M22.5 28 h3 v10 h-3 Z M30.5 28 h3 v10 h-3 Z"/>
  <path class="gap" d="${RIM}"/><path d="${RIM}"/>
  <g data-part="handle"><path class="gap" d="${HANDLE}"/><path d="${HANDLE}"/></g>`,
  line: `
  <g data-part="apple"><path class="s ac" d="${APPLE}"/></g>
  <path class="s" d="${BODY}"/><path d="M19 29 V37 M29 29 V37"/>
  <path class="s" d="${RIM}"/>
  <g data-part="handle"><path d="${HANDLE_L}"/></g>`,
  parts: { apple: null, handle: null },
  motion: [{ verb: "open", part: "handle", hinge: [24, 21], mode: "fold", fold: -0.55, hold: 380, reveal: "apple", revealBy: -5, material: "hard" }],
  pen: { 1: [38, 6.9], 3: "M7.3 21.75 L40.7 21.75" },
};
