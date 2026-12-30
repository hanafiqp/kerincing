import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2461C2", light: "#F3F8FF", rule: "#A9C8F7", fresh: "#FFC93C", freshShade: "#D99A1A" };
// The Table icon with an "add" badge: a new column, in another color, slides in on the right.
const FRAME = "M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z";
const HEAD = "M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z";
const GRID = "M17.5 17 V41 M4 29 H30.5";
const NEW = "M30.5 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H30.5 Z", INNER = "M30.5 17 H44";
const CELLS = `<rect class="ko" x="7.4" y="18.9" width="8.8" height="8.8" rx="1.4"/><rect class="ko" x="18.8" y="18.9" width="9" height="8.8" rx="1.4"/><rect class="ko" x="7.4" y="30.3" width="8.8" height="7.3" rx="1.4"/><rect class="ko" x="18.8" y="30.3" width="9" height="7.3" rx="1.4"/>`;
const BADGE = `cx="35.5" cy="35" r="8.5"`;
export default {
  name: "table-column-add", label: "Add column", group: "Databases", story: "New column slides in, plus pops", color: C.base, accent: C.fresh,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="table">${solid(FRAME, { base: C.light, shade: C.shade }, 1.8)}
  <path d="${GRID}" fill="none" stroke="${C.rule}" stroke-width="2"/><path d="${HEAD}" fill="${C.base}"/>${gloss(9, 9, 12)}</g>
  <g data-part="fresh"><path d="${NEW}" fill="${C.fresh}"/><path d="${INNER}" stroke="${C.freshShade}" stroke-width="2"/></g>
  <g data-part="badge"><circle class="sh" cx="35.5" cy="36.4" r="8.5" fill="${C.shade}"/><circle ${BADGE} fill="${C.base}"/>
    <rect x="34.1" y="30.5" width="2.8" height="9" rx="1.4" fill="#fff"/><rect x="31" y="33.6" width="9" height="2.8" rx="1.4" fill="#fff"/></g>
</svg>`,
  glyph: `
  <g data-part="table"><path d="${FRAME}"/>${CELLS}</g>
  <g data-part="fresh"><path class="gap" d="${NEW}"/><path class="t2" d="${NEW}"/></g>
  <g data-part="badge"><circle class="gap" ${BADGE}/><circle ${BADGE}/><rect class="ko" x="34" y="30.5" width="3" height="9" rx="1.5"/><rect class="ko" x="31" y="33.5" width="9" height="3" rx="1.5"/></g>`,
  line: `
  <g data-part="table"><path class="s lt" d="${FRAME}"/><path d="${GRID}"/><path class="s" d="${HEAD}"/></g>
  <g data-part="fresh"><path class="s ac" d="${NEW}"/><path d="${INNER}"/></g>
  <g data-part="badge"><circle class="s" ${BADGE}/><path d="M35.5 31 V39 M31.5 35 H39.5"/></g>`,
  parts: { table: null, fresh: null, badge: null },
  glass: { front: ["badge"], back: ["table", "fresh"] },
  motion: [
    { verb: "slide", part: "fresh", by: [4, 0], hold: 60, material: "drawer" },
    { verb: "pop", sfx: "add", part: "badge", scale: 1.28, delay: 460, tone: "none" },
  ],
  pen: { 0: [99.2, 7.4] },
};
