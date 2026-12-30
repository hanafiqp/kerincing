import { solid, gloss } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0D8A7C", light: "#CCF5EF", soup: "#FF9F43", soupShade: "#E07B1E", spoon: "#C9D1DB", steam: "#BFD6D3" };
// Soup bowl seen from the side: a round bowl on a foot, the soup surface as a wide oval, a spoon stirring in it.
const BOWL = "M5 23 H43 C43 32.5 35 39 24 39 C13 39 5 32.5 5 23 Z";
const FOOT = "M17 37.5 H31 V41 A2 2 0 0 1 29 43 H19 A2 2 0 0 1 17 41 Z";
const SOUP = "M5 23 C5 20.5 13.5 19 24 19 C34.5 19 43 20.5 43 23 C43 25.5 34.5 27 24 27 C13.5 27 5 25.5 5 23 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "soup-bowl", label: "Soup bowl", group: "Restaurant & bar", story: "Spoon stirs the soup, steam rises", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0"><g data-part="puffs" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(14, 17, 9)}"/><path d="${wispL(21, 16, 9)}"/></g></g>
  <g data-part="spoon"><path d="M28 23 L39 6.5" stroke="${C.spoon}" stroke-width="3.2" stroke-linecap="round"/></g>
  ${solid(FOOT, C, 1)}
  ${solid(BOWL, C, 1.6)}
  <path d="${SOUP}" fill="${C.soup}"/>
  <path class="sh" d="M7 24.5 C11 26.2 17 27 24 27 C31 27 37 26.2 41 24.5 C37 25.3 31 25.6 24 25.6 C17 25.6 11 25.3 7 24.5 Z" fill="${C.soupShade}"/>
  <rect class="dt" x="9" y="31" width="30" height="1.8" rx=".9" fill="${C.light}" opacity=".5"/>
  <path class="hl" d="M10 29 C11.5 32 13.5 34 16 35.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispG(14, 17, 9)}"/><path d="${wispG(21, 16, 9)}"/></g></g>
  <g data-part="spoon"><path d="M26.67 22.11 L37.67 5.61 A1.6 1.6 0 0 1 40.33 7.39 L29.33 23.89 Z"/></g>
  <path d="${FOOT}"/>
  <path d="${BOWL}"/>
  <path class="ko" d="M8 23 C8 21.6 15 20.6 24 20.6 C33 20.6 40 21.6 40 23 C40 24.4 33 25.4 24 25.4 C15 25.4 8 24.4 8 23 Z"/>`,
  line: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispL(14, 17, 9)}"/><path d="${wispL(21, 16, 9)}"/></g></g>
  <g data-part="spoon"><path d="M28 23 L39 6.5"/></g>
  <path class="s" d="${FOOT}"/>
  <path class="s" d="${BOWL}"/>
  <path class="s lt" d="${SOUP}"/>`,
  parts: { steam: null, puffs: "steam", spoon: null },
  motion: [
    { verb: "ring", sfx: "water", part: "spoon", pivot: [28, 23], amp: 12, cycles: 2, tone: "none" },
    { verb: "light", glow: "steam", rays: "puffs", hold: 800, tone: "none", delay: 150 },
  ],
  pen: { 3: "M18.3 40.25 L29.7 40.25", 4: [45.8, 6.7], 5: "M6.3 23.04 L41.7 23.04" },
};
