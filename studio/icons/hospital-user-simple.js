// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hospital-user-simple",
  label: "Hospital user simple",
  group: "Building actions",
  story: "Gets pressed",
  color: "#26C6A6",
  accent: "#FFC83D",
  body: "stone",
  size: 7,
  simple: "hospital-user",
  line: `<g data-part="base"><path class="s n" d="M24.71 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.39 7.32 L7.65 6.94 L8.3 6.29 L9.09 5.83 L9.98 5.59 L10.44 5.56 L31.56 5.56 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.61 7.32 L34.96 8.17 L35.08 9.08 L35.08 21.43 L34.23 21.94 L33.35 22.11 L32.52 22.43 L30.93 23.23 L29.54 24.3 L28.94 24.93 L28.39 25.59 L27.45 26.99 L27.06 27.71 L26.31 30 L26.12 31.54 L26.15 33.02 L26.62 35.1 L26.6 35.73 L25.92 36.4 Z"/><path d="M6.92 37.24 L6.93 8.84 L7.05 8.13 L7.21 7.68 L7.43 7.25 L7.71 6.86 L8.04 6.51 L8.41 6.2 L8.82 5.95 L9.49 5.69 L9.96 5.59 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.51 5.69 L32.96 5.85 L33.39 6.07 L33.96 6.51 L34.44 7.05 L34.79 7.68 L34.95 8.13 L35.05 8.6 L35.08 9.08 L35.08 21.54 M3.4 37.24 L24.87 37.24 M17.48 37.24 L17.48 30.2 L24.52 30.2 L24.52 37.24"/><path d="M21 12.16 V23.6 M15.28 17.88 H26.72"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><path class="ko i" d="M21 12.16 V23.6"/><path class="ko i" d="M15.28 17.88 H26.72"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#26C6A6" stroke="#26C6A6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#26C6A6"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><path d="M21 12.16 V23.6" fill="none" stroke="#fff"/><path d="M15.28 17.88 H26.72" fill="none" stroke="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#FFC83D"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "swoosh", part: "base"}],
};
