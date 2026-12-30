import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661E", light: "#FFE2C7", glow: "#FFD84D", wall: "#FFA766" };
// Roof with eaves wider than the walls; the chimney stands behind it.
const ROOF = "M5.6 21.4 L21.4 7.6 A4 4 0 0 1 26.6 7.6 L42.4 21.4 A2.2 2.2 0 0 1 41 25.2 H7 A2.2 2.2 0 0 1 5.6 21.4 Z";
const WALLS = "M9 22 H39 V39.5 A3.5 3.5 0 0 1 35.5 43 H12.5 A3.5 3.5 0 0 1 9 39.5 Z";
const CHIMNEY = `x="30.5" y="8" width="5.5" height="11" rx="1.6"`;
// The door hangs on its left edge; behind it a warm lit doorway.
const DOOR = "M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z";
const WIN = `x="26" y="28.5" width="9" height="7" rx="2"`;
export default {
  name: "home", label: "Home", group: "Interface", story: "Door swings open, window lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${CHIMNEY} fill="${C.shade}"/>
  ${solid(WALLS, { base: C.wall, shade: C.shade })}
  <path d="${DOOR}" fill="${C.glow}"/>
  <g data-part="door"><path d="${DOOR}" fill="${C.shade}"/><circle class="dt" cx="19.6" cy="38" r="1.1" fill="${C.light}"/></g>
  <rect ${WIN} fill="${C.light}"/>
  <rect data-part="glow" ${WIN} fill="${C.glow}" opacity="0"/>
  <path class="dt" d="M30.5 28.5 V35.5 M26 32 H35" fill="none" stroke="${C.wall}" stroke-width="1.6"/>
  ${solid(ROOF, C, 1.6)}
  ${gloss(14, 18, 7)}
</svg>`,
  glyph: `
  <rect ${CHIMNEY}/>
  <path d="${WALLS}"/><path class="ko" d="${DOOR}"/>
  <g data-part="door"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/><circle class="ko dt" cx="19.6" cy="38" r="1.1"/></g>
  <rect class="ko" ${WIN}/>
  <rect data-part="glow" x="28" y="30.5" width="5" height="3" rx="1.5" opacity="0"/>
  <path class="gap" d="${ROOF}"/><path d="${ROOF}"/>`,
  line: `
  <rect class="s" ${CHIMNEY}/>
  <path class="s" d="${WALLS}"/><path class="s lt" d="${DOOR}"/>
  <g data-part="door"><path class="s" d="${DOOR}"/></g>
  <rect class="s" ${WIN}/>
  <rect data-part="glow" class="lit" x="27.6" y="30.1" width="5.8" height="3.8" rx="1.2" opacity="0"/>
  <path class="s" d="${ROOF}"/>`,
  parts: { door: null, glow: null },
  motion: [
    { verb: "open", part: "door", hinge: [13, 37], mode: "fold", axis: "x", fold: 0.25, hold: 520, material: "hard" },
    { verb: "light", glow: "glow", hold: 520, tone: "none", delay: 200 },
  ],
  pen: { 1: [38.6, 6.9], 6: [12.8, 6.6] },
};
