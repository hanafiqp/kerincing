import { solid } from "./kit.js";
const C = { base: "#F2B233", shade: "#C98A12", light: "#FFF3D1", hand: "#6B4407" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Hunter pocket watch: gold case with a bow ring and crown at 12, a front lid hinged at 9 o'clock.
// The lid has a small window (a half-hunter). Pressing the crown springs the lid; it flips out to the left and shows the whole face.
const CASE = disc(24, 28, 15);
const FACE = disc(24, 28, 11.5);
// Inner circle wound the other way, so it cuts a window in the lid (half-hunter): the hands show through.
const hole = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
const LID = `${CASE} ${hole(24, 28, 7.6)}`;
const BOW_O = disc(24, 7, 3.8), BOW_I = disc(24, 7, 1.9);
const CROWN = `x="20.8" y="9.5" width="6.4" height="5" rx="1.6"`;
export default {
  name: "pocket-watch", label: "Pocket watch", group: "Time", story: "Crown clicks, lid flips, hand ticks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BOW_O} ${BOW_I}" fill="${C.shade}" fill-rule="evenodd"/>
  <g data-part="crown"><rect ${CROWN} fill="${C.shade}"/></g>
  ${solid(CASE, C)}
  <path d="${FACE}" fill="${C.light}"/>
  ${[0, 90, 180, 270].map((a) => `<rect class="dt" x="23.1" y="18.2" width="1.8" height="2.6" rx=".9" fill="${C.shade}" transform="rotate(${a} 24 28)"/>`).join("")}
  <path d="M24 28 L28.5 30.6" stroke="${C.hand}" stroke-width="2.4" stroke-linecap="round"/>
  <path data-part="hand" d="M24 28 V19.6" stroke="${C.hand}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="24" cy="28" r="1.9" fill="${C.hand}"/>
  <g data-part="lid"><path class="sh" d="${LID}" fill="${C.shade}" transform="translate(0 1)"/><path d="${LID}" fill="${C.base}"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<circle class="dt" cx="24" cy="16.9" r="1.1" fill="${C.shade}" transform="rotate(${a} 24 28)"/>`).join("")}
    <path class="hl" d="M13.5 23.5 A11 11 0 0 1 19 17.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>
  <path data-part="lidIn" d="${LID}" fill="${C.shade}" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${BOW_O}"/><path class="ko" d="${BOW_I}"/>
  <g data-part="crown"><rect ${CROWN}/></g>
  <path d="${CASE}"/><path class="ko" d="${FACE}"/>
  <rect x="23" y="26.8" width="2.4" height="6" rx="1.2" transform="rotate(-60 24 28)"/>
  <rect data-part="hand" x="23" y="19.2" width="2" height="9.8" rx="1"/>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/></g>
  <path data-part="lidIn" d="${LID}" opacity="0"/>`,
  line: `
  <circle cx="24" cy="7" r="2.8"/>
  <g data-part="crown"><rect class="s" ${CROWN}/></g>
  <path class="s" d="${CASE}"/><path class="s lt" d="${FACE}"/>
  <path d="M24 28 L28 30.3"/><path data-part="hand" d="M24 28 V20.5"/><circle class="dot" cx="24" cy="28" r="2"/>
  <g data-part="lid"><path class="s" d="${LID}"/></g>
  <path data-part="lidIn" class="s" d="${LID}" opacity="0"/>`,
  parts: { crown: null, hand: null, lid: null, lidIn: null },
  motion: [
    { verb: "open", part: "lid", hinge: [9, 28], mode: "fold", axis: "x", fold: -0.3, back: "lidIn", pop: "crown", hold: 1100, material: "leather" },
    { verb: "spin", part: "hand", pivot: [24, 28], style: "tick", step: 30, steps: 3, delay: 400 },
  ],
};
