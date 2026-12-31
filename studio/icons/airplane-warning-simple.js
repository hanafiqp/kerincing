// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-warning-simple",
  label: "Airplane warning simple",
  group: "Flights & bags",
  story: "Plane banks, warning wobbles",
  color: "#5B8CFF",
  accent: "#FFC83D",
  body: "metal",
  size: 6,
  simple: "airplane-warning",
  line: `<g data-part="base"><path class="s n" d="M30.04 34.08 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 L27.21 9.41 L28.05 8.87 L29.34 8.37 L30.19 8.26 L30.99 8.34 L31.37 8.45 L32.07 8.84 L32.39 9.11 L32.88 9.77 L33.05 10.13 L33.22 10.9 L33.13 12.16 L32.63 13.45 L32.09 14.29 L31.4 15.09 L26.76 19.72 L30.17 33.03 L30.11 33.13 L30.19 33.38 L30.1 33.54 L30.16 33.64 L30.12 33.93 Z"/><path d="M30.02 34.1 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 L27.41 9.26 L28.26 8.76 L28.91 8.49 L29.34 8.37 L30.19 8.26 L30.99 8.34 L31.73 8.62 L32.24 8.97 L32.66 9.43 L32.97 9.94 L33.16 10.51 L33.24 11.31 L33.17 11.95 L32.93 12.81 L32.38 13.88 L31.76 14.7 L26.76 19.72 L30.05 32.55"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z" fill="#5B8CFF" stroke="#5B8CFF"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", part: "base", pivot: [20, 21], amp: 7, cycles: 1, tone: "none", sfx: "jet"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
