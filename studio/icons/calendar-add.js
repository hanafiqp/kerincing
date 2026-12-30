import { solid } from "./kit.js";
const C = { base: "#F45DA0", shade: "#C93A7B", light: "#FFE0EE" };
const P = { base: "#FFFCF6", shade: "#E4DCCD" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Planner page with a pink header and binder rings; a round "add" badge sits on the corner.
const PAGE = "M10 8.5 H34 A4 4 0 0 1 38 12.5 V36 A4 4 0 0 1 34 40 H10 A4 4 0 0 1 6 36 V12.5 A4 4 0 0 1 10 8.5 Z";
const HEAD = "M10 8.5 H34 A4 4 0 0 1 38 12.5 V18 H6 V12.5 A4 4 0 0 1 10 8.5 Z";
const RING_L = `x="12.5" y="4" width="3.4" height="8.5" rx="1.7"`, RING_R = `x="28.1" y="4" width="3.4" height="8.5" rx="1.7"`;
const CELL = `x="11" y="22.5" width="7" height="6" rx="1.8"`;
const BADGE = disc(35, 35, 8.5);
const PLUS = "M33.6 30 H36.4 V33.6 H40 V36.4 H36.4 V40 H33.6 V36.4 H30 V33.6 H33.6 Z";
export default {
  name: "calendar-add", label: "Add to calendar", group: "Time", story: "Plus badge spins in and pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, P)}
  <path d="${HEAD}" fill="${C.base}"/>
  <rect ${CELL} fill="${C.light}"/>
  ${[[20.5, 22.5], [11, 31], [20.5, 31]].map(([x, y]) => `<rect class="dt" x="${x}" y="${y}" width="7" height="6" rx="1.8" fill="${P.shade}"/>`).join("")}
  <rect ${RING_L} fill="${C.shade}"/><rect ${RING_R} fill="${C.shade}"/>
  <g data-part="badge">${solid(BADGE, C, 1.4)}<path d="${PLUS}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><rect class="ko" x="9.5" y="20.5" width="25" height="16" rx="2.5"/><rect ${CELL}/>
  <rect class="gap" ${RING_L}/><rect ${RING_L}/><rect class="gap" ${RING_R}/><rect ${RING_R}/>
  <g data-part="badge"><path class="gap" d="${BADGE}"/><path d="${BADGE}"/><path class="ko" d="${PLUS}"/></g>`,
  line: `
  <path class="s lt" d="${PAGE}"/><path class="s" d="${HEAD}"/><rect class="s" ${CELL}/>
  <rect class="s" ${RING_L}/><rect class="s" ${RING_R}/>
  <g data-part="badge"><path class="s" d="${BADGE}"/><path d="M35 31 V39 M31 35 H39"/></g>`,
  parts: { badge: null },
  motion: [
    { verb: "spin", part: "badge", pivot: [35, 35], turns: 1, duration: 520, sound: "none" },
    { verb: "pop", part: "badge", scale: 1.35, tone: "pop", delay: 620 },
  ],
  pen: { 0: [74, 7.4], 3: "M14.2 5.3 L14.2 11.2", 4: "M29.8 5.3 L29.8 11.2" },
};
