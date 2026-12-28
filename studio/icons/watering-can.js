import { solid } from "./kit.js";
const C = { base: "#7DBB34", shade: "#5A9118", light: "#E2F5C8", water: "#3FA9F5" };
const BODY = "M7 19 H21 A3 3 0 0 1 24 22 V36 A3 3 0 0 1 21 39 H7 A3 3 0 0 1 4 36 V22 A3 3 0 0 1 7 19 Z";
// Handle and spout are tubes, so they are drawn as thick lines.
// The rose (sprinkler head) flares out at the spout tip, facing up and right.
const ROSE = "M32.1 15.3 L32.8 10.5 L40 15.9 L35.7 17.9 Z";
export default {
  name: "watering-can", label: "Watering can", group: "Leisure", story: "Can tips forward, water sprinkles down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="stream" d="M38.5 26 L37.5 41 M41.5 28 V42 M44.5 30 L45.5 41" fill="none" stroke="${C.water}" stroke-width="2" stroke-linecap="round" stroke-dasharray="2.6 2.8" opacity="0"/>
  <g data-part="can">
    <path d="M9.5 20 C9.5 9.5 18.5 9.5 18.5 20" fill="none" stroke="${C.shade}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M22 32 L34 16.2" fill="none" stroke="${C.base}" stroke-width="3.8" stroke-linecap="round"/>
    <path d="${ROSE}" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.4" stroke-linejoin="round"/>
    ${solid(BODY, C)}
    <rect class="dt" x="4" y="27" width="20" height="3" fill="${C.light}" opacity=".7"/>
    <rect class="hl" x="7" y="21.5" width="1.8" height="12" rx=".9" fill="#fff" opacity=".35"/></g>
</svg>`,
  parts: { stream: null, can: null },
  motion: [{ verb: "pour", part: "can", pivot: [16, 30], angle: 24, hold: 800, stream: "stream" }],
};
