import { solid, gloss } from "./kit.js";
const C = { base: "#9B5DE5", shade: "#7438BD", light: "#E6D4FF", lens: "#3A2E52", glass: "#A9B8FF", flash: "#FFF6D8" };
// Body and viewfinder hump are one shape; the shutter button sits behind the top edge so it can sink in.
const BODY = "M7 13 H12 L13.5 9.8 A1.5 1.5 0 0 1 14.9 9 H21.1 A1.5 1.5 0 0 1 22.5 9.8 L24 13 H41 A3 3 0 0 1 44 16 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V16 A3 3 0 0 1 7 13 Z";
// A straight tube as a filled, rounded bar (glyph layer has no strokes).
const tube = (x1, y1, x2, y2, w = 3) => {
  const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return `<rect x="${cx - L / 2 - w / 2}" y="${cy - w / 2}" width="${L + w}" height="${w}" rx="${w / 2}" transform="rotate(${a.toFixed(2)} ${cx} ${cy})"/>`;
};
export default {
  name: "camera", label: "Camera", group: "Travel", story: "Shutter clicks, flash fires", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round">
    <path d="M42.5 12 L44.5 9"/><path d="M44.8 18.5 H47"/><path d="M38.5 11.5 V9"/></g>
  <rect data-part="shutter" x="32" y="9.5" width="7" height="5" rx="1.5" fill="${C.shade}"/>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="4" y="22" width="5" height="12" rx="1.5" fill="${C.shade}"/>
  ${gloss(27, 15.5, 6)}
  <circle cx="24" cy="26.5" r="9" fill="${C.lens}"/>
  <circle cx="24" cy="26.5" r="5" fill="${C.glass}"/>
  <path class="hl" d="M21.3 24.5 A3 3 0 0 1 23.5 22.8" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
  <rect x="36" y="16.5" width="5" height="4" rx="1.2" fill="${C.light}"/>
  <rect data-part="flashGlow" x="36" y="16.5" width="5" height="4" rx="1.2" fill="${C.flash}" opacity="0"/>
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0">${tube(43, 12.5, 45.5, 9.5, 2.2)}${tube(45, 18.5, 47.5, 18.5, 2.2)}${tube(43, 23.5, 45.5, 26, 2.2)}</g>
  <rect data-part="shutter" x="32" y="9.5" width="7" height="5" rx="2.5"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko dt" x="4" y="22" width="3" height="12" rx="1.5"/>
  <circle class="ko" cx="24" cy="26.5" r="9"/><circle cx="24" cy="26.5" r="5.5"/><circle class="ko dt" cx="22.5" cy="25" r="1.2"/>
  <rect class="ko" x="36" y="16.5" width="5" height="4" rx="1.2"/>
  <rect data-part="flashGlow" x="35" y="15.5" width="7" height="6" rx="1.6" opacity="0"/>`,
  line: `
  <g data-part="rays" opacity="0"><path d="M43 12.5 L45.5 9.5 M45 18.5 H47.5 M43 23.5 L45.5 26"/></g>
  <rect data-part="shutter" class="s" x="32" y="9.5" width="7" height="5" rx="2.5"/>
  <path class="s" d="${BODY}"/>
  <circle class="s lt" cx="24" cy="26.5" r="9"/><circle class="s" cx="24" cy="26.5" r="5"/>
  <rect class="s lt" x="36" y="16.5" width="5" height="4" rx="2"/>
  <rect data-part="flashGlow" class="lit" x="36" y="16.5" width="5" height="4" rx="2" opacity="0"/>`,
  parts: { rays: null, shutter: null, flashGlow: null },
  motion: [
    { verb: "press", sfx: "shutter", part: "shutter", depth: 1.6 },
    { verb: "light", glow: "flashGlow", rays: "rays", hold: 260, tone: "none", delay: 70 },
  ],
  pen: { 2: [53.6, 7.4] },
};
