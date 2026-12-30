import { solid, gloss } from "./kit.js";
const C = { base: "#3270E0", shade: "#2150AE", light: "#D3E2FB", metal: "#B9C2CF" };
const BADGE = "M14 12 H34 A4 4 0 0 1 38 16 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V16 A4 4 0 0 1 14 12 Z";
export default {
  name: "id-badge", label: "ID badge", group: "Front desk", story: "Swings on its lanyard clip", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="badge">
    <path d="M16.5 3.5 L22 10 M31.5 3.5 L26 10" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round"/>
    ${solid(BADGE, C)}
    <rect class="dt" x="19" y="15.5" width="10" height="2" rx="1" fill="${C.shade}"/>
    <rect x="17" y="20" width="14" height="12" rx="2" fill="${C.light}"/>
    <circle class="dt" cx="24" cy="24.5" r="2.8" fill="${C.base}"/>
    <path class="dt" d="M18.8 32 C18.8 29 21 27.8 24 27.8 C27 27.8 29.2 29 29.2 32 Z" fill="${C.base}"/>
    <rect class="dt" x="16" y="35.5" width="16" height="2.4" rx="1.2" fill="${C.light}"/>
    <rect class="dt" x="18.5" y="39.5" width="11" height="2" rx="1" fill="${C.light}" opacity=".6"/>
    ${gloss(13, 14, 4)}
    <rect x="20.5" y="8" width="7" height="6" rx="1.6" fill="${C.metal}"/></g>
</svg>`,
  glyph: `
  <g data-part="badge">
    <rect x="17.75" y="2.5" width="3" height="8.5" rx="1.5" transform="rotate(-40.2 19.25 6.75)"/>
    <rect x="27.25" y="2.5" width="3" height="8.5" rx="1.5" transform="rotate(40.2 28.75 6.75)"/>
    <path d="${BADGE}"/><rect class="ko" x="17" y="20" width="14" height="12" rx="3"/>
    <circle class="dt" cx="24" cy="24.5" r="2.8"/><path class="dt" d="M18.8 32 C18.8 29 21 27.8 24 27.8 C27 27.8 29.2 29 29.2 32 Z"/>
    <rect class="ko dt" x="16" y="35.5" width="16" height="2.4" rx="1.2"/>
    <rect class="gap" x="20.5" y="8" width="7" height="6" rx="2.5"/><rect x="20.5" y="8" width="7" height="6" rx="2.5"/></g>`,
  line: `
  <g data-part="badge">
    <path d="M16.5 3.5 L22 10 M31.5 3.5 L26 10"/>
    <path class="s" d="${BADGE}"/><rect class="s lt" x="17" y="20" width="14" height="12" rx="3"/>
    <circle class="dt" cx="24" cy="25" r="2.5"/><path class="dt" d="M18 37 H30"/>
    <rect class="s" x="20.5" y="8" width="7" height="6" rx="2.5"/></g>`,
  parts: { badge: null },
  motion: [{ verb: "ring", part: "badge", pivot: [24, 4], amp: 10, cycles: 2, tone: "tick" }],
  pen: { 1: [27.8, 7.4] },
};
