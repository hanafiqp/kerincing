import { solid, gloss } from "./kit.js";
const C = { base: "#2F6FEB", shade: "#1D4FB8", light: "#DDE8FF", badge: "#FFC94D", badgeShade: "#D99A1A", lamp: "#FF5A5F", glow: "#FFD84D" };
// Police station: a beacon on the roof, a badge over the door. The beacon flashes with the siren.
const BODY = "M9.5 16 H38.5 A2.5 2.5 0 0 1 41 18.5 V44 H7 V18.5 A2.5 2.5 0 0 1 9.5 16 Z";
const BASE = `x="17" y="13" width="14" height="4.5" rx="1.8"`;
const DOME = "M19 13.5 V10.5 A5 5 0 0 1 29 10.5 V13.5 Z";
const BADGE = "M24 20 L29.5 22 V25.5 Q29.5 29.4 24 31.5 Q18.5 29.4 18.5 25.5 V22 Z";
const WINS = [10.5, 32.5];
const win = (x, extra = "") => `<rect x="${x}" y="21" width="5" height="9" rx="1.6"${extra}/>`;
const DOOR = "M19.5 44 V36.5 A2.5 2.5 0 0 1 22 34 H26 A2.5 2.5 0 0 1 28.5 36.5 V44 Z";
const RAYS = "M13.5 6.5 L16 8.2 M34.5 6.5 L32 8.2 M24 1.6 V3.6";
export default {
  name: "police-station", label: "Police station", group: "Buildings", story: "Roof beacon flashes, siren wails", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <path d="${DOME}" fill="${C.lamp}"/>
  <path data-part="beacon" d="${DOME}" fill="${C.glow}" opacity="0"/>
  <rect ${BASE} fill="${C.shade}"/>
  <g data-part="rays" opacity="0"><path d="${RAYS}" stroke="${C.glow}" stroke-width="2" stroke-linecap="round"/></g>
  ${solid(BADGE, { base: C.badge, shade: C.badgeShade }, 1)}
  ${WINS.map((x) => win(x, ` fill="${C.light}"`)).join("")}
  <path d="${DOOR}" fill="${C.light}"/>
  ${gloss(10, 18, 5)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><path d="${DOME}"/>
  <path data-part="beacon" class="ko" d="M21 13 V11 A3 3 0 0 1 27 11 V13 Z" opacity="0"/>
  <rect class="gap" ${BASE}/><rect ${BASE}/>
  <g data-part="rays" opacity="0"><rect x="23" y="1" width="2" height="3" rx="1"/><rect x="13.3" y="6" width="3" height="2" rx="1" transform="rotate(34 14.8 7)"/><rect x="31.7" y="6" width="3" height="2" rx="1" transform="rotate(-34 33.2 7)"/></g>
  <path class="ko" d="${BADGE}"/>
  ${WINS.map((x) => win(x, ' class="ko"')).join("")}
  <path class="ko" d="${DOOR}"/>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${DOME}"/>
  <path data-part="beacon" class="lit" d="M20.8 13.2 V10.8 A3.2 3.2 0 0 1 27.2 10.8 V13.2 Z" opacity="0"/>
  <rect class="s" ${BASE}/>
  <g data-part="rays" opacity="0"><path d="${RAYS}"/></g>
  <path class="s lt" d="${BADGE}"/>
  ${WINS.map((x) => win(x, ' class="s lt"')).join("")}
  <path class="s lt" d="${DOOR}"/>`,
  parts: { beacon: null, rays: null },
  motion: [{ verb: "light", glow: "beacon", rays: "rays", blink: 3, hold: 400, tone: "none", sfx: "siren" }],
  pen: { 0: [34.4, 7.4], 3: "M18.3 15.25 L29.7 15.25" },
};
