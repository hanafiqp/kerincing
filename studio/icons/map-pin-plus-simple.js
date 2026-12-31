// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-pin-plus-simple",
  label: "Map pin plus simple",
  group: "Basic places & time",
  story: "Pin hops, plus spins in",
  color: "#F04A50",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.5,
  simple: "map-pin-plus",
  line: `<g data-part="base"><g data-part="pin"><path class="s" d="M23.05 37.24 L20 40.48 L15.15 35.28 L12.14 31.79 L10.9 30.22 L9.8 28.7 L8.83 27.19 L8.1 25.9 L7.56 24.79 L7.17 23.87 L6.85 22.96 L6.59 22.04 L6.4 21.11 L6.27 20.18 L6.21 19.24 L6.22 18.15 L6.3 17.21 L6.48 16.07 L6.69 15.19 L7.04 14.11 L7.37 13.28 L7.86 12.27 L8.31 11.51 L8.94 10.6 L9.78 9.57 L10.71 8.64 L11.74 7.8 L12.65 7.17 L13.81 6.52 L14.83 6.06 L16.11 5.61 L17.21 5.34 L18.59 5.13 L19.76 5.06 L20.95 5.09 L22.33 5.26 L23.45 5.49 L24.75 5.9 L25.79 6.32 L26.97 6.94 L27.91 7.54 L28.95 8.35 L29.92 9.25 L30.79 10.25 L31.57 11.32 L32.14 12.27 L32.72 13.48 L33.11 14.53 L33.47 15.85 L33.67 16.98 L33.78 18.15 L33.79 19.43 L33.69 20.55 L33.45 21.85 L33.15 22.96 L32.68 24.24"/><path class="s lt" d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z"/></g></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><g data-part="pin"><path class="b" d="M20 40.48 C11.72 31.74 6.2 25.76 6.2 18.86 C6.2 11.22 12.36 5.06 20 5.06 C27.64 5.06 33.8 11.22 33.8 18.86 C33.8 25.76 28.28 31.74 20 40.48 Z"/><path class="ko n" d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z"/></g></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><g data-part="pin"><path d="M20 40.48 C11.72 31.74 6.2 25.76 6.2 18.86 C6.2 11.22 12.36 5.06 20 5.06 C27.64 5.06 33.8 11.22 33.8 18.86 C33.8 25.76 28.28 31.74 20 40.48 Z" fill="#F04A50" stroke="#F04A50"/><path d="M24.6 18.9 A4.6 4.6 0 0 1 20 23.5 A4.6 4.6 0 0 1 15.4 18.9 A4.6 4.6 0 0 1 20 14.3 A4.6 4.6 0 0 1 24.6 18.9 Z" fill="#fff"/></g></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, pin: "base", mark: null},
  motion: [{verb: "slide", part: "pin", by: [0, -2], hold: 50, sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
