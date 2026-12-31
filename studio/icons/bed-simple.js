// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-simple",
  label: "Bed simple",
  group: "Housekeeping",
  story: "Blanket turns down, bed is ready",
  color: "#D6336C",
  simple: "bed",
  line: `<g data-part="flap"><path class="s" d="M21 33.5V23h15.5a6.5 6.5 0 0 1 6.5 6.5v4"/></g><path class="s" d="M16.4 24.5 A3.4 3.4 0 0 1 13 27.9 A3.4 3.4 0 0 1 9.6 24.5 A3.4 3.4 0 0 1 13 21.1 A3.4 3.4 0 0 1 16.4 24.5 Z"/><path d="M5 11v28 M5 33.5h38 M43 30v9"/>`,
  glyph: `<g data-part="flap"><path class="b" d="M21 33.5V23h15.5a6.5 6.5 0 0 1 6.5 6.5v4"/></g><path class="b" d="M16.4 24.5 A3.4 3.4 0 0 1 13 27.9 A3.4 3.4 0 0 1 9.6 24.5 A3.4 3.4 0 0 1 13 21.1 A3.4 3.4 0 0 1 16.4 24.5 Z"/><path class="i" d="M5 11v28"/><path class="i" d="M5 33.5h38"/><path class="i" d="M43 30 L43 39"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="flap"><path d="M21 33.5V23h15.5a6.5 6.5 0 0 1 6.5 6.5v4" fill="#D6336C" stroke="#D6336C"/></g><path d="M16.4 24.5 A3.4 3.4 0 0 1 13 27.9 A3.4 3.4 0 0 1 9.6 24.5 A3.4 3.4 0 0 1 13 21.1 A3.4 3.4 0 0 1 16.4 24.5 Z" fill="#D6336C" stroke="#D6336C"/><path d="M5 11v28" fill="none" stroke="#D6336C"/><path d="M5 33.5h38" fill="none" stroke="#D6336C"/><path d="M43 30 L43 39" fill="none" stroke="#D6336C"/></g></svg>`,
  parts: {flap: null},
  motion: [{verb: "open", part: "flap", hinge: [43, 33.5], mode: "fold", axis: "x", fold: 0.62, hold: 420, material: "soft"}],
};
