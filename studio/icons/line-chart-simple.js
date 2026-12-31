// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "line-chart-simple",
  label: "Line chart simple",
  group: "Charts",
  story: "Folds and springs back",
  color: "#8B6CFF",
  body: "ui",
  size: 0.9,
  simple: "line-chart",
  line: `<path class="liq" d="M6 6 V37 A5 5 0 0 0 11 42 H42.5"/><g data-part="line"><path class="liq" d="M14.5 30 L22 21 L29 26.5 L41 12"/></g>`,
  glyph: `<path class="i o" d="M6 6 V37 A5 5 0 0 0 11 42 H42.5"/><g data-part="line"><path class="i o" d="M14.5 30 L22 21 L29 26.5 L41 12"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6 V37 A5 5 0 0 0 11 42 H42.5" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><g data-part="line"><path d="M14.5 30 L22 21 L29 26.5 L41 12" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {line: null},
  motion: [{verb: "open", part: "line", hinge: [24, 32], mode: "fold", fold: 0.45, hold: 160, sfx: "write", sfxAt: 300}],
};
