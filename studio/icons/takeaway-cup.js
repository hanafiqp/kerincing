import { solid, gloss } from "./kit.js";
const C = { base: "#3DBE6E", shade: "#24944F", light: "#DDF6E6", sleeve: "#F4D7A8", sleeveShade: "#D9B07A", steam: "#BFE9CF" };
// A paper coffee-to-go cup with a cardboard sleeve and a snap-on lid. The lid snaps down, then
// steam puffs out of the sip hole.
const CUP = "M13 17 H35 L32.2 42 A2.5 2.5 0 0 1 29.7 44.5 H18.3 A2.5 2.5 0 0 1 15.8 42 Z";
const SLEEVE = "M13.9 25 H34.1 L33 35 H15 Z";
const LID = "M15 8.5 H33 A1.6 1.6 0 0 1 34.5 9.6 L35.3 12.5 H36.8 A1.6 1.6 0 0 1 38.4 14.1 V15.4 A1.6 1.6 0 0 1 36.8 17 H11.2 A1.6 1.6 0 0 1 9.6 15.4 V14.1 A1.6 1.6 0 0 1 11.2 12.5 H12.7 L13.5 9.6 A1.6 1.6 0 0 1 15 8.5 Z";
const wispL = (x, y, h = 6, a = 1.5) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 6, a = 1.5, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "takeaway-cup", label: "Takeaway cup", group: "Drinks", story: "Lid snaps on, steam puffs out", color: C.base, accent: C.sleeve,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0"><g data-part="puffs" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(28.5, 7.5)}"/></g></g>
  ${solid(CUP, C, 1.6)}
  <path d="${SLEEVE}" fill="${C.sleeve}"/>
  <rect class="dt" x="15" y="31" width="18" height="1.6" rx=".8" fill="${C.sleeveShade}"/>
  <rect class="hl" x="16.5" y="19" width="2" height="4.5" rx="1" fill="#fff" opacity=".4"/>
  <g data-part="lid">${solid(LID, { base: C.light, shade: C.shade }, 1.2)}
    <circle cx="28.5" cy="10.8" r="1.4" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispG(28.5, 7.5)}"/></g></g>
  <path d="${CUP}"/>
  <path class="ko" d="M14.6 27 H33.4 L32.9 32 H15.1 Z"/>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/><circle class="ko" cx="28.5" cy="10.8" r="1.4"/></g>`,
  line: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispL(28.5, 7.5)}"/></g></g>
  <path class="s" d="${CUP}"/>
  <path class="s ac" d="${SLEEVE}"/>
  <g data-part="lid"><path class="s" d="${LID}"/><circle class="dot" cx="28.5" cy="10.8" r="1"/></g>`,
  parts: { steam: null, puffs: "steam", lid: null },
  motion: [
    { verb: "press", part: "lid", depth: 2.2 },
    { verb: "light", sfx: "steam", glow: "steam", rays: "puffs", hold: 700, tone: "none", delay: 220 },
  ],
  pen: { 1: [53, 6.6], 3: [1.4, 6.2] },
};
