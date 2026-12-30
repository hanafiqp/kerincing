import { solid } from "./kit.js";
const C = { base: "#9B6BFF", shade: "#7443D6", light: "#FFF1DC", deep: "#5B34B5" };
// Pullover hoodie, front view, hood up and empty. The hood is behind the shoulders, so it flops back out of sight.
const HOOD = "M13.4 24 C11 11.4 15 4 24 4 C33 4 37 11.4 34.6 24 Z";
const FACE = "M18 22 C16.2 13.6 19 9 24 9 C29 9 31.8 13.6 30 22 C27.4 25 20.6 25 18 22 Z";
const BODY = "M17 18.4 C19 23.6 29 23.6 31 18.4 L36.4 21.6 V41 A2 2 0 0 1 34.4 43 H13.6 A2 2 0 0 1 11.6 41 V21.6 Z";
const SLEEVE = "M9.6 23.4 A4.2 4.2 0 0 1 18 23.4 V39 A2.6 2.6 0 0 1 15.4 41.6 H12.2 A2.6 2.6 0 0 1 9.6 39 Z";
const POCKET = "M19 32.6 H29 L32 39.6 H16 Z";
const L = `transform="rotate(16 14 22)"`, R = `transform="translate(48 0) scale(-1 1) rotate(16 14 22)"`;
const sleeves = (x) => [L, R].map((a) => `<g ${a}><path ${x} d="${SLEEVE}"/></g>`).join("");
export default {
  name: "hoodie", label: "Hoodie", group: "Clothing", story: "Hood flops down, pops back up", color: C.base, accent: C.deep,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hood"><path d="${HOOD}" fill="${C.base}"/><path d="${FACE}" fill="${C.deep}"/></g>
  ${sleeves(`fill="${C.shade}"`)}
  ${solid(BODY, C, 1)}
  <path d="${POCKET}" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.6" stroke-linejoin="round"/>
  <g data-part="strings" fill="none" stroke="${C.light}" stroke-width="2.2" stroke-linecap="round"><path d="M20.6 23.6 V29.6 M27.4 23.6 V28.4"/></g>
</svg>`,
  glyph: `
  <g data-part="hood"><path d="${HOOD}"/><path class="ko" d="${FACE}"/></g>
  ${sleeves("")}
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="ko" d="M18.4 32 H29.6 L32.8 39.6 H31 L28.4 33.6 H19.6 L17 39.6 H15.2 Z"/>
  <g data-part="strings"><rect class="ko" x="19.6" y="23" width="2" height="6.6" rx="1"/><rect class="ko" x="26.4" y="23" width="2" height="6.6" rx="1"/></g>`,
  line: `
  <g data-part="hood"><path class="s" d="${HOOD}"/><path class="s ac" d="${FACE}"/></g>
  ${sleeves(`class="s"`)}
  <path class="s" d="${BODY}"/>
  <path d="M16.4 38.6 L19 33 H29 L31.6 38.6"/>
  <g data-part="strings"><path d="M20.8 24 V27.6 M27.2 24 V27.6"/></g>`,
  parts: { hood: null, strings: null },
  motion: [
    { verb: "open", part: "hood", hinge: [24, 23], mode: "fold", fold: 0.3, flop: 0.25, hold: 420, material: "soft", sfx: "swoosh" },
    { verb: "ring", part: "strings", pivot: [24, 22.5], amp: 14, cycles: 2, tone: "none", delay: 180 },
  ],
  pen: { 0: [34.4, 5.7], 4: [30.2, 6.8] },
};
