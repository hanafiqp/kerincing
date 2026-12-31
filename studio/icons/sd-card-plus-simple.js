// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sd-card-plus-simple",
  label: "Sd card plus simple",
  group: "Device actions",
  story: "Card clicks in, plus spins in",
  color: "#4F7BFF",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.15,
  simple: "sd-card-plus",
  line: `<g data-part="base"><path class="s n" d="M24.5 41 L12 41 L11.04 40.88 L10.14 40.54 L9.35 39.99 L8.71 39.27 L8.26 38.42 L8.12 37.96 L8 37 L8 9.5 L8.12 8.54 L8.46 7.64 L9.01 6.85 L9.73 6.21 L10.58 5.76 L11.52 5.53 L25 5.5 L34 14.5 L34 23.5 L32.43 24.58 L31.17 25.97 L30.71 26.8 L30.39 27.71 L30.17 28.63 L30.12 29.6 L29.72 30.13 L28.76 30.17 L27.84 30.38 L26.93 30.69 L26.1 31.14 L24.7 32.37 L23.66 33.92 L23.22 35.72 L23.24 37.57 L23.45 38.47 L23.81 39.33 L24.33 40.12 Z"/><path d="M24.75 41 L11.52 40.97 L10.58 40.74 L9.73 40.29 L9.01 39.65 L8.46 38.86 L8.12 37.96 L8 37 L8 9.5 L8.12 8.54 L8.46 7.64 L9.01 6.85 L9.73 6.21 L10.58 5.76 L11.52 5.53 L25 5.5 L34 14.5 L34 23.5 M16 13 L16 18.5 M23.5 13 L23.5 18.5"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z"/><path class="ko i" d="M16 13 V18.5"/><path class="ko i" d="M23.5 13 V18.5"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M16 13 V18.5" fill="none" stroke="#fff"/><path d="M23.5 13 V18.5" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
