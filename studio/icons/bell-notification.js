import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#DB8A00", light: "#FFF0C2", badge: "#FF4D4F", badgeShade: "#D12F35" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// App bell: a dome with a flared rim, hung from a small loop on top.
const BELL = "M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z";
const LOOP = disc(24, 8.5, 3);
const CLAPPER = disc(24, 40.3, 3.6);
const BADGE = disc(36, 11.5, 5.5);
export default {
  name: "bell-notification", label: "Notification", group: "Interface", story: "Bell swings and dings, badge pops", color: C.base,
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bell">
    <path d="${LOOP}" fill="${C.shade}"/>
    <g data-part="clapper"><path d="${CLAPPER}" fill="${C.shade}"/></g>
    ${solid(BELL, C, 1.6)}
    <rect class="dt" x="11" y="31" width="26" height="2" rx="1" fill="${C.shade}" opacity=".6"/>
    <path class="hl" d="M17 25 V21.5 A7 7 0 0 1 20.5 15.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
    <g data-part="badge">${solid(BADGE, { base: C.badge, shade: C.badgeShade }, 1.2)}</g></g>
</svg>`,
  glyph: `
  <g data-part="bell"><path d="${LOOP}"/>
    <g data-part="clapper"><path d="${CLAPPER}"/></g>
    <path class="gap" d="${BELL}"/><path d="${BELL}"/>
    <g data-part="badge"><path class="gap" d="${BADGE}"/><path d="${BADGE}"/><circle class="ko dt" cx="36" cy="11.5" r="2"/></g></g>`,
  line: `
  <g data-part="bell"><path class="s" d="${LOOP}"/>
    <g data-part="clapper"><path class="s" d="${CLAPPER}"/></g>
    <path class="s" d="${BELL}"/><path class="dt" d="M14 32 H34"/>
    <g data-part="badge"><path class="s lt" d="${BADGE}"/></g></g>`,
  parts: { bell: null, clapper: "bell", badge: "bell" },
  motion: [
    { verb: "ring", part: "bell", pivot: [24, 7], style: "swing", amp: 15, cycles: 3, tone: "bell", pitch: 1318, lag: { part: "clapper", pivot: [24, 33], amp: 18 } },
    { verb: "pop", part: "badge", scale: 1.4, delay: 120 },
  ],
  pen: { 2: [9.2, 6.9] },
};
