const C = { base: "#F2B544", shade: "#C98C17", light: "#FFF0CC" };
// A chunky wooden ruler. Held down at its left end on a desk edge, the free end twangs.
const RULER = "M7 16 H41 A3 3 0 0 1 44 19 V29 A3 3 0 0 1 41 32 H7 A3 3 0 0 1 4 29 V19 A3 3 0 0 1 7 16 Z";
const MAJOR = [14, 24, 34];
const MINOR = [9, 19, 29, 39];
export default {
  name: "ruler", label: "Ruler", group: "Editing & text", story: "Ruler twangs on the desk edge", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ruler"><path class="sh" d="${RULER}" fill="${C.shade}" transform="translate(0 2)"/><path d="${RULER}" fill="${C.base}"/>
    ${MAJOR.map((x) => `<rect x="${x - 1}" y="16" width="2" height="7.5" rx="1" fill="${C.shade}"/>`).join("")}
    ${MINOR.map((x) => `<rect class="dt" x="${x - 0.8}" y="16" width="1.6" height="4.5" rx=".8" fill="${C.shade}"/>`).join("")}
    <rect class="hl" x="7" y="28" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/></g>
</svg>`,
  glyph: `
  <g data-part="ruler"><path d="${RULER}"/>
    ${MAJOR.map((x) => `<rect class="ko" x="${x - 1.2}" y="15" width="2.4" height="8.5" rx="1.2"/>`).join("")}
    ${MINOR.map((x) => `<rect class="ko dt" x="${x - 1}" y="15" width="2" height="5" rx="1"/>`).join("")}</g>`,
  line: `
  <g data-part="ruler"><path class="s" d="${RULER}"/>
    <path d="${MAJOR.map((x) => `M${x} 16 V22.5`).join(" ")}"/></g>`,
  parts: { ruler: null },
  motion: [{ verb: "ring", sfx: "boing", part: "ruler", pivot: [10, 24], style: "swing", amp: 9, cycles: 4, tone: "none" }],
  pen: { 0: [39.8, 7.3] },
};
