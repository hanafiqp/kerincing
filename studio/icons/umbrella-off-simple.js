// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "umbrella-off-simple",
  label: "Umbrella off simple",
  group: "Basic tools",
  story: "Umbrella sways, line strikes it out",
  color: "#F0508A",
  accent: "#FFC83D",
  body: "cloth",
  size: 1.2,
  simple: "umbrella-off",
  line: `<g data-part="base"><path class="s" d="M16.84 7.65 L18.36 7.2 L19.72 6.9 L21.11 6.68 L22.54 6.54 L24 6.5 L25.46 6.54 L26.89 6.68 L28.51 6.94 L29.86 7.26 L31.16 7.65 L32.41 8.13 L33.81 8.78 L34.96 9.42 L36.22 10.26 L37.4 11.2 L38.34 12.07 L39.62 13.5 L40.62 14.89 L41.49 16.38 L42.21 17.98 L42.78 19.67 L43.19 21.44 L43.43 23.31 L43.5 25 L43.14 24.53 L42.73 24.09 L42.27 23.71 L41.57 23.26 L41.01 22.97 L40.21 22.65 L39.57 22.47 L38.7 22.28 L37.8 22.18 L36.89 22.15 L35.3 22.28 L34.43 22.47 L33.79 22.65 L32.99 22.97 L32.43 23.26"/><path d="M13.36 22.41 L12.02 22.2 L10.66 22.16 L9.3 22.28 L8.21 22.52 L6.99 22.97 L6.07 23.47 L5.57 23.83 L5.13 24.23 L4.5 25 L4.54 23.78 L4.64 22.6 L4.81 21.44 L5.05 20.32 L5.35 19.23 L5.71 18.18 L6.13 17.17 L6.72 16"/><path d="M24 33.25 L24 38.5 L23.89 39.48 L23.57 40.42 L23.05 41.26 L22.36 41.97 L21.75 42.4 L21.08 42.71 L20.6 42.86 L19.62 43 L19.13 42.98 L18.4 42.86 L17.69 42.62 L17.25 42.4 L16.64 41.97 L16.27 41.64 L15.95 41.26 L15.54 40.64 L15.33 40.19 L15.11 39.48 L15 38.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.5 25 C4.5 14 13 6.5 24 6.5 C35 6.5 43.5 14 43.5 25 C41 21.2 33 21.2 30.5 25 C28 21.2 20 21.2 17.5 25 C15 21.2 7 21.2 4.5 25 Z"/><path class="i" d="M24 22.5 V38.5 A4.5 4.5 0 0 1 15 38.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.5 25 C4.5 14 13 6.5 24 6.5 C35 6.5 43.5 14 43.5 25 C41 21.2 33 21.2 30.5 25 C28 21.2 20 21.2 17.5 25 C15 21.2 7 21.2 4.5 25 Z" fill="#F0508A" stroke="#F0508A"/><path d="M24 22.5 V38.5 A4.5 4.5 0 0 1 15 38.5" fill="none" stroke="#F0508A"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 44], amp: 6, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
