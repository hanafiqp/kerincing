import { solid } from "./kit.js";
const C = { base: "#FF6A4D", shade: "#CC4429", light: "#FFF0EA", dial: "#FFC93C" };
// Browser window whose page is one big speed dial.
const FRAME = "M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z";
const PAGE = "M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z";
const DIAL = "M10.5 36 A13.5 13.5 0 0 1 37.5 36 Z";
export default {
  name: "web-speed", label: "Page speed", group: "Browser & web", story: "Needle races up to fast", color: C.base, accent: C.dial,
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.8)}<path d="${PAGE}" fill="${C.light}"/>
  <circle cx="10.2" cy="12.5" r="1.7" fill="${C.light}"/><circle cx="15.8" cy="12.5" r="1.7" fill="${C.light}"/>
  <path d="${DIAL}" fill="${C.dial}"/>
  <path data-part="needle" d="M24 35 L32 25.5" stroke="${C.shade}" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="35" r="2.6" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <path d="${FRAME}"/><circle class="ko" cx="10.2" cy="12.5" r="1.7"/><circle class="ko" cx="15.8" cy="12.5" r="1.7"/>
  <rect class="ko" x="4" y="16.2" width="40" height="2.2"/>
  <path class="ko" d="M10 34.5 A14 14 0 0 1 38 34.5 A1.8 1.8 0 0 1 34.4 34.5 A10.4 10.4 0 0 0 13.6 34.5 A1.8 1.8 0 0 1 10 34.5 Z"/>
  <path data-part="needle" class="ko" d="M22.3 33.2 L29.2 27.4 A1 1 0 0 1 30.6 28.8 L25.8 36.3 A2.3 2.3 0 1 1 22.3 33.2 Z"/>`,
  line: `
  <path class="s" d="${FRAME}"/><path class="s lt" d="${PAGE}"/>
  <circle class="dot" cx="10.2" cy="12.6" r="1.6"/><circle class="dot" cx="15.8" cy="12.6" r="1.6"/>
  <path class="s ac" d="${DIAL}"/><path data-part="needle" d="M24 35 L30.5 27.2"/>`,
  parts: { needle: null },
  motion: [
    { verb: "open", part: "needle", hinge: [24, 35], angle: -88, hold: 90, sfx: "rise" },
    { verb: "ring", part: "needle", pivot: [24, 35], style: "swing", amp: 5, cycles: 1, delay: 620, tone: "none", sfx: "none" },
  ],
  pen: { 0: [20.6, 7.4] },
};
