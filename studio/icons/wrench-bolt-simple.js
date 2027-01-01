// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wrench-bolt-simple",
  label: "Wrench bolt simple",
  group: "Tool actions",
  story: "Wrench turns, bolt zaps",
  color: "#3D8BFF",
  accent: "#FFC83D",
  body: "metal",
  size: 0.6,
  simple: "wrench-bolt",
  line: `<g data-part="base"><path class="s" d="M30.13 6.66 L23.85 12.94 L29.46 18.55 L35.74 12.27 C37.21 15.95 36.41 20.17 33.67 23.04 C30.94 25.91 26.76 26.93 23.02 25.62 L12.34 36.28 C10.62 38 7.84 38 6.12 36.28 C4.4 34.56 4.4 31.78 6.12 30.06 L16.76 19.42 C15.47 15.64 16.49 11.46 19.36 8.73 C22.23 5.99 26.45 5.19 30.13 6.68 Z"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M30.13 6.66 L23.85 12.94 L29.46 18.55 L35.74 12.27 C37.21 15.95 36.41 20.17 33.67 23.04 C30.94 25.91 26.76 26.93 23.02 25.62 L12.34 36.28 C10.62 38 7.84 38 6.12 36.28 C4.4 34.56 4.4 31.78 6.12 30.06 L16.76 19.42 C15.47 15.64 16.49 11.46 19.36 8.73 C22.23 5.99 26.45 5.19 30.13 6.68 Z"/></g><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M30.13 6.66 L23.85 12.94 L29.46 18.55 L35.74 12.27 C37.21 15.95 36.41 20.17 33.67 23.04 C30.94 25.91 26.76 26.93 23.02 25.62 L12.34 36.28 C10.62 38 7.84 38 6.12 36.28 C4.4 34.56 4.4 31.78 6.12 30.06 L16.76 19.42 C15.47 15.64 16.49 11.46 19.36 8.73 C22.23 5.99 26.45 5.19 30.13 6.68 Z" fill="#3D8BFF" stroke="#3D8BFF"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
