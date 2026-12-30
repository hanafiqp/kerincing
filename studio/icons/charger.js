import { solid, gloss } from "./kit.js";
const C = { base: "#34C759", shade: "#23963F", light: "#D9F7E1", accent: "#C9D3E0" };
// Square wall charger: flat blades on top, a lightning bolt on its face, cable and plug end below.
const BRICK = "M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z";
const BLADE_L = `x="16.5" y="4" width="4" height="8" rx="1.2"`;
const BLADE_R = `x="27.5" y="4" width="4" height="8" rx="1.2"`;
const CABLE = `x="21.5" y="32" width="5" height="8"`;
const TIP = `x="19" y="38" width="10" height="6" rx="2"`;
const BOLT = "M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z";
export default {
  name: "charger", label: "Charger", group: "Devices", story: "Bolt glows, charging chime plays", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${BLADE_L} fill="${C.accent}"/><rect ${BLADE_R} fill="${C.accent}"/>
  <rect ${CABLE} fill="${C.shade}"/>
  <rect ${TIP} fill="${C.base}"/>
  ${solid(BRICK, C, 1.6)}
  <path d="${BOLT}" fill="${C.light}"/>
  <path data-part="boltGlow" d="${BOLT}" fill="#FFE45C" opacity="0"/>
  ${gloss(14, 12, 6)}
</svg>`,
  glyph: `
  <rect ${BLADE_L}/><rect ${BLADE_R}/><rect ${CABLE}/><rect ${TIP}/>
  <path d="${BRICK}"/><path class="ko" d="${BOLT}"/>
  <path data-part="boltGlow" d="M24.6 17.5 L21.5 22 H24.5 L23.8 25.5 L27 21.2 H24.2 Z" opacity="0"/>`,
  line: `
  <rect class="s ac" ${BLADE_L}/><rect class="s ac" ${BLADE_R}/><rect class="s" ${CABLE}/><rect class="s" ${TIP}/>
  <path class="s" d="${BRICK}"/><path class="s lt" d="${BOLT}"/>
  <path data-part="boltGlow" class="lit" d="${BOLT}" opacity="0"/>`,
  parts: { boltGlow: null },
  motion: [{ verb: "light", sfx: "success", glow: "boltGlow", blink: 2, hold: 500 }],
  pen: { 0: "M18.5 5.3 L18.5 10.7", 1: "M29.5 5.3 L29.5 10.7", 4: [25.4, 6.6] },
};
