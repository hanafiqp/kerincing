import { solid, gloss } from "./kit.js";
const C = { base: "#FF9A2E", shade: "#D5721A", light: "#FFE1BF", toast: "#F8DCA6", crust: "#C98A3A", lever: "#6E4320" };
const BODY = "M11 20 H35 A6 6 0 0 1 41 26 V39 A2 2 0 0 1 39 41 H7 A2 2 0 0 1 5 39 V26 A6 6 0 0 1 11 20 Z";
const slice = (x) => `M${x} 27 V17 C${x} 14.5 ${x + 2} 13.5 ${x + 4.5} 13.5 C${x + 7} 13.5 ${x + 9} 14.5 ${x + 9} 17 V27 Z`;
export default {
  name: "toaster", label: "Toaster", group: "Food & drink", story: "Lever clicks down, toast pops up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="toast">
    <path d="${slice(11.5)}" fill="${C.toast}"/><path d="${slice(25.5)}" fill="${C.toast}"/>
    <path class="dt" d="M13 17.5 C13 15.5 14.5 14.8 16 14.8" fill="none" stroke="${C.crust}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="M27 17.5 C27 15.5 28.5 14.8 30 14.8" fill="none" stroke="${C.crust}" stroke-width="1.6" stroke-linecap="round"/></g>
  <rect class="dt" x="8" y="41" width="5" height="2.5" rx="1" fill="${C.shade}"/><rect class="dt" x="33" y="41" width="5" height="2.5" rx="1" fill="${C.shade}"/>
  <rect class="dt" x="40" y="24" width="1.8" height="13" rx=".9" fill="${C.shade}"/>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="9" y="31" width="28" height="2" rx="1" fill="${C.light}" opacity=".7"/>
  <circle class="dt" cx="23" cy="36.5" r="1.8" fill="${C.shade}"/>
  ${gloss(10, 23.5, 9)}
  <rect data-part="lever" x="39.5" y="23" width="5.5" height="3.6" rx="1.6" fill="${C.lever}"/>
</svg>`,
  glyph: `
  <g data-part="toast"><path d="${slice(11.5)}"/><path d="${slice(25.5)}"/></g>
  <rect class="dt" x="8" y="41" width="5" height="2.5" rx="1"/><rect class="dt" x="33" y="41" width="5" height="2.5" rx="1"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko dt" x="9" y="31" width="28" height="2" rx="1"/>
  <circle class="ko dt" cx="23" cy="36.5" r="1.8"/>
  <g data-part="lever"><rect class="gap" x="39.5" y="23" width="5.5" height="3.6" rx="1.6"/><rect x="39.5" y="23" width="5.5" height="3.6" rx="1.6"/></g>`,
  line: `
  <g data-part="toast"><path class="s lt" d="${slice(11.5)}"/><path class="s lt" d="${slice(25.5)}"/></g>
  <path class="s" d="${BODY}"/>
  <path class="dt" d="M9 32 H37"/>
  <circle class="dot dt" cx="23" cy="36.5" r="1"/>
  <rect data-part="lever" class="s" x="39.5" y="23" width="5.5" height="3.6" rx="1.6"/>`,
  parts: { toast: null, lever: null },
  motion: [
    { verb: "press", part: "lever", depth: 8 },
    { verb: "slide", part: "toast", by: [0, -9], hold: 420, material: "switch", delay: 160 },
  ],
  pen: { 2: [51.2, 7.4] },
};
