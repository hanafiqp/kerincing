import { solid, gloss } from "./kit.js";
const C = { base: "#B565F2", shade: "#8E3FD0", light: "#F1E1FF" };
// Funnel: a wide top that narrows to a short spout.
const FUNNEL = "M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z";
export default {
  name: "filter-funnel", label: "Filter", group: "Interface", story: "Funnel shakes, a trickle drips out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="stream" x="22.5" y="38.5" width="3" height="5.5" rx="1.5" fill="${C.shade}" opacity="0"/>
  <g data-part="funnel"><g data-part="body">${solid(FUNNEL, C, 1.6)}
    <rect class="dt" x="11" y="8" width="26" height="2" rx="1" fill="${C.light}" opacity=".7"/>
    ${gloss(21, 27, 2)}</g></g>
</svg>`,
  glyph: `
  <rect data-part="stream" x="22.5" y="38.5" width="3" height="5.5" rx="1.5" opacity="0"/>
  <g data-part="funnel"><g data-part="body"><path d="${FUNNEL}"/><rect class="ko dt" x="11" y="8" width="26" height="2" rx="1"/></g></g>`,
  line: `
  <path data-part="stream" d="M24 40 V43.5" opacity="0"/>
  <g data-part="funnel"><g data-part="body"><path class="s" d="${FUNNEL}"/><path class="dt" d="M12 9 H36"/></g></g>`,
  parts: { stream: null, funnel: null, body: "funnel" },
  motion: [
    { verb: "ring", part: "funnel", pivot: [24, 37], style: "rattle", amp: 4, tone: "none" },
    { verb: "pour", part: "body", pivot: [24, 37], angle: 0, hold: 520, stream: "stream", delay: 200 },
  ],
  pen: { 1: [41, 7.4] },
};
