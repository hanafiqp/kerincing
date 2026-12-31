// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-plus-simple",
  label: "Airplane plus simple",
  group: "Flights & bags",
  story: "Plane banks, plus spins in",
  color: "#5B8CFF",
  accent: "#FFC83D",
  body: "metal",
  size: 6,
  simple: "airplane-plus",
  line: `<g data-part="base"><path class="s n" d="M24.71 31.95 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 L27.21 9.41 L28.05 8.87 L29.34 8.37 L30.6 8.28 L31.37 8.45 L31.73 8.62 L32.39 9.11 L32.66 9.43 L33.05 10.13 L33.16 10.51 L33.24 11.31 L33.13 12.16 L32.63 13.45 L32.09 14.29 L31.4 15.09 L26.76 19.72 L29.37 29.89 L29.19 30.12 L28.34 30.21 L26.95 30.64 L25.92 31.27 L25.09 31.9 Z"/><path d="M24.71 31.95 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.6 9.91 L27.21 9.41 L28.05 8.87 L28.69 8.57 L29.34 8.37 L29.98 8.27 L30.39 8.26 L30.99 8.34 L31.37 8.45 L31.91 8.72 L32.24 8.97 L32.53 9.26 L32.88 9.77 L33.11 10.32 L33.22 10.9 L33.24 11.31 L33.17 11.95 L33.01 12.59 L32.74 13.24 L32.24 14.09 L31.59 14.9 L26.76 19.72 L29.37 29.89"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z" fill="#5B8CFF" stroke="#5B8CFF"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", part: "base", pivot: [20, 21], amp: 7, cycles: 1, tone: "none", sfx: "jet"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
