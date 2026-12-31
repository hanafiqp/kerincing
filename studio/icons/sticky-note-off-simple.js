// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-off-simple",
  label: "Sticky note off simple",
  group: "Basic documents",
  story: "Note peels up, line strikes it out",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-off",
  line: `<g data-part="note"><path class="s" d="M15.25 6 L36.75 6.01 L37.71 6.15 L38.64 6.48 L39.28 6.84 L40.04 7.46 L40.66 8.22 L41.12 9.09 L41.4 10.02 L41.49 10.75 L41.5 28.5 L39.57 30.43"/><path class="s" d="M30.45 39.55 L28 42 L11.25 41.99 L10.52 41.9 L9.59 41.62 L8.72 41.16 L7.96 40.54 L7.34 39.78 L6.98 39.14 L6.65 38.21 L6.51 37.25 L6.5 15.75"/><path d="M28 42 L28 37.25 M37.75 28.5 L41.5 28.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M28 42 H11.5 A5 5 0 0 1 6.5 37 V11 A5 5 0 0 1 11.5 6 H36.5 A5 5 0 0 1 41.5 11 V28.5 Z"/><path class="ko i" d="M28 42 V33.5 A5 5 0 0 1 33 28.5 H41.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M28 42 H11.5 A5 5 0 0 1 6.5 37 V11 A5 5 0 0 1 11.5 6 H36.5 A5 5 0 0 1 41.5 11 V28.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M28 42 V33.5 A5 5 0 0 1 33 28.5 H41.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [24, 6], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
