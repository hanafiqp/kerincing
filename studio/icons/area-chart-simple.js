// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "area-chart-simple",
  label: "Area chart simple",
  group: "Charts",
  story: "The hills sink, then rise again",
  color: "#1FAAF0",
  accent: "#FFC83D",
  body: "ui",
  size: 1.5,
  simple: "area-chart",
  line: `<g data-part="area"><path class="s" d="M14.5 34 V25 L23 15.5 L31 22 L41.5 10.5 V34 Z"/></g><path d="M6 6 V37 A5 5 0 0 0 11 42 H42.5"/>`,
  glyph: `<g data-part="area"><path class="b" d="M14.5 34 V25 L23 15.5 L31 22 L41.5 10.5 V34 Z"/></g><path class="i" d="M6 6 V37 A5 5 0 0 0 11 42 H42.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="area"><path d="M14.5 34 V25 L23 15.5 L31 22 L41.5 10.5 V34 Z" fill="#1FAAF0" stroke="#1FAAF0"/></g><path d="M6 6 V37 A5 5 0 0 0 11 42 H42.5" fill="none" stroke="#1FAAF0"/></g></svg>`,
  parts: {area: null},
  motion: [{verb: "open", part: "area", hinge: [24, 34], mode: "fold", fold: 0.5, hold: 160, sfx: "write", sfxAt: 300}],
};
