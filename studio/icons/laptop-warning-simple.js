// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-warning-simple",
  label: "Laptop warning simple",
  group: "Screens",
  story: "Laptop hops, warning wobbles",
  color: "#5B6CFF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.2,
  simple: "laptop-warning",
  line: `<g data-part="base"><path class="s n" d="M29.64 27.56 L10.88 27.56 L9.97 27.44 L9.53 27.29 L9.12 27.09 L8.39 26.53 L7.83 25.8 L7.63 25.39 L7.39 24.5 L7.36 24.04 L7.39 10.82 L7.63 9.93 L7.83 9.52 L8.39 8.79 L9.12 8.23 L9.97 7.88 L10.42 7.79 L31.12 7.76 L32.03 7.88 L32.47 8.03 L32.88 8.23 L33.61 8.79 L34.17 9.52 L34.37 9.93 L34.61 10.82 L34.64 21.59 L34.41 22.2 L33.83 22.39 L32.5 23.22 L32.28 23.49 L31.8 23.86 L31.2 24.63 L30.46 26.11 L30.15 27.47 Z"/><path d="M30.12 27.56 L10.64 27.55 L9.93 27.43 L9.48 27.27 L9.05 27.05 L8.66 26.77 L8.15 26.26 L7.75 25.66 L7.49 24.99 L7.39 24.52 L7.36 24.04 L7.37 11.04 L7.43 10.56 L7.56 10.1 L7.75 9.66 L8.15 9.06 L8.66 8.55 L9.26 8.15 L9.93 7.89 L10.64 7.77 L31.12 7.76 L31.6 7.79 L32.07 7.89 L32.74 8.15 L33.15 8.4 L33.52 8.71 L34 9.25 L34.35 9.88 L34.51 10.33 L34.61 10.8 L34.64 11.28 L34.64 21.83"/><path d="M3.84 34.6 L29.95 34.6"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
