import { solid } from "./kit.js";
const C = { base: "#E5484D", shade: "#B32F36", light: "#FFE1E1", glass: "#FFF4D6", lamp: "#FFC83A", stripe: "#FFF3EC" };
const TOWER = "M18 20 H30 L33.5 39.8 A1.8 1.8 0 0 1 31.7 42 H16.3 A1.8 1.8 0 0 1 14.5 39.8 Z";
const ROOF = "M17.5 10.5 C17.5 6.5 20.5 4 24 4 C27.5 4 30.5 6.5 30.5 10.5 Z";
const GALLERY = "M15.5 17.5 H32.5 A1.5 1.5 0 0 1 34 19 V19 A1.5 1.5 0 0 1 32.5 20.5 H15.5 A1.5 1.5 0 0 1 14 19 V19 A1.5 1.5 0 0 1 15.5 17.5 Z";
export default {
  name: "lighthouse", label: "Lighthouse", group: "Leisure", story: "Lamp flashes, beams sweep out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.lamp}" stroke-width="2.4" stroke-linecap="round">
    <path d="M14.5 9.5 L7 7"/><path d="M14.5 13.5 L7 16"/><path d="M33.5 9.5 L41 7"/><path d="M33.5 13.5 L41 16"/></g>
  <path d="${TOWER}" fill="${C.base}"/>
  <path class="dt" d="M17.1 25 H30.9 L31.6 29 H16.4 Z" fill="${C.stripe}"/>
  <path class="dt" d="M15.7 33 H32.3 L33 37 H15 Z" fill="${C.stripe}"/>
  <rect class="dt" x="22" y="36.5" width="4" height="5.5" rx="2" fill="${C.shade}"/>
  <rect x="19" y="9.5" width="10" height="9" rx="1" fill="${C.glass}"/>
  <rect data-part="lampGlow" x="19" y="9.5" width="10" height="9" rx="1" fill="${C.lamp}" opacity="0"/>
  <rect class="dt" x="23.2" y="9.5" width="1.6" height="9" fill="${C.shade}" opacity=".6"/>
  <path d="${ROOF}" fill="${C.base}"/>
  <circle class="dt" cx="24" cy="3.4" r="1.1" fill="${C.shade}"/>
  ${solid(GALLERY, C, 1.4)}
</svg>`,
  parts: { rays: null, lampGlow: null },
  motion: [{ verb: "light", glow: "lampGlow", rays: "rays", blink: 2, hold: 500, tone: "hum" }],
};
