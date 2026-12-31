// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-off-simple",
  label: "Cloud off simple",
  group: "Cloud & servers",
  story: "Cloud drifts, line strikes it out",
  color: "#4DA6F2",
  accent: "#FF5263",
  body: "cloth",
  size: 1.6,
  simple: "cloud-off",
  line: `<g data-part="cloud"><path class="s" d="M19.99 10.9 L21.14 10.44 L22.59 10.05 L23.82 9.87 L25.06 9.81 L26.3 9.88 L27.53 10.08 L28.73 10.41 L29.89 10.86 L31 11.42 L32.04 12.1 L33.01 12.88 L33.89 13.76 L34.68 14.73 L35.36 15.77 L35.93 16.88 L36.3 17.8 L37.47 18.21 L38.58 18.76 L39.81 19.59 L40.74 20.41 L41.41 21.14 L41.86 21.73 L42.4 22.57 L42.74 23.23 L43.13 24.14 L43.36 24.84 L43.54 25.57 L43.7 26.54 L43.76 28.03 L43.71 28.77 L43.56 29.75 L43.32 30.71 L43.07 31.41 L42.67 32.32 L42.32 32.97"/><path class="s" d="M28.71 38 L14.5 38 L13.51 37.93 L12.05 37.63 L10.66 37.11 L9.99 36.77 L9.16 36.24 L8.01 35.29 L7.19 34.36 L6.62 33.55 L6.03 32.46 L5.59 31.3 L5.34 30.33 L5.18 29.1 L5.19 27.86 L5.3 26.88 L5.53 25.91 L5.94 24.74 L6.51 23.63 L7.21 22.61 L8.04 21.69 L8.79 21.04 L9.81 20.34 L10.69 19.87"/><g data-part="mark"><path class="liq" d="M7 7 L41 41"/></g></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M14.5 38 A9.5 9.5 0 0 1 13.3 19.1 A12 12 0 0 1 36.3 17.8 A10.3 10.3 0 0 1 33.7 38 Z"/><path class="gap i" d="M7 7 L41 41"/><g data-part="mark"><path class="i" d="M7 7 L41 41"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M14.5 38 A9.5 9.5 0 0 1 13.3 19.1 A12 12 0 0 1 36.3 17.8 A10.3 10.3 0 0 1 33.7 38 Z" fill="#4DA6F2" stroke="#4DA6F2"/><path d="M7 7 L41 41" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M7 7 L41 41" fill="none" stroke="#FF5263"/></g></g></g></svg>`,
  parts: {cloud: null, mark: "cloud"},
  motion: [{verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
