import { solid, gloss } from "./kit.js";
const C = { base: "#FF4D6D", shade: "#D6294B", light: "#FFD6DE" };
// A scalloped sale sticker: 12 bumps round a circle, with a percent sign made of shapes.
const pt = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(24 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const SEAL = `M${pt(16, -90)} ${Array.from({ length: 12 }, (_, i) => `A4.6 4.6 0 0 1 ${pt(16, -90 + (i + 1) * 30)}`).join(" ")} Z`;
const ring = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const SLASH = "M29.3 15.7 A1.6 1.6 0 0 1 31.6 17.9 L18.7 32.3 A1.6 1.6 0 0 1 16.4 30.1 Z";
export default {
  name: "discount-percent", label: "Discount", group: "Payments", story: "Sale sticker spins round", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="seal">${solid(SEAL, C, 1.6)}
    <path class="dt" d="${ring(24, 24, 13)}" fill="none" stroke="${C.light}" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="1.6 2.2"/>
    <path d="${ring(18.5, 18.5, 3)}" fill="${C.light}"/><path d="${ring(29.5, 29.5, 3)}" fill="${C.light}"/><path d="${SLASH}" fill="${C.light}"/>
    ${gloss(15, 9.5, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="seal"><path d="${SEAL}"/>
    <path class="ko" d="${ring(18.5, 18.5, 3.2)}"/><path class="ko" d="${ring(29.5, 29.5, 3.2)}"/><path class="ko" d="${SLASH}"/></g>`,
  line: `
  <g data-part="seal"><path class="s" d="${SEAL}"/>
    <path class="s lt" d="${ring(18.5, 18.5, 2.6)}"/><path class="s lt" d="${ring(29.5, 29.5, 2.6)}"/><path d="M30 17 L18 31"/></g>`,
  parts: { seal: null },
  motion: [{ verb: "spin", part: "seal", pivot: [24, 24], turns: 1, duration: 950, sound: "whoosh" }],
  pen: {},
};
