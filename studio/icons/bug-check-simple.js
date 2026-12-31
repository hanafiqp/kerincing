// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bug-check-simple",
  label: "Bug check simple",
  group: "Build & deploy",
  story: "Bug shivers, a check lands on it",
  color: "#34C26B",
  accent: "#3B82F6",
  body: "creature",
  size: 0.5,
  simple: "bug-check",
  line: `<g data-part="beetle"><path class="s n" d="M22.96 37.27 L21.49 37.49 L20.01 37.44 L18.56 37.14 L17.19 36.6 L15.92 35.82 L14.82 34.83 L13.9 33.67 L13.2 32.37 L12.73 30.96 L12.51 29.49 L12.5 19 L12.56 18.01 L12.86 16.56 L13.2 15.63 L13.64 14.75 L14.18 13.92 L15.17 12.82 L16.33 11.9 L17.19 11.4 L18.09 11.01 L19.04 10.73 L20.51 10.51 L21.49 10.51 L22.48 10.63 L23.44 10.86 L24.37 11.2 L25.67 11.9 L26.46 12.49 L27.51 13.54 L28.1 14.33 L28.8 15.63 L29.27 17.04 L29.49 18.51 L29.5 29 L29.37 30.48 L29.1 30.63 L27.83 30.82 L27.06 31.1 L25.95 31.68 L25.3 32.18 L24.45 33.07 L23.7 34.49 L23.25 35.65 L23.2 36.86 Z"/><path d="M23.1 37.24 L22.12 37.43 L21.37 37.49 L20.63 37.49 L19.88 37.43 L19.14 37.29 L18.42 37.1 L17.72 36.84 L17.04 36.52 L16.4 36.14 L15.78 35.71 L15.21 35.23 L14.69 34.69 L14.21 34.12 L13.66 33.29 L13.31 32.62 L13.02 31.93 L12.68 30.73 L12.56 30 L12.5 29.25 L12.5 19 L12.53 18.25 L12.63 17.51 L12.8 16.78 L13.21 15.6 L13.54 14.93 L13.92 14.29 L14.69 13.31 L15.21 12.77 L15.98 12.14 L16.82 11.6 L17.49 11.26 L18.42 10.9 L19.14 10.71 L20.13 10.54 L21.12 10.5 L22.12 10.57 L22.86 10.71 L23.82 10.98 L24.74 11.37 L25.39 11.72 L26.22 12.29 L26.79 12.77 L27.48 13.49 L28.21 14.5 L28.79 15.6 L29.2 16.78 L29.44 18 L29.5 19 L29.5 29 L29.47 29.75 L29.37 30.49"/><g data-part="legs"><path d="M12.5 24 H4.5 M29.5 24 H37.5 M14 14.5 L7 8.5 M28 14.5 L35 8.5 M14 33.5 L7 39.5"/></g></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="beetle"><path class="b" d="M12.5 19 A8.5 8.5 0 0 1 29.5 19 V29 A8.5 8.5 0 0 1 12.5 29 Z"/><g data-part="legs"><path class="i" d="M12.5 24 H4.5"/><path class="i" d="M29.5 24 H37.5"/><path class="i" d="M14 14.5 L7 8.5"/><path class="i" d="M28 14.5 L35 8.5"/><path class="i" d="M14 33.5 L7 39.5"/></g></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="beetle"><path d="M12.5 19 A8.5 8.5 0 0 1 29.5 19 V29 A8.5 8.5 0 0 1 12.5 29 Z" fill="#34C26B" stroke="#34C26B"/><g data-part="legs"><path d="M12.5 24 H4.5" fill="none" stroke="#34C26B"/><path d="M29.5 24 H37.5" fill="none" stroke="#34C26B"/><path d="M14 14.5 L7 8.5" fill="none" stroke="#34C26B"/><path d="M28 14.5 L35 8.5" fill="none" stroke="#34C26B"/><path d="M14 33.5 L7 39.5" fill="none" stroke="#34C26B"/></g></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#3B82F6"/></g></g></svg>`,
  parts: {beetle: null, legs: "beetle", mark: null},
  motion: [{verb: "ring", part: "beetle", pivot: [24, 28], amp: 7, cycles: 1, tone: "tick"}, {verb: "pop", part: "mark", scale: 1.35, tone: "none", sfx: "success", delay: 360}],
};
