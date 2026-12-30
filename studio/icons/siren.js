import { solid, gloss } from "./kit.js";
const C = { base: "#EF4444", shade: "#C02626", light: "#FFD9D9", glow: "#FFE066", base2: "#9AA8C2", base2Shade: "#6F7E9C" };
// A rotating alarm beacon: a red dome on a grey base, with a reflector inside.
// The dome flashes while the reflector sweeps across and the siren wails.
const DOME = "M10 34 V22 A14 14 0 0 1 38 22 V34 Z";
const BASE = "M9 34 H39 A3 3 0 0 1 42 37 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 V37 A3 3 0 0 1 9 34 Z";
const BAND = `x="16" y="14" width="6" height="21" rx="3"`;
export default {
  name: "siren", label: "Alarm siren", group: "Security", story: "Beacon flashes, reflector sweeps, siren wails", color: C.base, accent: C.base2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(DOME, C, 0)}
  <path data-part="flash" d="${DOME}" fill="${C.glow}" opacity="0"/>
  <rect data-part="band" ${BAND} fill="${C.light}"/>
  ${solid(BASE, { base: C.base2, shade: C.base2Shade }, 1.6)}
  ${gloss(11, 37, 10)}
  <g data-part="rays" opacity="0" stroke="${C.glow}" stroke-width="2.4" stroke-linecap="round"><path d="M4.5 12.5 L8 15 M43.5 12.5 L40 15 M24 1.5 V5"/></g>
</svg>`,
  glyph: `
  <path d="${DOME}"/>
  <path data-part="flash" class="lit" d="M13 31 V22 A11 11 0 0 1 35 22 V31 Z" opacity="0"/>
  <rect data-part="band" class="ko" ${BAND}/>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/>
  <g data-part="rays" opacity="0"><path d="M3.8 13.5 L5.2 11.5 L8.7 14 L7.3 16 Z M44.2 13.5 L42.8 11.5 L39.3 14 L40.7 16 Z M22.8 1.2 H25.2 V5.2 H22.8 Z"/></g>`,
  line: `
  <path class="s" d="${DOME}"/>
  <path data-part="flash" class="lit" d="${DOME}" opacity="0"/>
  <rect data-part="band" class="s lt" ${BAND}/>
  <path class="s ac" d="${BASE}"/>
  <g data-part="rays" opacity="0"><path d="M5 13 L8 15 M43 13 L40 15 M24 2 V5"/></g>`,
  parts: { flash: null, band: null, rays: null },
  motion: [
    { verb: "light", sfx: "siren", glow: "flash", rays: "rays", blink: 3, hold: 300 },
    { verb: "slide", part: "band", by: [8.5, 0], hold: 220, material: "none" },
  ],
  pen: { 0: [43.4, 6.8], 2: "M19 15.3 L19 33.7", 3: [45.2, 6.3] },
};
