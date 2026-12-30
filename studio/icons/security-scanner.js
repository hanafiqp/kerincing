import { solid, gloss } from "./kit.js";
const C = { base: "#9B6BFF", shade: "#7446E0", light: "#EDE5FF", glow: "#FF5A5A", person: "#B9C2D6", personShade: "#8F99B0" };
// Walk-through metal detector: a thick arch with the alarm lamp on top and a traveller stepping through.
const ARCH = "M10 10 H38 A4 4 0 0 1 42 14 V43 H35 V17 H13 V43 H6 V14 A4 4 0 0 1 10 10 Z";
const LAMP = "M19.5 10 A4.5 4.5 0 0 1 28.5 10 Z";
const HEAD = "M24 20.5 A3.5 3.5 0 1 0 24 27.5 A3.5 3.5 0 1 0 24 20.5 Z";
const TORSO = "M20.5 29 H27.5 A3.5 3.5 0 0 1 31 32.5 V43 H17 V32.5 A3.5 3.5 0 0 1 20.5 29 Z";
export default {
  name: "security-scanner", label: "Security scanner", group: "Airport", story: "Traveller steps through, lamp flashes", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="person"><path d="${HEAD}" fill="${C.person}"/>${solid(TORSO, { base: C.person, shade: C.personShade }, 0)}</g>
  ${solid(ARCH, C, 1.4)}
  <rect class="dt" x="8" y="20" width="3" height="16" rx="1.5" fill="${C.light}" opacity=".6"/><rect class="dt" x="37" y="20" width="3" height="16" rx="1.5" fill="${C.light}" opacity=".6"/>
  ${gloss(12, 12, 14)}
  <path d="${LAMP}" fill="${C.shade}"/>
  <path data-part="lamp" d="${LAMP}" fill="${C.glow}" opacity="0"/>
  <g data-part="rays" opacity="0" stroke="${C.glow}" stroke-width="2" stroke-linecap="round"><path d="M14 6 L16 7.5 M34 6 L32 7.5 M24 1.5 V3"/></g>
</svg>`,
  glyph: `
  <g data-part="person"><path d="${HEAD}"/><path d="${TORSO}"/></g>
  <path class="gap" d="${ARCH}"/><path d="${ARCH}"/>
  <path d="${LAMP}"/>
  <path data-part="lamp" class="lit" d="M21.8 9 A2.2 2.2 0 0 1 26.2 9 Z" opacity="0"/>
  <g data-part="rays" opacity="0"><path d="M13.5 5 L16.5 7 L15.5 8.5 L12.5 6.5 Z M34.5 5 L31.5 7 L32.5 8.5 L35.5 6.5 Z"/></g>`,
  line: `
  <g data-part="person"><path class="s lt" d="${HEAD}"/><path class="s lt" d="${TORSO}"/></g>
  <path class="s" d="${ARCH}"/>
  <path class="s" d="${LAMP}"/>
  <path data-part="lamp" class="lit" d="${LAMP}" opacity="0"/>
  <g data-part="rays" opacity="0"><path d="M14.5 6.5 L16 7.5 M33.5 6.5 L32 7.5"/></g>`,
  parts: { person: null, lamp: null, rays: null },
  motion: [
    { verb: "slide", part: "person", by: [3, 0], hold: 700, material: "none" },
    { verb: "light", sfx: "beep", glow: "lamp", rays: "rays", blink: 2, hold: 300, delay: 200 },
  ],
  pen: { 1: [12.2, 6.2], 2: "M9.5 41.7 L9.5 13.5 L38.5 13.5 L38.5 41.7" },
};
