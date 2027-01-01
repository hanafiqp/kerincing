// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-plus-simple",
  label: "Laptop plus simple",
  group: "Device actions",
  story: "Laptop hops, plus spins in",
  color: "#5B6CFF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.2,
  simple: "laptop-plus",
  line: `<g data-part="base"><path class="s n" d="M30.13 27.56 L10.88 27.56 L9.97 27.44 L9.53 27.29 L9.12 27.09 L8.39 26.53 L7.83 25.8 L7.63 25.39 L7.39 24.5 L7.36 11.28 L7.48 10.37 L7.83 9.52 L8.39 8.79 L8.74 8.49 L9.53 8.03 L10.42 7.79 L10.88 7.76 L31.12 7.76 L32.03 7.88 L32.47 8.03 L32.88 8.23 L33.61 8.79 L34.17 9.52 L34.37 9.93 L34.61 10.82 L34.64 23.06 L34.44 23.46 L33.49 23.85 L32.65 24.5 L32.42 24.58 L31.85 25.11 L31.71 25.39 L31.05 26.14 L30.52 27.38 Z"/><path d="M30.37 27.56 L10.64 27.55 L9.93 27.43 L9.48 27.27 L9.05 27.05 L8.66 26.77 L8.15 26.26 L7.75 25.66 L7.49 24.99 L7.39 24.52 L7.36 24.04 L7.37 11.04 L7.49 10.33 L7.75 9.66 L8.15 9.06 L8.48 8.71 L9.05 8.27 L9.7 7.96 L10.4 7.79 L10.88 7.76 L31.12 7.76 L31.6 7.79 L32.07 7.89 L32.74 8.15 L33.15 8.4 L33.52 8.71 L34 9.25 L34.35 9.88 L34.51 10.33 L34.61 10.8 L34.64 11.28 L34.64 23.3"/><path d="M3.84 34.6 L23.24 34.6"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
