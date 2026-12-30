import { solid, gloss } from "./kit.js";
const C = { base: "#F0524F", shade: "#C2312F", light: "#FFE0DC", mallow: "#FFF4F6", mallowShade: "#F2C9D2", steam: "#F7A9A3" };
// A chunky mug of hot chocolate with two marshmallows bobbing in it, poking over the rim.
// They bob twice, then steam curls up. The marshmallows sit behind the mug's front wall.
const MUG = "M10 19 H34 V37 A6 6 0 0 1 28 43 H16 A6 6 0 0 1 10 37 Z";
const HANDLE = "M34 23.5 H36.5 A4.5 4.5 0 0 1 36.5 32.5 H33.5";
const MA = `x="12.5" y="11" width="9" height="9.5" rx="2.2" transform="rotate(-12 17 15.75)"`;
const MB = `x="24" y="10.5" width="9" height="9.5" rx="2.2" transform="rotate(10 28.5 15.25)"`;
const wispL = (x, y, h = 6.5, a = 1.6) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 6.5, a = 1.6, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "hot-chocolate", label: "Hot chocolate", group: "Drinks", story: "Marshmallows bob, steam curls up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0"><g data-part="puffs" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(19, 9)}"/><path d="${wispL(28, 8.5)}"/></g></g>
  <g data-part="mallows"><rect ${MA} fill="${C.mallow}"/><rect ${MB} fill="${C.mallow}"/>
    <rect class="dt" x="24.5" y="16.5" width="8" height="2" rx="1" fill="${C.mallowShade}" transform="rotate(10 28.5 15.25)"/></g>
  <path class="sh" d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3.6" stroke-linecap="round" transform="translate(0 1.6)"/><path d="${HANDLE}" fill="none" stroke="${C.base}" stroke-width="3.6" stroke-linecap="round"/>
  ${solid(MUG, C, 1.6)}
  <path class="dt" d="M22 36 C17 32.5 17.5 28.5 20 28.5 C21.2 28.5 22 29.5 22 29.5 C22 29.5 22.8 28.5 24 28.5 C26.5 28.5 27 32.5 22 36 Z" fill="${C.light}"/>
  ${gloss(13, 23, 6)}
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispG(19, 9)}"/><path d="${wispG(28, 8.5)}"/></g></g>
  <g data-part="mallows"><rect class="gap" ${MA}/><rect ${MA}/><rect class="gap" ${MB}/><rect ${MB}/></g>
  <path d="M34 21.5 H36.5 A6.5 6.5 0 0 1 36.5 34.5 H33.5 V30.5 H36.5 A2.5 2.5 0 0 0 36.5 25.5 H34 Z"/>
  <path class="gap" d="${MUG}"/><path d="${MUG}"/>`,
  line: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispL(19, 9)}"/><path d="${wispL(28, 8.5)}"/></g></g>
  <g data-part="mallows"><rect class="s lt" ${MA}/><rect class="s lt" ${MB}/></g>
  <path d="${HANDLE}"/>
  <path class="s" d="${MUG}"/>`,
  parts: { steam: null, puffs: "steam", mallows: null },
  motion: [
    { verb: "pop", sfx: "bubble", part: "mallows", scale: 1.14, beats: 2, gap: 90, origin: "50% 100%" },
    { verb: "light", glow: "steam", rays: "puffs", hold: 800, tone: "none", delay: 300 },
  ],
  pen: { 5: [52.4, 6.5] },
};
