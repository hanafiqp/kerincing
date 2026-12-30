import { solid } from "./kit.js";
const C = { base: "#2DBE6C", shade: "#1C9452", light: "#DDF6E7" };
const P = { base: "#FFFCF6", shade: "#E4DCCD" };
// Desk planner page: cream sheet with a green header band and two binder rings; a big tick lands on it.
const PAGE = "M11 8.5 H37 A4 4 0 0 1 41 12.5 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 V12.5 A4 4 0 0 1 11 8.5 Z";
const HEAD = "M11 8.5 H37 A4 4 0 0 1 41 12.5 V18 H7 V12.5 A4 4 0 0 1 11 8.5 Z";
const RING_L = `x="14" y="4" width="3.4" height="8.5" rx="1.7"`, RING_R = `x="30.6" y="4" width="3.4" height="8.5" rx="1.7"`;
// The tick as a filled band 4 units thick (glyph layers cannot use strokes).
const CHECK = "M16.41 25.59 L21 30.17 L31.59 19.59 A2 2 0 0 1 34.41 22.41 L21 35.83 L13.59 28.41 A2 2 0 0 1 16.41 25.59 Z";
export default {
  name: "calendar-check", label: "Calendar check", group: "Time", story: "Page taps down, a tick pops on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="page">${solid(PAGE, P)}
    <path d="${HEAD}" fill="${C.base}"/>
    ${[13, 19.5, 26, 32.5].map((x) => [22, 28, 34].map((y) => `<rect class="dt" x="${x}" y="${y}" width="3" height="3" rx="1" fill="${P.shade}"/>`).join("")).join("")}
    <rect x="${14}" y="4" width="3.4" height="8.5" rx="1.7" fill="${C.shade}"/><rect x="30.6" y="4" width="3.4" height="8.5" rx="1.7" fill="${C.shade}"/>
    <g data-part="check"><path d="${CHECK}" fill="${C.base}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="page"><path d="${PAGE}"/><rect class="ko" x="10.5" y="20.5" width="27" height="18" rx="2.5"/>
    <rect class="gap" ${RING_L}/><rect ${RING_L}/><rect class="gap" ${RING_R}/><rect ${RING_R}/>
    <g data-part="check"><path d="${CHECK}"/></g></g>`,
  line: `
  <g data-part="page"><path class="s lt" d="${PAGE}"/><path class="s" d="${HEAD}"/>
    <rect class="s" ${RING_L}/><rect class="s" ${RING_R}/>
    <g data-part="check"><path class="s" d="${CHECK}"/></g></g>`,
  parts: { page: null, check: "page" },
  motion: [
    { verb: "press", part: "page", depth: 1.6, sfx: "none" },
    { verb: "pop", part: "check", scale: 1.4, tone: "none", sfx: "success", delay: 60 },
  ],
  pen: { 0: [45.2, 7.4], 2: "M15.7 5.3 L15.7 11.2", 3: "M32.3 5.3 L32.3 11.2", 4: "M33.39 20.61 L21 33 L14.61 26.61" },
};
