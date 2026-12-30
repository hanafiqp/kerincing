import { solid, gloss } from "./kit.js";
const C = { base: "#3BA4F5", shade: "#1F7FCB", light: "#D3ECFF", sole: "#E6ECF3", soleShade: "#AEB9C7", steam: "#BFD3E4", glow: "#FFD23F", lamp: "#1C5E99" };
// Side view, nose to the left. Body, soleplate below, a loop handle on top.
const BODY = "M5 33 C6.5 25 13 21 22 21 H39 A4 4 0 0 1 43 25 V33 Z";
const SOLE = "M4.5 33 H43 V35 A2.5 2.5 0 0 1 40.5 37.5 H7 A2.5 2.5 0 0 1 4.5 35 Z";
const HANDLE = "M17 21.5 C17 14 21 10 27 10 H39 A4 4 0 0 1 43 14 V21.5 Z M22.5 21.5 C22.5 17.6 24.6 15.2 28 15.2 H37.8 V21.5 Z";
// Line layer (fun): a taller body and a thicker handle loop (smaller hole), so color outweighs outline.
const HANDLE_LN = "M17 19.5 C17 12 21 8 27 8 H39 A4 4 0 0 1 43 12 V19.5 Z M24.5 19.5 C24.5 16.8 26 15 29 15 H37 V19.5 Z";
const BODY_LN = "M4.5 33 C6 24 12.5 19 22 19 H39 A4 4 0 0 1 43 23 V33 Z";
// Steam wisps rising from the vents at the nose.
const wispL = (x, y, h = 7, a = 1.8) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.55} ${x} ${y - h}`;
const wispG = (x, y, h = 7, a = 1.8, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.55} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.55} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "iron", label: "Iron", group: "Housekeeping", story: "Iron glides, lamp on, steam puffs", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="iron">
    <g data-part="steam" opacity="0" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
      <path d="${wispL(8, 21)}"/><path d="${wispL(12.8, 18.5)}"/></g>
    <path class="sh" d="${HANDLE}" fill="${C.shade}" fill-rule="evenodd" transform="translate(0 1.2)"/>
    <path d="${HANDLE}" fill="${C.base}" fill-rule="evenodd"/>
    ${solid(SOLE, { base: C.sole, shade: C.soleShade }, 1.4)}
    <path d="${BODY}" fill="${C.base}"/>
    <path class="dt" d="M9.5 30.5 C11 27 14 25 18 25" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="31" cy="27.5" r="2.4" fill="${C.lamp}"/>
    <circle data-part="lamp" cx="31" cy="27.5" r="2.4" fill="${C.glow}" opacity="0"/>
    <rect class="dt" x="35.5" y="26.6" width="5" height="1.8" rx=".9" fill="${C.light}"/>
    ${gloss(25, 12, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="iron">
    <g data-part="steam" opacity="0"><path d="${wispG(8, 21)}"/><path d="${wispG(12.8, 18.5)}"/></g>
    <path d="${HANDLE}" fill-rule="evenodd"/>
    <path d="${SOLE}"/><path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <circle class="ko" cx="31" cy="27.5" r="2.4"/><circle data-part="lamp" class="lit" cx="31" cy="27.5" r="1.4" opacity="0"/>
    <rect class="ko dt" x="35.5" y="26.6" width="5" height="1.8" rx=".9"/></g>`,
  line: `
  <g data-part="iron">
    <g data-part="steam" opacity="0"><path d="${wispL(8, 21)}"/><path d="${wispL(12.8, 18.5)}"/></g>
    <path class="s" d="${HANDLE_LN}" fill-rule="evenodd"/>
    <path class="s lt" d="${SOLE}"/><path class="s" d="${BODY_LN}"/>
    <circle class="dot" cx="31" cy="27.5" r="1"/><circle data-part="lamp" class="lit" cx="31" cy="27.5" r="2.4" opacity="0"/></g>`,
  parts: { iron: null, steam: "iron", lamp: "iron" },
  motion: [
    { verb: "slide", part: "iron", by: [-4, 0], hold: 380, material: "drawer" },
    { verb: "light", sfx: "sizzle", glow: "lamp", rays: "steam", hold: 450, tone: "none", delay: 200 },
  ],
  pen: { 3: "M41.7 35.25 L5.8 35.25", 4: [6.2, 6.8] },
};
