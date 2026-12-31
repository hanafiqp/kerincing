// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mouse-check-simple",
  label: "Mouse check simple",
  group: "Device actions",
  story: "Mouse clicks, check lands",
  color: "#4ADBA6",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.5,
  simple: "mouse-check",
  line: `<g data-part="base"><path class="s n" d="M23.65 40.41 L21.73 40.87 L19.75 41 L17.79 40.79 L15.89 40.24 L14.11 39.38 L12.5 38.22 L11.12 36.81 L10 35.18 L9.35 33.84 L9.02 32.91 L8.77 31.96 L8.54 30.49 L8.5 16.5 L8.59 15.04 L9 13.13 L9.52 11.76 L10.47 10.06 L11.7 8.54 L12.78 7.55 L14.39 6.46 L16.17 5.66 L17.58 5.26 L19.02 5.04 L20.98 5.04 L22.9 5.37 L24.74 6.02 L26.03 6.71 L27.6 7.87 L28.95 9.28 L29.79 10.47 L30.48 11.76 L30.84 12.67 L31.24 14.08 L31.46 15.52 L31.46 30.49 L31.33 30.91 L30.64 30.73 L29.34 30.65 L28.67 30.69 L27.38 30.97 L26.26 31.53 L24.77 32.72 L23.74 34.28 L23.22 36.08 L23.11 37.33 L23.32 38.56 L23.75 39.74 Z"/><path d="M23.79 40.36 L22.84 40.64 L21.61 40.89 L20.62 40.98 L19.63 40.99 L18.39 40.89 L17.41 40.7 L16.21 40.36 L15.28 39.99 L14.18 39.42 L13.34 38.88 L12.56 38.26 L11.82 37.59 L11.16 36.85 L10.41 35.85 L9.9 35 L9.36 33.87 L9.02 32.94 L8.77 31.97 L8.6 30.99 L8.51 30 L8.52 15.76 L8.63 14.77 L8.77 14.04 L9.02 13.09 L9.26 12.39 L9.55 11.7 L10 10.82 L10.52 9.98 L10.97 9.39 L11.78 8.46 L12.69 7.62 L13.69 6.89 L14.76 6.26 L15.89 5.76 L17.06 5.38 L18.27 5.13 L19.51 5.01 L20.74 5.02 L21.97 5.17 L23.18 5.45 L24.34 5.85 L25.46 6.38 L26.31 6.89 L27.31 7.62 L28.22 8.46 L28.72 9 L29.33 9.78 L29.88 10.61 L30.35 11.48 L30.65 12.16 L30.98 13.09 L31.23 14.04 L31.37 14.77 L31.48 15.76 L31.5 16.5 L31.5 29.5 L31.43 30.74 M20 12.5 L20 18"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z"/><path class="ko i" d="M20 12.5 V18"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z" fill="#4ADBA6" stroke="#4ADBA6"/><path d="M20 12.5 V18" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
