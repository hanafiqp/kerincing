// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shower-off-simple",
  label: "Shower off simple",
  group: "Room & key actions",
  story: "Water runs, line strikes it out",
  color: "#3C8CE7",
  accent: "#FF5263",
  body: "metal",
  size: 0.7,
  simple: "shower-off",
  line: `<g data-part="base"><path class="s" d="M23.62 14.29 L25.29 13.8 L27.01 13.54 L28 13.5 L28.99 13.54 L30.71 13.8 L32.38 14.29 L33.96 15.01 L35.43 15.95 L36.2 16.57 L36.93 17.25 L37.75 18.18 L38.34 18.98 L38.99 20.04 L39.52 21.16 L39.95 22.33 L40.25 23.53 L40.44 24.76 L40.5 26 L35.25 26"/><path d="M7.5 43 L7.5 16.75 M14.28 5.18 L15.01 5.06 L15.75 5 L19.5 5 L20.49 5.06 L21.46 5.23 L22.41 5.51 L23.31 5.9 L23.96 6.27 L24.96 6.99 L25.68 7.67 L26.46 8.62 L26.98 9.47 L27.4 10.36 L27.71 11.3 L27.94 12.51 L28 13.5 M16.75 26 L15.5 26 L15.56 24.76"/><path d="M19.5 34 L19.5 42 M28 37.25 L28 42"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.5 26 A12.5 12.5 0 0 1 40.5 26 Z"/><path class="i" d="M7.5 43 V13.5 A8.5 8.5 0 0 1 16 5 H19.5 A8.5 8.5 0 0 1 28 13.5"/><path class="i" d="M19.5 34 V42"/><path class="i" d="M28 34 V42"/><path class="i" d="M36.5 34 V42"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.5 26 A12.5 12.5 0 0 1 40.5 26 Z" fill="#3C8CE7" stroke="#3C8CE7"/><path d="M7.5 43 V13.5 A8.5 8.5 0 0 1 16 5 H19.5 A8.5 8.5 0 0 1 28 13.5" fill="none" stroke="#3C8CE7"/><path d="M19.5 34 V42" fill="none" stroke="#3C8CE7"/><path d="M28 34 V42" fill="none" stroke="#3C8CE7"/><path d="M36.5 34 V42" fill="none" stroke="#3C8CE7"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
