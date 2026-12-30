import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFE9D6", hand: "#7A2E0E" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Sports stopwatch: round case, a press crown on a stem at 12, a small reset button at 2 o'clock.
const CASE = disc(24, 27.5, 15);
const FACE = disc(24, 27.5, 11);
const CAP = "M19 4 H29 A2.5 2.5 0 0 1 29 9 H19 A2.5 2.5 0 0 1 19 4 Z";
const STEM = `x="21.5" y="7" width="5" height="7" rx="1"`;
const SIDE = `x="33" y="12.8" width="5.5" height="4.6" rx="1.6" transform="rotate(45 35.75 15.1)"`;
const marks = [0, 90, 180, 270].map((a) => `<rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" fill="${C.shade}" transform="rotate(${a} 24 27.5)"/>`).join("");
export default {
  name: "stopwatch", label: "Stopwatch", group: "Time", story: "Crown clicks, hand sweeps a lap", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${SIDE} fill="${C.shade}"/>
  <g data-part="crown"><rect ${STEM} fill="${C.shade}"/>${solid(CAP, C, 1.2)}</g>
  ${solid(CASE, C)}
  <path d="${FACE}" fill="${C.light}"/>${marks}
  <path class="hl" d="M14.6 24 A9.6 9.6 0 0 1 19.5 18.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>
  <path data-part="hand" d="M24 27.5 V18.8" stroke="${C.hand}" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="24" cy="27.5" r="2.4" fill="${C.base}"/>
</svg>`,
  glyph: `
  <rect ${SIDE}/>
  <g data-part="crown"><rect ${STEM}/><path class="gap" d="${CAP}"/><path d="${CAP}"/></g>
  <path class="gap" d="${CASE}"/><path d="${CASE}"/><path class="ko" d="${FACE}"/>
  ${[0, 90, 180, 270].map((a) => `<rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" transform="rotate(${a} 24 27.5)"/>`).join("")}
  <rect data-part="hand" x="22.8" y="18.4" width="2.4" height="10.3" rx="1.2"/>
  <circle cx="24" cy="27.5" r="2.4"/>`,
  line: `
  <rect class="s" ${SIDE}/>
  <g data-part="crown"><rect class="s" ${STEM}/><path class="s" d="${CAP}"/></g>
  <path class="s" d="${CASE}"/><path class="s lt" d="${FACE}"/>
  <path class="dt" d="M24 19 V20.5 M32.5 27.5 H31 M24 36 V34.5 M15.5 27.5 H17"/>
  <path data-part="hand" d="M24 27.5 V19.5"/><circle class="dot" cx="24" cy="27.5" r="2"/>`,
  parts: { crown: null, hand: null },
  motion: [
    { verb: "press", part: "crown", depth: 2.2 },
    { verb: "spin", part: "hand", pivot: [24, 27.5], turns: 1, duration: 950, sound: "whirr", delay: 120 },
  ],
  pen: { 2: "M30.2 6.5 L17.8 6.5", 3: [42.8, 6.7], 4: 0 },
};
