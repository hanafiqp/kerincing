// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tooth-off-simple",
  label: "Tooth off simple",
  group: "Care actions",
  story: "Tooth shines, line strikes it out",
  color: "#22C7C7",
  accent: "#FF5263",
  body: "ceramic",
  size: 0.1,
  simple: "tooth-off",
  line: `<g data-part="base"><path class="s" d="M8.03 17.1 L8.11 18.13 L8.28 19.33 L8.52 20.43 L8.87 21.67 L9.6 23.56 L11.62 27.94 L12.08 29.14 L12.5 30.44 L13 32.63 L13.58 36.51 L14.1 38.67 L14.42 39.6 L14.78 40.42 L15.19 41.11 L15.64 41.67 L16.15 42.1 L16.57 42.32 L17.02 42.45 L17.64 42.49 L18.04 42.42 L18.5 42.19 L18.8 41.92 L19.15 41.47 L19.59 40.58 L19.98 39.32 L20.88 34.89 L21.24 33.48 L21.7 32.25 L22.22 31.41"/><path class="s" d="M36.63 27.37 L38.4 23.56 L39.13 21.67 L39.43 20.65 L39.68 19.56 L39.86 18.38 L39.96 17.37 L40 16 L39.96 14.93 L39.85 13.94 L39.61 12.81 L39.28 11.79 L38.85 10.88 L38.33 10.08 L37.74 9.39 L37.21 8.91 L36.5 8.4 L35.73 7.98 L34.92 7.66 L34.06 7.44 L33.18 7.3 L32.27 7.25 L31.34 7.28 L30.41 7.4 L29.47 7.59 L28.54 7.86 L27.45 8.28 L26.4 8.8 L25.55 9.3 L24.75 9.87 L24 10.5 L23.25 9.87 L22.45 9.3 L21.6 8.8 L20.55 8.28 L19.46 7.86 L18.53 7.59 L17.41 7.37 L16.47 7.27"/><path d="M27.46 36.61 L27.88 38.73 L28.29 40.25 L28.77 41.33 L29.01 41.71 L29.29 42.02 L29.61 42.26 L29.96 42.42 L30.36 42.49 L30.83 42.48 L31.29 42.37 L31.71 42.18 L32.11 41.9 L32.48 41.54"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M24 10.5 C18.5 5.5 8 5.5 8 16 C8 24 12.3 26 13.2 34 C13.8 39 15 42.5 17.5 42.5 C21.5 42.5 19.5 30.5 24 30.5 C28.5 30.5 26.5 42.5 30.5 42.5 C33 42.5 34.2 39 34.8 34 C35.7 26 40 24 40 16 C40 5.5 29.5 5.5 24 10.5 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M24 10.5 C18.5 5.5 8 5.5 8 16 C8 24 12.3 26 13.2 34 C13.8 39 15 42.5 17.5 42.5 C21.5 42.5 19.5 30.5 24 30.5 C28.5 30.5 26.5 42.5 30.5 42.5 C33 42.5 34.2 39 34.8 34 C35.7 26 40 24 40 16 C40 5.5 29.5 5.5 24 10.5 Z" fill="#22C7C7" stroke="#22C7C7"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
