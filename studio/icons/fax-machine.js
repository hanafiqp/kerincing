import { solid, gloss } from "./kit.js";
const C = { base: "#A78BFA", shade: "#7F5FE6", light: "#EEE8FF", accent: "#FFC940", accentShade: "#D99E14" };
const PAPER = { base: "#FFFDF8", shade: "#DCD4C6" };
// Desk fax: a boxy body, a handset resting on the left of its top, a sheet fed into the slot at the back.
const BODY = "M9 19 H39 A3 3 0 0 1 42 22 V38 A3 3 0 0 1 39 41 H9 A3 3 0 0 1 6 38 V22 A3 3 0 0 1 9 19 Z";
const HANDSET = "M9 12.5 H16 A3.2 3.2 0 0 1 19.2 15.7 V20 H5.8 V15.7 A3.2 3.2 0 0 1 9 12.5 Z";
const PAGE = `x="21.5" y="5" width="16" height="20" rx="1.6"`;
const SCREEN = `x="22" y="24" width="15.5" height="5" rx="1.6"`;
export default {
  name: "fax-machine", label: "Fax machine", group: "Communication", story: "Start beeps, page feeds into the slot", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="page"><rect ${PAGE} fill="${PAPER.base}"/>
    <rect class="dt" x="24.5" y="8.5" width="10" height="1.8" rx=".9" fill="${C.light}"/><rect class="dt" x="24.5" y="12" width="7" height="1.8" rx=".9" fill="${C.light}"/></g>
  ${solid(BODY, C)}
  <rect class="dt" x="20" y="19" width="19" height="1.6" rx=".8" fill="${C.shade}"/>
  ${solid(HANDSET, { base: C.accent, shade: C.accentShade }, 1.2)}
  <rect ${SCREEN} fill="${C.light}"/>
  ${[25, 29.5, 34].map((x) => `<circle class="dt" cx="${x}" cy="34.5" r="1.3" fill="${C.light}"/>`).join("")}
  <g data-part="key"><circle cx="13" cy="31" r="3.6" fill="${C.accentShade}" transform="translate(0 1)"/><circle cx="13" cy="31" r="3.6" fill="${C.accent}"/></g>
  ${gloss(9, 21.5, 8)}
</svg>`,
  glyph: `
  <rect data-part="page" ${PAGE}/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="gap" d="${HANDSET}"/><path d="${HANDSET}"/>
  <rect class="ko" ${SCREEN}/>
  <circle data-part="key" class="ko" cx="13" cy="31" r="3.4"/>`,
  line: `
  <g data-part="page"><rect class="s lt" ${PAGE}/><path class="dt" d="M25 10 H34"/></g>
  <path class="s" d="${BODY}"/>
  <path class="s ac" d="${HANDSET}"/>
  <rect class="s lt" ${SCREEN}/>
  <circle data-part="key" class="s ac" cx="13" cy="31" r="3.4"/>
  <path class="dt" d="M24 35 H35.5"/>`,
  parts: { page: null, key: null },
  motion: [
    { verb: "press", sfx: "beep", part: "key", depth: 1.4 },
    { verb: "slide", sfx: "rustle", part: "page", by: [0, 9], hold: 420, delay: 220 },
  ],
};
