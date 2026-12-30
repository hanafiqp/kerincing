import { solid, gloss } from "./kit.js";
const C = { base: "#22A06B", shade: "#167A50", light: "#CDF3E1", tick: "#22A06B" };
const P = { base: "#FFF4D9", shade: "#E3CF9F" };
// The page, with a folded top-right corner. A small stamp hovers over it, thumps down, and leaves a tick.
const PAGE = "M12 4 H29 L38 13 V40 A4 4 0 0 1 34 44 H12 A4 4 0 0 1 8 40 V8 A4 4 0 0 1 12 4 Z";
const FOLD = "M29 4 V10 A3 3 0 0 0 32 13 H38 Z";
const KNOB = "M14.5 11 H23.5 A2 2 0 0 1 23.5 15 H14.5 A2 2 0 0 1 14.5 11 Z";
const GRIP = "M14.8 20.5 H23.2 A1.6 1.6 0 0 1 24.7 21.6 L25.8 25 H12.2 L13.3 21.6 A1.6 1.6 0 0 1 14.8 20.5 Z";
const BASE = `x="11" y="25" width="16" height="4.5" rx="1.6"`;
const TICK = "M13.4 37.2 L15.6 35 L18 37.4 L23 32.4 L25.2 34.6 L18 41.8 Z";
export default {
  name: "invoice", label: "Invoice", group: "Payments", story: "Stamp thumps down, a paid tick appears", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, P, 1.5)}
  <path d="${FOLD}" fill="${P.shade}"/>
  ${[18, 22, 26].map((y) => `<rect class="dt" x="30" y="${y}" width="5" height="1.8" rx=".9" fill="${P.shade}"/>`).join("")}
  <rect x="28" y="37" width="7" height="2.4" rx="1.2" fill="${C.base}"/>
  <path data-part="tick" d="${TICK}" fill="${C.tick}" opacity="0"/>
  <g data-part="stamp">
    <rect x="17.5" y="15" width="3" height="6" fill="${C.shade}"/>
    ${solid(KNOB, C, 1.2)}${solid(GRIP, C, 1.2)}
    <rect ${BASE} fill="${C.shade}"/>
    ${gloss(15, 11.6, 5)}</g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="ko" d="M29 4 V10 A3 3 0 0 0 32 13 H38" />
  ${[18, 22, 26].map((y) => `<rect class="ko dt" x="30" y="${y}" width="5" height="1.8" rx=".9"/>`).join("")}<rect class="ko" x="28" y="37" width="7" height="2.4" rx="1.2"/>
  <path data-part="tick" class="lit" d="${TICK}" opacity="0"/>
  <g data-part="stamp">
    <rect class="gap" x="17.5" y="15" width="3" height="6"/><path class="gap" d="${KNOB}"/>
    <rect x="17.5" y="15" width="3" height="6"/><path d="${KNOB}"/>
    <path class="gap" d="${GRIP}"/><path d="${GRIP}"/>
    <rect class="gap" ${BASE}/><rect ${BASE}/></g>`,
  line: `
  <path class="s lt" d="${PAGE}"/><path d="${FOLD.replace(" Z", "")}"/>
  <path class="dt" d="M30.5 19 H34.5 M30.5 23 H34.5"/><path d="M29 38.2 H34"/>
  <path data-part="tick" class="lit" d="${TICK}" opacity="0"/>
  <g data-part="stamp">
    <rect class="s" x="17.5" y="15" width="3" height="6" rx="1"/><path class="s" d="${KNOB}"/>
    <path class="s" d="${GRIP}"/><rect class="s" ${BASE}/></g>`,
  parts: { tick: null, stamp: null },
  motion: [
    { verb: "press", part: "stamp", depth: 4.5, material: "stapler" },
    { verb: "light", glow: "tick", hold: 650, tone: "none", delay: 120 },
  ],
  pen: { 0: [37.4, 7.4], 5: "M19 16.3 L19 19.7", 6: "M24.19 13 L13.81 13", 7: "M24.5 22.75 L13.5 22.75", 8: "M12.3 27.25 L25.7 27.25" },
};
