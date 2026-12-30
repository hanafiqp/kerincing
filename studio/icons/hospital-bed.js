import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D0", light: "#DCEAFF", sheet: "#FFF8EC", sheetShade: "#E8DCC6", wheel: "#3A4560" };
// Side view, head on the left. The head half of the mattress (with the pillow) tilts up from the middle.
const FRAME = "M5 13.5 A2.5 2.5 0 0 1 10 13.5 V31 H38 V21.5 A2.5 2.5 0 0 1 43 21.5 V35 A2 2 0 0 1 41 37 H7 A2 2 0 0 1 5 35 Z";
const BACK = "M10 22 H24.5 V31 H10 Z";
const PILLOW = "M13.5 16.5 H19 A2.5 2.5 0 0 1 21.5 19 V22 H11 V19 A2.5 2.5 0 0 1 13.5 16.5 Z";
const FOOT = "M24.5 22 H38 V31 H24.5 Z";
const wheel = (cx) => `cx="${cx}" cy="40.5" r="3.5"`;
export default {
  name: "hospital-bed", label: "Hospital bed", group: "Health", story: "Backrest tilts up with a beep", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle ${wheel(12)} fill="${C.wheel}"/><circle ${wheel(36)} fill="${C.wheel}"/>
  <circle class="dt" cx="12" cy="40.5" r="1.2" fill="${C.light}"/><circle class="dt" cx="36" cy="40.5" r="1.2" fill="${C.light}"/>
  <g data-part="back">${solid(BACK, { base: C.sheet, shade: C.sheetShade }, 1)}<path d="${PILLOW}" fill="#fff"/></g>
  ${solid(FOOT, { base: C.sheet, shade: C.sheetShade }, 1)}
  ${solid(FRAME, C, 1.2)}
  <rect class="dt" x="28" y="32" width="8" height="1.6" rx=".8" fill="${C.light}"/>
  ${gloss(12, 32.5, 12)}
</svg>`,
  glyph: `
  <circle class="gap" ${wheel(12)}/><circle ${wheel(12)}/><circle class="gap" ${wheel(36)}/><circle ${wheel(36)}/>
  <g data-part="back"><path d="${BACK}"/><path class="gap" d="${PILLOW}"/><path d="${PILLOW}"/></g>
  <path class="gap" d="${FOOT}"/><path d="${FOOT}"/>
  <path class="gap" d="${FRAME}"/><path d="${FRAME}"/>`,
  line: `
  <circle class="s" ${wheel(12)}/><circle class="s" ${wheel(36)}/>
  <g data-part="back"><path class="s lt" d="${BACK}"/><path class="s lt" d="${PILLOW}"/></g>
  <path class="s lt" d="${FOOT}"/>
  <path class="s" d="${FRAME}"/>`,
  parts: { back: null },
  motion: [{ verb: "open", sfx: "beep", part: "back", hinge: [24.5, 26.5], angle: 28, hold: 600, material: "hard" }],
  pen: { 5: [72.2, 7.4] },
};
