import { solid, gloss } from "./kit.js";
const C = { base: "#E04F9B", shade: "#AE2E72", light: "#FFD3E8", grip: "#5B3550", steam: "#F4A3C8" };
const BODY = "M10 41 H38 A2 2 0 0 0 40 39 C40 29 34 21 24 21 C14 21 8 29 8 39 A2 2 0 0 0 10 41 Z";
const SPOUT = "M35 31 L41.6 20.6 A1.8 1.8 0 0 1 44.6 22.6 L39 35 Z";
const LID = "M18 21.8 C18 18 20.5 16.5 24 16.5 C27.5 16.5 30 18 30 21.8 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "kettle", label: "Kettle", group: "Food & drink", story: "Lid rattles, whistles, steam puffs", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam" opacity="0"><g data-part="puffs" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="M41.5 17 C39.5 14.5 43.5 12.5 41.5 9"/><path d="M45.5 15.5 C44 13.5 46.5 12 45.5 9.5"/></g></g>
  <path d="M12 28 C12 0 36 0 36 28" fill="none" stroke="${C.grip}" stroke-width="3.4" stroke-linecap="round"/>
  ${solid(SPOUT, C, 1.4)}
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="9" y="35" width="30" height="2" rx="1" fill="${C.light}" opacity=".6"/>
  ${gloss(13, 28, 7)}
  <g data-part="lid">${solid(LID, C, 1.2)}<circle cx="24" cy="14.8" r="2.2" fill="${C.grip}"/></g>
</svg>`,
  glyph: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispG(41.5, 17, 8)}"/><path d="${wispG(45.5, 15.5, 6, 1.5)}"/></g></g>
  <path d="M10.3 28 C10.3 -2.3 37.7 -2.3 37.7 28 H34.3 C34.3 2.3 13.7 2.3 13.7 28 Z"/>
  <path d="${SPOUT}"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko dt" x="10" y="35" width="28" height="1.8" rx=".9"/>
  <g data-part="lid"><circle cx="24" cy="14.8" r="2.2"/><path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispL(41.5, 17, 8)}"/><path d="${wispL(45.5, 15.5, 6, 1.5)}"/></g></g>
  <path d="M12 28 C12 0 36 0 36 28"/>
  <path class="s" d="${SPOUT}"/>
  <path class="s" d="${BODY}"/>
  <path class="dt" d="M10.5 36 H37.5"/>
  <g data-part="lid"><path class="s" d="${LID}"/><circle class="s" cx="24" cy="14.8" r="2"/></g>`,
  parts: { steam: null, puffs: "steam", lid: null },
  motion: [
    { verb: "ring", sfx: "bubble", part: "lid", pivot: [24, 21.5], style: "rattle", amp: 8, tone: "phone" },
    { verb: "light", glow: "steam", rays: "puffs", hold: 800, tone: "none", delay: 120 },
  ],
  pen: { 3: "M37.19 32.55 L43.34 21.16", 4: [19.4, 6.4] },
};
