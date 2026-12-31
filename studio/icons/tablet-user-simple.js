// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-user-simple",
  label: "Tablet user simple",
  group: "Screens",
  story: "Swings",
  color: "#14B8A6",
  accent: "#FFC83D",
  body: "glass",
  size: 0.8,
  simple: "tablet-user",
  line: `<g data-part="base"><path class="s n" d="M23.7 38.56 L9.95 38.53 L9.46 38.45 L8.53 38.12 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.29 7.19 L6.71 6.3 L7.33 5.53 L8.1 4.91 L8.99 4.49 L9.46 4.35 L10.44 4.24 L31.56 4.24 L32.54 4.35 L33.01 4.49 L33.9 4.91 L34.3 5.2 L35 5.9 L35.52 6.73 L35.85 7.66 L35.96 8.64 L35.96 21.4 L33.09 22.27 L32.19 22.64 L30.49 23.55 L29.08 24.84 L27.89 26.27 L27.4 27.04 L26.68 28.68 L26.15 31.21 L26.2 32.86 L26.39 34.39 L26.62 35.12 L26.5 35.81 L24.92 37.45 Z"/><path d="M24.11 38.56 L9.95 38.53 L9.46 38.45 L8.76 38.23 L7.89 37.75 L7.16 37.09 L6.59 36.29 L6.29 35.61 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.1 7.9 L6.29 7.19 L6.59 6.51 L6.85 6.09 L7.51 5.36 L8.31 4.79 L9.22 4.41 L10.19 4.25 L31.56 4.24 L32.54 4.35 L33.01 4.49 L33.69 4.79 L34.49 5.36 L35.15 6.09 L35.41 6.51 L35.71 7.19 L35.93 8.15 L35.96 21.52"/><path d="M18.36 31.52 H23.64"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#FFC83D"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}],
};
