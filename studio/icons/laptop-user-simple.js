// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-user-simple",
  label: "Laptop user simple",
  group: "Screens",
  story: "Slides out and back",
  color: "#5B6CFF",
  accent: "#20C997",
  body: "metal",
  size: 1.2,
  simple: "laptop-user",
  line: `<g data-part="base"><path class="s n" d="M26.68 27.56 L10.42 27.53 L9.97 27.44 L9.12 27.09 L8.39 26.53 L8.09 26.18 L7.63 25.39 L7.39 24.5 L7.36 24.04 L7.39 10.82 L7.63 9.93 L7.83 9.52 L8.39 8.79 L9.12 8.23 L9.53 8.03 L10.42 7.79 L10.88 7.76 L31.12 7.76 L32.03 7.88 L32.88 8.23 L33.61 8.79 L33.91 9.14 L34.37 9.93 L34.61 10.82 L34.64 11.28 L34.64 21.59 L34.26 21.93 L33.44 22.09 L31.52 22.88 L30.85 23.38 L30.48 23.55 L29.86 24.11 L29.52 24.31 L28.22 25.86 L27.58 26.85 L27.32 27.12 L27.22 27.53 Z"/><path d="M26.87 27.56 L10.64 27.55 L9.93 27.43 L9.48 27.27 L8.85 26.92 L8.31 26.44 L8 26.07 L7.65 25.44 L7.49 24.99 L7.37 24.28 L7.36 11.28 L7.39 10.8 L7.49 10.33 L7.75 9.66 L8.15 9.06 L8.66 8.55 L9.26 8.15 L9.7 7.96 L10.4 7.79 L10.88 7.76 L31.12 7.76 L31.6 7.79 L32.07 7.89 L32.74 8.15 L33.15 8.4 L33.52 8.71 L34 9.25 L34.35 9.88 L34.51 10.33 L34.61 10.8 L34.64 11.28 L34.64 21.59"/><path d="M3.84 34.6 L26.22 34.6"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}],
};
