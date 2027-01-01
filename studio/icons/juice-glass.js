import { solid, gloss } from "./kit.js";
const C = { base: "#FF8F1F", shade: "#D96A00", light: "#FFE6C7", flesh: "#FFC25C", glass: "#FFF8EE", glassShade: "#E8D9C4", juice: "#FFA53A" };
// An orange half, cut side down, held over a tumbler. It is squeezed, juice runs down and the
// glass fills. The orange is two groups: the outer one carries the pour, the inner one takes
// the squeeze, so the two motions do not override each other.
// Half an orange, cut face to the viewer: rind half-disc with the flesh inside it.
const ORANGE = "M12.5 15.5 A11.5 11.5 0 0 1 35.5 15.5 A1 1 0 0 1 34.5 16.5 H13.5 A1 1 0 0 1 12.5 15.5 Z";
const FLESH = "M16.5 15.5 A7.5 7.5 0 0 1 31.5 15.5 Z";
const GLASS = "M13.5 20 H34.5 L32.4 41.5 A2.5 2.5 0 0 1 29.9 44 H18.1 A2.5 2.5 0 0 1 15.6 41.5 Z";
const JUICE = "M14.9 25.5 H33.1 L32.4 41.5 A2.5 2.5 0 0 1 29.9 44 H18.1 A2.5 2.5 0 0 1 15.6 41.5 Z";
export default {
  name: "juice-glass", label: "Juice glass", group: "Drinks", story: "Orange squeezed, juice fills the glass", color: C.base, accent: C.flesh,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(GLASS, { base: C.glass, shade: C.glassShade }, 1.4)}
  <path data-part="juice" d="${JUICE}" fill="${C.juice}"/>
  <rect class="hl" x="17" y="23" width="2" height="15" rx="1" fill="#fff" opacity=".6"/>
  <rect data-part="stream" x="22.8" y="16.5" width="2.4" height="10.5" rx="1.2" fill="${C.juice}" opacity="0"/>
  <g data-part="orange"><g data-part="squeeze">${solid(ORANGE, C, 0)}
    <path d="${FLESH}" fill="${C.flesh}"/>
    <path class="dt" d="M24 15 V9 M24 15 L19 11.5 M24 15 L29 11.5" stroke="${C.light}" stroke-width="1.2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <path d="${GLASS}"/><path class="ko" d="M16 22.5 H32 L30.4 40 A1.5 1.5 0 0 1 28.9 41.5 H19.1 A1.5 1.5 0 0 1 17.6 40 Z"/>
  <path data-part="juice" d="M17.1 26.5 H30.9 L30.4 40 A1.5 1.5 0 0 1 28.9 41.5 H19.1 A1.5 1.5 0 0 1 17.6 40 Z"/>
  <rect data-part="stream" x="22.8" y="16.5" width="2.4" height="10.5" rx="1.2" opacity="0"/>
  <g data-part="orange"><g data-part="squeeze"><path d="${ORANGE}"/><path class="ko" d="${FLESH}"/></g></g>`,
  line: `
  <path class="s lt" d="${GLASS}"/>
  <path data-part="juice" class="s" d="${JUICE}"/>
  <rect data-part="stream" class="s" x="22.5" y="16.5" width="3" height="10" rx="1.5" opacity="0"/>
  <g data-part="orange"><g data-part="squeeze"><path class="s" d="${ORANGE}"/><path class="s ac" d="${FLESH}"/><path class="dt" d="M24 15 V11"/></g></g>`,
  glass: { filled: true },
  parts: { juice: null, stream: null, orange: null, squeeze: "orange" },
  motion: [
    { verb: "press", sfx: "none", part: "squeeze", depth: 2, hold: 900 },
    { verb: "pour", part: "orange", pivot: [24, 16], angle: 0, stream: "stream", fill: "juice", hold: 750, delay: 60 },
  ],
  pen: { 0: [12.8, 6.2], 2: "M24 17.8 L24 25.2" },
};
