import { solid, gloss } from "./kit.js";
const C = { base: "#7C5CFF", shade: "#5537D6", light: "#DDD4FF", glass: "#2E2752", lamp: "#FFD66B", lcd: "#A6FFB8" };
const BODY = "M7 10 H41 A3 3 0 0 1 44 13 V35 A3 3 0 0 1 41 38 H7 A3 3 0 0 1 4 35 V13 A3 3 0 0 1 7 10 Z";
const BOWL = "M12.5 26.5 H26.5 A7 5 0 0 1 12.5 26.5 Z";
const key = (x, y) => `<rect class="dt" x="${x}" y="${y}" width="2.2" height="1.6" rx=".6" fill="${C.light}" opacity=".8"/>`;
export default {
  name: "microwave", label: "Microwave", group: "Food & drink", story: "Start beeps, inside lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="dt" x="8" y="38" width="5" height="2.5" rx="1" fill="${C.shade}"/><rect class="dt" x="35" y="38" width="5" height="2.5" rx="1" fill="${C.shade}"/>
  ${solid(BODY, C, 1.8)}
  <rect x="8" y="14" width="23" height="20" rx="2" fill="${C.glass}"/>
  <rect data-part="glow" x="8" y="14" width="23" height="20" rx="2" fill="${C.lamp}" opacity="0"/>
  <path d="${BOWL}" fill="${C.light}"/>
  <path class="hl" d="M11 17 L15 17" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
  <rect x="34.5" y="14" width="6" height="4" rx="1" fill="${C.glass}"/>
  <rect data-part="screen" x="34.5" y="14" width="6" height="4" rx="1" fill="${C.lcd}" opacity="0"/>
  ${key(34.5, 21)}${key(38.3, 21)}${key(34.5, 24)}${key(38.3, 24)}
  <circle data-part="button" cx="37.5" cy="30.5" r="2.8" fill="${C.light}"/>
  ${gloss(9, 11.6, 10)}
</svg>`,
  glyph: `
  <rect class="dt" x="8" y="38" width="5" height="2.5" rx="1"/><rect class="dt" x="35" y="38" width="5" height="2.5" rx="1"/>
  <path d="${BODY}"/>
  <rect class="ko" x="8" y="14" width="23" height="20" rx="2"/>
  <rect data-part="glow" x="10.5" y="16.5" width="18" height="15" rx="1.5" opacity="0"/>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>
  <rect class="ko" x="34.5" y="14" width="6" height="4" rx="1"/>
  <rect data-part="screen" x="35.6" y="15.1" width="3.8" height="1.8" rx=".6" opacity="0"/>
  <rect class="ko dt" x="34.5" y="21" width="2.2" height="1.6" rx=".6"/><rect class="ko dt" x="38.3" y="21" width="2.2" height="1.6" rx=".6"/>
  <rect class="ko dt" x="34.5" y="24" width="2.2" height="1.6" rx=".6"/><rect class="ko dt" x="38.3" y="24" width="2.2" height="1.6" rx=".6"/>
  <circle data-part="button" class="ko" cx="37.5" cy="30.5" r="2.6"/>`,
  line: `
  <path class="s" d="${BODY}"/>
  <rect class="s lt" x="8" y="14" width="23" height="20" rx="3"/>
  <rect data-part="glow" class="lit" x="11" y="17" width="17" height="14" rx="1" opacity="0"/>
  <path class="s" d="${BOWL}"/>
  <rect class="s lt dt" x="34.5" y="14" width="6" height="4" rx="1"/>
  <rect data-part="screen" class="lit" x="35.7" y="15.2" width="3.6" height="1.6" rx=".6" opacity="0"/>
  <circle data-part="button" class="s lt" cx="37.5" cy="30.5" r="2.6"/>`,
  parts: { glow: null, screen: null, button: null },
  motion: [{ verb: "press", part: "button", depth: 1, glow: ["glow", "screen"], ding: 1760 }],
  pen: { 0: [40.4, 7.4], 1: [22.4, 6.2], 3: "M25.43 28.13 L22.46 28.56 Q19.5 29 16.54 28.56 L13.57 28.13" },
};
