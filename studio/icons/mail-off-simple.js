// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-off-simple",
  label: "Mail off simple",
  group: "Mail",
  story: "Flap lifts, line strikes it out",
  color: "#4C8DFF",
  accent: "#FF5263",
  body: "paper",
  size: 0.6,
  simple: "mail-off",
  line: `<path class="s" d="M16.75 7.5 L36 7.52 L37.23 7.72 L38.41 8.13 L39.49 8.75 L40.45 9.55 L41.25 10.51 L41.87 11.59 L42.28 12.77 L42.48 14 L42.5 29.75 L42.43 30.5 L42.28 31.23 L42.06 31.95 L41.76 32.63"/><path class="s" d="M27.25 36.5 L11.5 36.5 L10.75 36.46 L9.53 36.22 L8.59 35.87 L7.51 35.25 L6.55 34.45 L5.75 33.49 L5.13 32.41 L4.78 31.47 L4.54 30.25 L4.5 29.5 L4.5 14.5 L4.54 13.75"/><g data-part="flap"><path d="M28.75 19.37 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
