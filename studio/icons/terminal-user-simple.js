// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-user-simple",
  label: "Terminal user simple",
  group: "Device states",
  story: "Gets pressed",
  color: "#12B886",
  accent: "#FFC83D",
  body: "ui",
  size: 0.9,
  simple: "terminal-user",
  line: `<g data-part="base"><path class="s n" d="M25.42 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.13 35.07 L4.51 34.3 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.87 10.35 L4.09 9.39 L4.51 8.5 L5.13 7.73 L5.9 7.11 L6.33 6.88 L7.26 6.55 L8.24 6.44 L33.76 6.44 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.72 8.93 L38.05 9.86 L38.13 10.35 L38.16 21.65 L35.2 21.71 L33.29 22.12 L31.5 22.89 L29.91 23.97 L28.57 25.32 L28 26.05 L26.73 28.44 L26.34 30.16 L26.12 31.81 L26.16 32.62 L26.54 34.91 L26.8 35.61 Z"/><path d="M25.83 36.36 L7.75 36.33 L7.02 36.19 L6.11 35.81 L5.31 35.24 L4.65 34.51 L4.28 33.87 L4.09 33.41 L3.95 32.94 L3.85 32.21 L3.84 10.84 L3.9 10.1 L4.09 9.39 L4.39 8.71 L4.8 8.1 L5.31 7.56 L6.11 6.99 L7.02 6.61 L7.99 6.45 L33.76 6.44 L34.74 6.55 L35.44 6.77 L36.1 7.11 L36.5 7.4 L37.2 8.1 L37.61 8.71 L37.83 9.16 L38.1 10.1 L38.16 10.84 L38.16 21.52"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path d="M22.76 27.56 L27 27.56"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#FFC83D"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}],
};
