import { solid } from "./kit.js";
const C = { base: "#FF6FA5", shade: "#D94A80", light: "#FFDCEA", frame: "#6B7280", tyre: "#3A3F4B" };
// Pram, side view: round basket, hood over the head end, push handle rising from the same end, two wheels.
const BASKET = "M7 22 H37 C37 30 31 35 22 35 C13 35 7 30 7 22 Z";
const HOOD = "M21 22 V7.5 A14.5 14.5 0 0 1 35.5 22 Z";
const HANDLE = "M35.4 24.6 L40.4 10.6 A1.3 1.3 0 0 1 42.9 11.4 L37.9 25.4 Z";
const GRIP = "M38.6 9.6 A2.2 2.2 0 0 1 42.6 8 L44 9.2 A2.2 2.2 0 0 1 40.4 11.8 Z";
const wheel = (part, cx, extra = "") => `<g data-part="${part}"><circle cx="${cx}" cy="39.5" r="4.3" fill="${C.tyre}"/>${extra}
    <rect class="dt" x="${cx - 0.7}" y="36" width="1.4" height="7" rx=".7" fill="${C.light}"/><circle cx="${cx}" cy="39.5" r="1.3" fill="${C.light}"/></g>`;
export default {
  name: "stroller", label: "Stroller", group: "Concierge", story: "Hood folds down, wheels turn", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M14 33 L12.5 38 M30 33 L31.5 38" stroke="${C.frame}" stroke-width="2" stroke-linecap="round"/>
  <path d="${HANDLE}" fill="${C.frame}"/><path d="${GRIP}" fill="${C.shade}"/>
  ${solid(BASKET, C, 1.5)}
  <rect class="dt" x="10" y="25" width="24" height="1.8" rx=".9" fill="${C.light}" opacity=".7"/>
  <g data-part="hood">${solid(HOOD, C, 0)}
    <path class="dt" d="M21 12 A10 10 0 0 1 31 22 M21 17 A5 5 0 0 1 26 22" fill="none" stroke="${C.shade}" stroke-width="1.4"/></g>
  ${wheel("wheelB", 12.5)}
  ${wheel("wheelF", 31.5)}
</svg>`,
  glyph: `
  <path d="M13 33 H15.2 L13.6 38.4 H11.4 Z M29 33 H31.2 L32.6 38.4 H30.4 Z"/>
  <path d="${HANDLE}"/><path d="${GRIP}"/>
  <path class="gap" d="${BASKET}"/><path d="${BASKET}"/>
  <g data-part="hood"><path class="gap" d="${HOOD}"/><path d="${HOOD}"/></g>
  <g data-part="wheelB"><circle class="gap" cx="12.5" cy="39.5" r="4.3"/><circle cx="12.5" cy="39.5" r="4.3"/><circle class="ko" cx="12.5" cy="39.5" r="1.4"/></g>
  <g data-part="wheelF"><circle class="gap" cx="31.5" cy="39.5" r="4.3"/><circle cx="31.5" cy="39.5" r="4.3"/><circle class="ko" cx="31.5" cy="39.5" r="1.4"/></g>`,
  line: `
  <path d="M37.6 24 L42 11.5"/>
  <path class="s" d="${BASKET}"/>
  <g data-part="hood"><path class="s" d="${HOOD}"/></g>
  <g data-part="wheelB"><circle class="s lt" cx="12.5" cy="39.5" r="3.8"/><circle class="dot" cx="12.5" cy="39.5" r="1"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="31.5" cy="39.5" r="3.8"/><circle class="dot" cx="31.5" cy="39.5" r="1"/></g>`,
  parts: { hood: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "open", part: "hood", hinge: [21, 22], angle: 55, hold: 420, material: "soft" },
    { verb: "spin", sfx: "squeak", part: "wheelB", pivot: [12.5, 39.5], turns: 1, duration: 800, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: [31.5, 39.5], turns: 1, duration: 800, sound: "none" },
  ],
  pen: { 1: [2, 5.7], 2: [23.6, 5.6] },
};
