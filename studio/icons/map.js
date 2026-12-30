const C = { base: "#F6A24A", shade: "#D98226", light: "#FFF1DC", pin: "#E8435A", pinShade: "#B8283E" };
// Tri-fold map: the middle panel is in shadow. Outer corners rounded.
const P1 = "M4 12.2 A2 2 0 0 1 5.5 10.3 L17 7 V38 L6.5 41 A2 2 0 0 1 4 39 Z";
const P2 = "M17 7 L31 10 V41 L17 38 Z";
const P3 = "M31 10 L42.5 7.1 A1.2 1.2 0 0 1 44 8.3 V36.5 A2 2 0 0 1 42.5 38.4 L31 41 Z";
const PIN = "M11 13 A5 5 0 0 1 16 18 C16 21.5 11 26 11 26 C11 26 6 21.5 6 18 A5 5 0 0 1 11 13 Z";
export default {
  name: "map", label: "Map", group: "Travel", story: "Panel folds over, opens, pin drops in", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${P1}" fill="${C.base}"/>
  <path d="${P2}" fill="${C.shade}"/>
  <path class="dt" d="M11 30 C16 34 20 24 25 27 C29 29.5 30 33 34 30" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 2.2"/>
  <g data-part="flap">
    <path d="${P3}" fill="${C.base}"/>
    <path class="dt" d="M34 30 C37 28 38 22 41 20" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 2.2"/></g>
  <g data-part="pin">
    <path class="sh" d="${PIN}" fill="${C.pinShade}" transform="translate(0 1.2)"/>
    <path d="${PIN}" fill="${C.pin}"/>
    <circle cx="11" cy="18" r="1.8" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${P1}"/>
  <path class="gap" d="${P2}"/><path class="t2" d="${P2}"/>
  ${[[13, 31], [17.5, 30.5], [22, 27], [27, 27.5], [31.5, 31.5]].map(([x, y]) => `<circle class="ko dt" cx="${x}" cy="${y}" r=".9"/>`).join("")}
  <g data-part="flap"><path class="gap" d="${P3}"/><path d="${P3}"/>
    ${[[35.5, 29.5], [38.5, 25], [41, 20.5]].map(([x, y]) => `<circle class="ko dt" cx="${x}" cy="${y}" r=".9"/>`).join("")}</g>
  <g data-part="pin"><path class="gap" d="${PIN}"/><path d="${PIN}"/><circle class="ko" cx="11" cy="18" r="1.8"/></g>`,
  line: `
  <path class="s lt" d="${P1}"/>
  <path class="s" d="${P2}"/>
  <path class="dt" d="M17 31 C20 26 24 25.5 28 29"/>
  <g data-part="flap"><path class="s lt" d="${P3}"/></g>
  <g data-part="pin"><path class="s" d="${PIN}"/><circle class="dot" cx="11" cy="18" r="1"/></g>`,
  parts: { flap: null, pin: null },
  motion: [
    { verb: "open", part: "flap", hinge: [31, 24], mode: "fold", axis: "x", fold: -0.55, hold: 220, material: "paper" },
    { verb: "slide", part: "pin", by: [0, -6], hold: 120, material: "switch", delay: 750 },
  ],
  pen: { 0: [3.2, 6.3], 3: [15.8, 6.4] },
};
