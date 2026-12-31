// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-open-simple",
  label: "Mail open simple",
  group: "Mail",
  story: "Folds and springs back, then gets pressed",
  color: "#4C8DFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.7,
  simple: "mail-open",
  line: `<g data-part="pocket"><path class="s" d="M5.5 20 V37 A5 5 0 0 0 10.5 42 H37.5 A5 5 0 0 0 42.5 37 V20 L26.6 30.6 A4.7 4.7 0 0 1 21.4 30.6 Z"/></g><g data-part="hood"><path d="M5.5 20 L21.2 7.6 A4.5 4.5 0 0 1 26.8 7.6 L42.5 20"/></g>`,
  glyph: `<g data-part="pocket"><path class="b" d="M5.5 20 V37 A5 5 0 0 0 10.5 42 H37.5 A5 5 0 0 0 42.5 37 V20 L26.6 30.6 A4.7 4.7 0 0 1 21.4 30.6 Z"/></g><g data-part="hood"><path class="i" d="M5.5 20 L21.2 7.6 A4.5 4.5 0 0 1 26.8 7.6 L42.5 20"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pocket"><path d="M5.5 20 V37 A5 5 0 0 0 10.5 42 H37.5 A5 5 0 0 0 42.5 37 V20 L26.6 30.6 A4.7 4.7 0 0 1 21.4 30.6 Z" fill="#4C8DFF" stroke="#4C8DFF"/></g><g data-part="hood"><path d="M5.5 20 L21.2 7.6 A4.5 4.5 0 0 1 26.8 7.6 L42.5 20" fill="none" stroke="#4C8DFF"/></g></g></svg>`,
  parts: {pocket: null, hood: null},
  motion: [{verb: "open", part: "hood", hinge: [24, 20], mode: "fold", fold: 0.7, hold: 200, material: "paper"}, {verb: "press", part: "pocket", depth: 1.2, delay: 520, sfx: "none"}],
};
