import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D0", light: "#DCEAFF", sheet: "#FFF8EC", sheetShade: "#E8DCC6", wheel: "#3A4560" };
// Side view, head on the left. The head half of the mattress (with the pillow) tilts up from the middle.
const HEADBOARD = "M7 12 A2 2 0 0 1 9 14 V36 H5 V14 A2 2 0 0 1 7 12 Z";
const FOOTBOARD = "M41 20 A2 2 0 0 1 43 22 V36 H39 V22 A2 2 0 0 1 41 20 Z";
const RAIL = "M5 31 H43 V34 A2 2 0 0 1 41 36 H7 A2 2 0 0 1 5 34 Z";
const LEGS = "M9.5 36 H12.5 V38 H9.5 Z M35.5 36 H38.5 V38 H35.5 Z";
const BACK = "M10 25 H24.5 V31 H10 A1 1 0 0 1 9 30 V26 A1 1 0 0 1 10 25 Z";
const PILLOW = "M12.5 19.5 H19 A2.5 2.5 0 0 1 21.5 22 V25 H10 V22 A2.5 2.5 0 0 1 12.5 19.5 Z";
const FOOT = "M24.5 25 H38 A1 1 0 0 1 39 26 V30 A1 1 0 0 1 38 31 H24.5 Z";
const wheel = (cx) => `cx="${cx}" cy="40.5" r="3"`;
export default {
  name: "hospital-bed", label: "Hospital bed", group: "Health", story: "Backrest tilts up with a beep", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LEGS}" fill="${C.shade}"/>
  <circle ${wheel(11)} fill="${C.wheel}"/><circle ${wheel(37)} fill="${C.wheel}"/>
  <circle class="dt" cx="11" cy="40.5" r="1.1" fill="${C.light}"/><circle class="dt" cx="37" cy="40.5" r="1.1" fill="${C.light}"/>
  <g data-part="back">${solid(BACK, { base: C.sheet, shade: C.sheetShade }, 1)}<path d="${PILLOW}" fill="#fff"/></g>
  ${solid(FOOT, { base: C.sheet, shade: C.sheetShade }, 1)}
  ${solid(RAIL, C, 1.2)}
  ${solid(HEADBOARD, C, 1.2)}${solid(FOOTBOARD, C, 1.2)}
  <rect class="dt" x="28" y="32" width="8" height="1.6" rx=".8" fill="${C.light}"/>
  ${gloss(12, 32, 12)}
</svg>`,
  glyph: `
  <path d="${LEGS}"/>
  <circle class="gap" ${wheel(11)}/><circle ${wheel(11)}/><circle class="gap" ${wheel(37)}/><circle ${wheel(37)}/>
  <g data-part="back"><path d="${BACK}"/><path class="gap" d="${PILLOW}"/><path d="${PILLOW}"/></g>
  <path class="gap" d="${FOOT}"/><path d="${FOOT}"/>
  <path class="gap" d="${RAIL}"/><path d="${RAIL}"/>
  <path class="gap" d="${HEADBOARD}"/><path d="${HEADBOARD}"/><path class="gap" d="${FOOTBOARD}"/><path d="${FOOTBOARD}"/>`,
  line: `
  <path class="s" d="${LEGS}"/>
  <circle class="s" ${wheel(11)}/><circle class="s" ${wheel(37)}/>
  <g data-part="back"><path class="s lt" d="${BACK}"/><path class="s lt" d="${PILLOW}"/></g>
  <path class="s lt" d="${FOOT}"/>
  <path class="s" d="${RAIL}"/>
  <path class="s" d="${HEADBOARD}"/><path class="s" d="${FOOTBOARD}"/>`,
  parts: { back: null },
  motion: [{ verb: "open", sfx: "beep", part: "back", hinge: [24.5, 28], angle: 28, hold: 600, material: "hard" }],
};
