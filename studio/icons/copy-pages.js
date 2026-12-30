const C = { base: "#3D7BFF", shade: "#2457D1", light: "#DCE7FF" };
const BACK = { base: "#A9C8FF", shade: "#7FA6E8" };
// The original page behind, the copy in front with a folded corner.
const ORIG = "M10 5 H28 A3 3 0 0 1 31 8 V32 A3 3 0 0 1 28 35 H10 A3 3 0 0 1 7 32 V8 A3 3 0 0 1 10 5 Z";
const COPY = "M20 13 H33 L41 21 V41 A3 3 0 0 1 38 44 H20 A3 3 0 0 1 17 41 V16 A3 3 0 0 1 20 13 Z";
const FOLD = "M33 13 V18 A3 3 0 0 0 36 21 H41 Z";
export default {
  name: "copy-pages", label: "Copy", group: "Editing & text", story: "Copy slides over, slides back", color: C.base, accent: BACK.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${ORIG}" fill="${BACK.shade}" transform="translate(0 1.4)"/><path d="${ORIG}" fill="${BACK.base}"/>
  <g data-part="copy"><path class="sh" d="${COPY}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${COPY}" fill="${C.base}"/>
    <path d="${FOLD}" fill="${C.light}"/>
    <rect class="dt" x="21.5" y="27" width="14" height="2.4" rx="1.2" fill="${C.light}"/>
    <rect class="dt" x="21.5" y="33" width="10" height="2.4" rx="1.2" fill="${C.light}"/>
    <rect class="hl" x="20" y="16" width="8" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <path d="${ORIG}"/>
  <g data-part="copy"><path class="gap" d="${COPY}"/><path d="${COPY}"/><path class="ko" d="M33 13 V18 A3 3 0 0 0 36 21 H41 L33 13 Z"/>
    <rect class="ko dt" x="21.5" y="27" width="14" height="2.4" rx="1.2"/><rect class="ko dt" x="21.5" y="33" width="10" height="2.4" rx="1.2"/></g>`,
  line: `
  <path class="s ac" d="${ORIG}"/>
  <g data-part="copy"><path class="s" d="${COPY}"/><path class="s lt" d="${FOLD}"/></g>`,
  parts: { copy: null },
  motion: [{ verb: "slide", sfx: "rustle", part: "copy", by: [-6, -6], hold: 220, material: "none" }],
  pen: { 0: [9.2, 7.1], 1: [32, 7.1] },
};
