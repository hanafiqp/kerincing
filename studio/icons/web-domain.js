import { solid } from "./kit.js";
const C = { base: "#1BB3C6", shade: "#118292", light: "#DFF8FB", pill: "#FFFCF6", pillShade: "#D9D2C2" };
// The web as a globe of grid lines, with the address across it that names one place: a dot and a name.
const BALL = `cx="24" cy="24" r="19"`;
const MERIDIAN = "M24 5 C13.5 11 13.5 37 24 43 C34.5 37 34.5 11 24 5 Z";
const PILL = "M10 16.5 H38 A6 6 0 0 1 44 22.5 V25.5 A6 6 0 0 1 38 31.5 H10 A6 6 0 0 1 4 25.5 V22.5 A6 6 0 0 1 10 16.5 Z";
export default {
  name: "web-domain", label: "Domain", group: "Browser & web", story: "Globe turns, address is typed in", color: C.base,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ball"><circle class="sh" cx="24" cy="25.6" r="19" fill="${C.shade}"/><circle ${BALL} fill="${C.base}"/></g>
  <path data-part="turn" d="${MERIDIAN}" fill="none" stroke="${C.light}" stroke-width="2.2"/>
  <g data-part="address">${solid(PILL, { base: C.pill, shade: C.pillShade }, 1.4)}<circle cx="12" cy="24" r="2.5" fill="${C.base}"/><rect data-part="name" x="18" y="22.2" width="19.5" height="3.6" rx="1.8" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="ball"><circle ${BALL}/></g>
  <path data-part="turn" class="ko" fill-rule="evenodd" d="M24 5.4 C12.6 11 12.6 37 24 42.6 C35.4 37 35.4 11 24 5.4 Z M24 8.4 C31.6 13 31.6 35 24 39.6 C16.4 35 16.4 13 24 8.4 Z"/>
  <g data-part="address"><path class="gap" d="${PILL}"/><path d="${PILL}"/><circle class="ko" cx="12" cy="24" r="2.5"/><rect data-part="name" class="ko" x="18" y="22.2" width="19.5" height="3.6" rx="1.8"/></g>`,
  line: `
  <g data-part="ball"><circle class="s" ${BALL}/></g><path data-part="turn" d="${MERIDIAN}"/>
  <g data-part="address"><path class="s lt" d="${PILL}"/><circle class="dot" cx="12.5" cy="24" r="1.6"/><path data-part="name" d="M19 24 H36"/></g>`,
  parts: { ball: null, turn: null, address: null, name: "address" },
  glass: { front: ["address"], back: ["ball"] },
  motion: [
    { verb: "open", part: "turn", hinge: [24, 24], mode: "fold", axis: "x", fold: -1, hold: 60, material: "soft", sfx: "typing" },
    { verb: "open", part: "name", hinge: [18.5, 24], mode: "fold", axis: "x", fold: 0.1, hold: 120, delay: 420, sfx: "none" },
  ],
  pen: { 0: [98.6, 7.4] },
};
