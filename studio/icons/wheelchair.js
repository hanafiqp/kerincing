import { solid, gloss } from "./kit.js";
const C = { base: "#10B981", shade: "#0A8A60", light: "#D5F7EA", tyre: "#3A4560", seat: "#0E9F70" };
// An empty wheelchair seen from the side, facing right: push handle, backrest, seat,
// a big rear wheel, a small castor and a footrest. It rolls forward and the wheel turns.
const BACK = "M7.5 7 H15 A2.5 2.5 0 0 1 17.5 9.5 V24 H12.5 V11.5 H7.5 A2.25 2.25 0 0 1 7.5 7 Z";
const SEAT = "M12.5 19 H32 A2.5 2.5 0 0 1 34.5 21.5 V25 H12.5 Z";
const LEG = "M29.5 24 H34 L36.7 34.5 H41 A2 2 0 0 1 41 38.5 H33.5 Z";
const WHEEL = `cx="17" cy="33" r="10"`;
const CASTOR = `cx="35" cy="41" r="2.8"`;
export default {
  name: "wheelchair", label: "Wheelchair", group: "Health", story: "Rolls forward, the big wheel turns", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chair">
    ${solid(LEG, C, 1)}
    <circle ${CASTOR} fill="${C.tyre}"/>
    ${solid(BACK, C, 1)}
    ${solid(SEAT, C, 1.2)}
    <g data-part="wheel"><circle ${WHEEL} fill="${C.light}" stroke="${C.tyre}" stroke-width="2.6"/>
      <circle cx="17" cy="33" r="6.5" fill="none" stroke="${C.base}" stroke-width="1.8"/>
      <path d="M17 26.5 V39.5" stroke="${C.base}" stroke-width="1.8"/>
      <path class="dt" d="M10.5 33 H23.5" stroke="${C.base}" stroke-width="1.4"/>
      <circle cx="17" cy="33" r="2" fill="${C.shade}"/></g>
    ${gloss(19, 20.5, 8)}</g>
</svg>`,
  glyph: `
  <g data-part="chair"><path d="${LEG}"/><circle class="gap" ${CASTOR}/><circle ${CASTOR}/>
    <path d="${BACK}"/><path class="gap" d="${SEAT}"/><path d="${SEAT}"/>
    <g data-part="wheel"><circle class="gap" ${WHEEL}/><circle ${WHEEL}/><circle class="ko" cx="17" cy="33" r="6.8"/>
      <rect x="16.1" y="26.5" width="1.8" height="13"/><circle cx="17" cy="33" r="2.4"/></g></g>`,
  line: `
  <g data-part="chair"><path class="s" d="${LEG}"/><circle class="s" ${CASTOR}/>
    <path class="s" d="${BACK}"/><path class="s" d="${SEAT}"/>
    <g data-part="wheel"><circle class="s lt" ${WHEEL}/><path d="M17 27.5 V38.5"/><circle class="dot" cx="17" cy="33" r="1.5"/></g></g>`,
  parts: { chair: null, wheel: "chair" },
  motion: [
    { verb: "slide", sfx: "skate", part: "chair", by: [4, 0], hold: 420, material: "none" },
    { verb: "spin", part: "wheel", pivot: [17, 33], turns: 1, dir: 1, duration: 650, sound: "none" },
  ],
  pen: { 0: "M41.69 36.5 L35.09 36.5 L31.94 24.69", 2: "M6.55 9.25 L15 9.25 L15 22.7", 3: "M33.2 22 L13.8 22", 4: [56.6, 5.6] },
};
