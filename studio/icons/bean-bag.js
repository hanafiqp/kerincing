import { solid } from "./kit.js";
const C = { base: "#FFB627", shade: "#DB8C00", light: "#FFEBC2", panel: "#FF6B5B" };
// A slouchy bean bag: a floppy tip leaning left, a wide sagging bottom and one coral panel running down from the tip.
// Plopped on: it squashes down from the floor up, then puffs back with a wobble.
const BAG = "M16 5.5 C20 4.5 22.5 7 26.5 9 C33 12.2 35.6 16 37 21 C38.4 26 44 29 44 35.5 C44 41 38 43 24 43 C10 43 4 41 4 35.5 C4 29 7.5 26 9 19.5 C10 15 11.5 12.5 12.4 9.5 C13 7.4 14 6 16 5.5 Z";
const PANEL = "M16 5.5 C19 16 19 32 14.5 42.4 C19 43.2 28 43.1 32.5 42.6 C34 30 28 14 16 5.5 Z";
export default {
  name: "bean-bag", label: "Bean bag", group: "Home & furniture", story: "Plopped on, squashes, puffs back", color: C.base, accent: C.panel,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bag">${solid(BAG, C, 1.2)}
    <path d="${PANEL}" fill="${C.panel}"/>
    <path class="hl" d="M12.6 17 C12.2 20 11.2 23 9.8 25.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="bag"><path d="${BAG}"/><path class="gap" d="${PANEL}"/><path class="t2" d="${PANEL}"/></g>`,
  line: `
  <g data-part="bag"><path class="s" d="${BAG}"/><path class="s ac" d="${PANEL}"/></g>`,
  parts: { bag: null },
  motion: [{ verb: "open", part: "bag", hinge: [24, 43], mode: "fold", axis: "y", fold: 0.74, hold: 260, material: "soft", sfx: "squish" }],
  pen: { 0: [19.4, 7.4] },
};
