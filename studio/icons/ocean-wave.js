const C = { base: "#16A6D9", shade: "#0D7FAD", light: "#CBF0FC", foam: "#EFFAFF" };
const f = (v) => +v.toFixed(2);
// The crest: a back slope rising from the sea, a lip curling over a hollow (circle round (25, 19)),
// and the face running down into the sea. Its foot is hidden behind the sea.
const CX = 25, CY = 19, RO = 13, RI = 6.5;
const at = (r, deg) => { const t = (deg * Math.PI) / 180; return `${f(CX + r * Math.cos(t))} ${f(CY + r * Math.sin(t))}`; };
const CREST = `M4 37 V33 C9 31 12 25.5 12 19 A${RO} ${RO} 0 1 1 ${at(RO, 20)} A3.25 3.25 0 0 1 ${at(RI, 20)}`
  + ` A${RI} ${RI} 0 1 0 ${at(RI, 160)} C18.6 26 21 33 28 34 V37 Z`;
// The sea in front, with a gently wavy top.
const SEA = "M4 31.5 Q8 29.5 12 31.5 T20 31.5 T28 31.5 T36 31.5 T44 31.5 V38 A3 3 0 0 1 41 41 H7 A3 3 0 0 1 4 38 Z";
export default {
  name: "ocean-wave", label: "Ocean wave", group: "Weather & nature", story: "Wave curls and rolls to shore", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="crest">
    <path class="sh" d="${CREST}" fill="${C.shade}" transform="translate(1.2 1.2)"/>
    <path d="${CREST}" fill="${C.base}"/>
    <path class="hl" d="M15 15 A11 11 0 0 1 24 8.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
    <circle class="dt" cx="33.5" cy="15" r="1.3" fill="${C.foam}"/><circle class="dt" cx="36" cy="18.5" r="1" fill="${C.foam}"/></g>
  <path class="sh" d="${SEA}" fill="${C.shade}" transform="translate(0 1.5)"/>
  <path d="${SEA}" fill="${C.light}"/>
  <path class="dt" d="M10 36 H18 M26 37 H34" fill="none" stroke="${C.base}" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="crest"><path d="${CREST}"/></g>
  <path class="gap" d="${SEA}"/><path class="t2" d="${SEA}"/>`,
  line: `
  <g data-part="crest"><path class="s" d="${CREST}"/></g>
  <path class="s lt" d="${SEA}"/><path class="dt" d="M10 36 H18 M26 37 H34"/>`,
  parts: { crest: null },
  motion: [{ verb: "slide", sfx: "water", part: "crest", by: [4, 0], hold: 260, material: "whoosh" }],
  pen: { 0: [50.6, 7.4], 1: "M5.11 35.84 L19.08 36.47 Q20.75 36.54 22.37 36.14 Q24 35.75 25.63 36.14 Q27.25 36.54 28.92 36.47 L42.89 35.84" },
};
