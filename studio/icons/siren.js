import { solid, gloss } from "./kit.js";
const C = { base: "#EF4444", shade: "#C02626", light: "#FFD9D9", glow: "#FFE066", base2: "#9AA8C2", base2Shade: "#6F7E9C" };
// A rotating alarm beacon: a red dome on a grey base, with a reflector inside.
// The dome flashes while the reflector sweeps across and the siren wails.
const DOME = "M12 33 V22 A12 12 0 0 1 36 22 V33 Z";
const BASE = "M10 33 H38 A3 3 0 0 1 41 36 V40 A3 3 0 0 1 38 43 H10 A3 3 0 0 1 7 40 V36 A3 3 0 0 1 10 33 Z";
const BAND = `x="16.5" y="15" width="6" height="19" rx="3"`;
export default {
  name: "siren", label: "Alarm siren", group: "Security", story: "Beacon flashes, reflector sweeps, siren wails", color: C.base, accent: C.base2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(DOME, C, 0)}
  <path data-part="flash" d="${DOME}" fill="${C.glow}" opacity="0"/>
  <rect data-part="band" ${BAND} fill="${C.light}"/>
  ${solid(BASE, { base: C.base2, shade: C.base2Shade }, 1.6)}
  ${gloss(12, 36, 10)}
  <g data-part="rays" opacity="0" stroke="${C.glow}" stroke-width="2.4" stroke-linecap="round"><path d="M5 13 L8.5 15.5 M43 13 L39.5 15.5 M24 3 V6.5"/></g>
</svg>`,
  glyph: `
  <path d="${DOME}"/>
  <path data-part="flash" class="lit" d="M15 30 V22 A9 9 0 0 1 33 22 V30 Z" opacity="0"/>
  <rect data-part="band" class="ko" ${BAND}/>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/>
  <g data-part="rays" opacity="0"><path d="M4.3 14 L5.7 12 L9.2 14.5 L7.8 16.5 Z M43.7 14 L42.3 12 L38.8 14.5 L40.2 16.5 Z M22.8 3 H25.2 V7 H22.8 Z"/></g>`,
  line: `
  <path class="s" d="${DOME}"/>
  <path data-part="flash" class="lit" d="${DOME}" opacity="0"/>
  <rect data-part="band" class="s lt" ${BAND}/>
  <path class="s ac" d="${BASE}"/>
  <g data-part="rays" opacity="0"><path d="M5.5 13.5 L8.5 15.5 M42.5 13.5 L39.5 15.5 M24 3.5 V6.5"/></g>`,
  parts: { flash: null, band: null, rays: null },
  motion: [
    { verb: "light", sfx: "siren", glow: "flash", rays: "rays", blink: 3, hold: 300 },
    { verb: "slide", part: "band", by: [8.5, 0], hold: 220, material: "none" },
  ],
};
