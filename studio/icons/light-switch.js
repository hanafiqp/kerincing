import { solid, gloss } from "./kit.js";
const C = { base: "#FFD23F", shade: "#D9A90F", light: "#FFF3B0", lever: "#8A6D00", lit: "#FFFCEB", ray: "#F59E0B" };
const PLATE = "M17 4 H31 A5 5 0 0 1 36 9 V39 A5 5 0 0 1 31 44 H17 A5 5 0 0 1 12 39 V9 A5 5 0 0 1 17 4 Z";
const BOSS = `x="18" y="13" width="12" height="22" rx="6"`;
const LEVER = `x="21" y="24" width="6" height="7.5" rx="3"`;
const RAYS = "M8 10 L4.5 7.5 M7.5 18 H4 M8 26 L4.5 28.5 M40 10 L43.5 7.5 M40.5 18 H44 M40 26 L43.5 28.5";
// Glyph has no strokes: the same rays as filled capsules.
const cap = (x1, y1, x2, y2) => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, l = Math.hypot(x2 - x1, y2 - y1);
  return `<rect x="${x1 - 1.2}" y="${y1 - 1.2}" width="${(l + 2.4).toFixed(2)}" height="2.4" rx="1.2" transform="rotate(${a.toFixed(1)} ${x1} ${y1})"/>`;
};
const RAY_CAPS = [[8, 10, 4.5, 7.5], [7.5, 18, 4, 18], [8, 26, 4.5, 28.5], [40, 10, 43.5, 7.5], [40.5, 18, 44, 18], [40, 26, 43.5, 28.5]].map((r) => cap(...r)).join("");
export default {
  name: "light-switch", label: "Light switch", group: "Office & tech", story: "Toggle flips up, light glows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.ray}" stroke-width="2.4" stroke-linecap="round"><path d="${RAYS}"/></g>
  ${solid(PLATE, C)}
  <circle class="dt" cx="24" cy="8.2" r="1.1" fill="${C.shade}"/><circle class="dt" cx="24" cy="39.8" r="1.1" fill="${C.shade}"/>
  <rect ${BOSS} fill="${C.light}"/>
  <rect data-part="glow" ${BOSS} fill="${C.lit}" opacity="0"/>
  <g data-part="lever"><rect class="sh" x="21" y="25" width="6" height="7.5" rx="3" fill="${C.shade}"/>
    <rect ${LEVER} fill="${C.lever}"/></g>
  ${gloss(15, 6.5, 5)}
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0">${RAY_CAPS}</g>
  <path d="${PLATE}"/><circle class="ko dt" cx="24" cy="8.2" r="1.2"/><circle class="ko dt" cx="24" cy="39.8" r="1.2"/>
  <rect class="ko" ${BOSS}/>
  <rect data-part="glow" class="lit" ${BOSS} opacity="0"/>
  <rect data-part="lever" ${LEVER}/>`,
  // Fun: the cream socket turns the plate's warm yellow when the light comes on.
  line: `
  <g data-part="rays" opacity="0"><path d="${RAYS}"/></g>
  <path class="s" d="${PLATE}"/><circle class="dot dt" cx="24" cy="8.2" r="1"/><circle class="dot dt" cx="24" cy="39.8" r="1"/>
  <rect class="s lt" ${BOSS}/>
  <rect data-part="glow" class="s" ${BOSS} opacity="0"/>
  <rect data-part="lever" class="s lt" ${LEVER}/>`,
  parts: { rays: null, glow: null, lever: null },
  motion: [
    { verb: "slide", part: "lever", by: [0, -8.5], hold: 420, material: "switch" },
    { verb: "light", glow: "glow", rays: "rays", delay: 90, hold: 250, tone: "none" },
  ],
  pen: { 1: [23.6, 7.4] },
};
