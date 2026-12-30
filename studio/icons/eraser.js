const C = { base: "#FF7EA6", shade: "#DB5482", light: "#FFE0EA" };
const SLEEVE = { base: "#5BA8FF", shade: "#3A84DB" };
// A block eraser, tilted so its worn pink end rubs the page; a card sleeve wraps the other end.
const TILT = `transform="rotate(-16 24 24)"`;
const BLOCK = "M9.5 15 H38.5 A3.5 3.5 0 0 1 42 18.5 V29.5 A3.5 3.5 0 0 1 38.5 33 H9.5 A3.5 3.5 0 0 1 6 29.5 V18.5 A3.5 3.5 0 0 1 9.5 15 Z";
const WRAP = "M21 13.5 H39.5 A3.5 3.5 0 0 1 43 17 V31 A3.5 3.5 0 0 1 39.5 34.5 H21 Z";
// Crumbs that fly off the rubbing end (below-left, under the tilt).
const blob = (x, y, r) => `M${x - r} ${y} A${r} ${r} 0 1 0 ${x + r} ${y} A${r} ${r} 0 1 0 ${x - r} ${y} Z`;
const CRUMBS = `${blob(7, 41, 2.3)} ${blob(14.5, 43, 1.9)} ${blob(4.5, 34.5, 1.8)}`;
export default {
  name: "eraser", label: "Eraser", group: "Editing & text", story: "Eraser scrubs, crumbs fly off", color: C.base, accent: SLEEVE.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="crumbs" d="${CRUMBS}" fill="${C.shade}" opacity="0"/>
  <g data-part="eraser"><g ${TILT}>
    <path class="sh" d="${BLOCK}" fill="${C.shade}" transform="translate(0 1.8)"/><path d="${BLOCK}" fill="${C.base}"/>
    <rect class="hl" x="9" y="17.5" width="8" height="1.6" rx=".8" fill="#fff" opacity=".45"/>
    <path class="sh" d="${WRAP}" fill="${SLEEVE.shade}" transform="translate(0 1.8)"/><path d="${WRAP}" fill="${SLEEVE.base}"/>
    <rect class="dt" x="26" y="22" width="12" height="2.2" rx="1.1" fill="#fff" opacity=".7"/>
    <rect class="dt" x="26" y="26" width="8" height="2.2" rx="1.1" fill="#fff" opacity=".5"/></g></g>
</svg>`,
  glyph: `
  <path data-part="crumbs" d="${CRUMBS}" opacity="0"/>
  <g data-part="eraser"><g ${TILT}>
    <path d="${BLOCK}"/><path class="gap" d="${WRAP}"/><path d="${WRAP}"/>
    <rect class="ko dt" x="26" y="22.5" width="11" height="2.4" rx="1.2"/></g></g>`,
  line: `
  <path data-part="crumbs" class="s" d="${CRUMBS}" opacity="0"/>
  <g data-part="eraser"><g ${TILT}>
    <path class="s" d="${BLOCK}"/><path class="s ac" d="${WRAP}"/></g></g>`,
  parts: { crumbs: null, eraser: null },
  motion: [
    // Pivot low under the block, so a small rattle reads as a sideways scrub.
    { verb: "ring", sfx: "rasp", part: "eraser", pivot: [22, 48], style: "rattle", amp: 6, tone: "none" },
    { verb: "light", glow: "crumbs", delay: 120, hold: 650, tone: "none" },
  ],
  pen: { 1: [87.8, 7.1], 2: [69.8, 6.2] },
};
