// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hanger-check-simple",
  label: "Hanger check simple",
  group: "Laundry & cleaning actions",
  story: "Hanger swings, check lands",
  color: "#12B886",
  accent: "#FFC83D",
  body: "wood",
  size: 0.3,
  simple: "hanger-check",
  line: `<g data-part="base"><path class="s n" d="M23.21 34.6 L6.48 34.6 L5.64 34.48 L4.95 34.16 L4.41 33.68 L4.04 33.07 L3.84 32.38 L3.82 31.65 L4 30.93 L4.39 30.26 L4.66 29.95 L21 18.76 L36.61 29.39 L36.23 30.26 L34.21 32.53 L32.88 31.59 L32.1 31.18 L30.5 30.73 L29.65 30.61 L28.84 30.64 L27.35 31.02 L26.6 31.31 L25.94 31.71 L24.77 32.71 L24.28 33.31 L23.9 33.97 Z"/><path d="M16.16 9.96 L16.22 9.22 L16.39 8.5 L16.78 7.59 L17.19 6.97 L17.7 6.42 L18.49 5.82 L19.15 5.49 L19.85 5.26 L20.83 5.12 L21.58 5.15 L22.31 5.3 L23 5.55 L23.65 5.91 L24.24 6.37 L24.91 7.1 L25.3 7.73 L25.5 8.18 L25.72 8.89 L25.84 9.88 L25.75 10.86 L25.47 11.81 L25.14 12.47 L24.7 13.08 L24.36 13.44 L23.79 13.91 L23.15 14.29 L22.46 14.57 L21.74 14.74 L21 14.8 L21 18.76 M23.36 34.6 L6.04 34.57 L5.27 34.35 L4.95 34.16 L4.53 33.81 L4.11 33.23 L3.97 32.9 L3.84 32.38 L3.82 31.65 L4 30.93 L4.39 30.26 L4.98 29.67 L21 18.76 L36.61 29.39"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z"/><path class="i" d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z" fill="#12B886" stroke="#12B886"/><path d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76" fill="none" stroke="#12B886"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
