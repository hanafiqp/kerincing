import { solid, gloss } from "./kit.js";
const C = { base: "#F26B3A", shade: "#C24A1F", light: "#FFD9C7", coffee: "#7A4126", spoon: "#C9D1DB", steam: "#F7B096" };
const CUP = "M9 16 H33 V29 A9 9 0 0 1 24 38 H18 A9 9 0 0 1 9 29 Z";
// Handle as one stroked loop, so it stays a single line in outline.
const HANDLE = "M33 20.5 H35.5 A4.5 4.5 0 0 1 35.5 29.5 H32.5";
const SAUCER = "M6 38 H42 A2 2 0 0 1 42 42 H6 A2 2 0 0 1 6 38 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "coffee-cup", label: "Coffee cup", group: "Food & drink", story: "Spoon stirs and clinks, steam rises", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0"><g data-part="puffs" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="M14 13 C12 10.5 16 9 14 5.5"/><path d="M20 13 C18 10.5 22 9 20 5.5"/></g></g>
  <g data-part="spoon"><path d="M21 30 L30.5 7.5" fill="none" stroke="${C.spoon}" stroke-width="3" stroke-linecap="round"/></g>
  ${solid(SAUCER, C, 1.5)}
  <path class="sh" d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3.4" stroke-linecap="round" transform="translate(0 1.5)"/><path d="${HANDLE}" fill="none" stroke="${C.base}" stroke-width="3.4" stroke-linecap="round"/>
  ${solid(CUP, C, 1.5)}
  <rect class="dt" x="11" y="16" width="20" height="2.6" rx="1.3" fill="${C.coffee}"/>
  ${gloss(12.5, 21, 7)}
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispG(14, 13)}"/><path d="${wispG(20, 13)}"/></g></g>
  <g data-part="spoon"><rect x="24.25" y="6.55" width="3" height="24.4" rx="1.5" transform="rotate(22.9 25.75 18.75)"/></g>
  <path d="${SAUCER}"/>
  <circle cx="35.5" cy="25" r="6"/><circle class="ko" cx="35.8" cy="25" r="2.6"/>
  <path class="gap" d="${CUP}"/><path d="${CUP}"/>
  <rect class="ko dt" x="12" y="19" width="18" height="2" rx="1"/>`,
  line: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispL(14, 13)}"/><path d="${wispL(20, 13)}"/></g></g>
  <g data-part="spoon"><path d="M21 30 L30.5 7.5"/></g>
  <path class="s" d="M6.5 38 H41.5 A2.5 2.5 0 0 1 41.5 43 H6.5 A2.5 2.5 0 0 1 6.5 38 Z"/>
  <path d="${HANDLE}"/>
  <path class="s" d="${CUP}"/>
  <path d="M12 19.5 H30"/>`,
  parts: { steam: null, puffs: "steam", spoon: null },
  motion: [
    { verb: "ring", part: "spoon", pivot: [21, 30], amp: 11, cycles: 3, pitch: 2794 },
    { verb: "light", glow: "steam", rays: "puffs", hold: 900, tone: "none", delay: 200 },
  ],
  pen: { 3: "M42.7 40.5 L5.3 40.5", 5: [6.2, 6.2] },
};
