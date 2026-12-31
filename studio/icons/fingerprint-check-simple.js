// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fingerprint-check-simple",
  label: "Fingerprint check simple",
  group: "Device actions",
  story: "Finger presses, check lands",
  color: "#14B8A6",
  body: "creature",
  size: 0.3,
  simple: "fingerprint-check",
  line: `<g data-part="base"><path class="liq" d="M21 19.2 L20.96 22.01 L20.82 24.7 L20.58 27.27 L20.25 29.73 L19.8 32.07 L19.3 34.1 L18.63 36.26 L17.92 38.12 M12.64 35.48 L12.96 34.28 L13.26 32.86 L13.47 31.39 L13.62 29.87 L13.77 26.03 L13.78 18.95 L13.85 18.21 L14.05 17.23 L14.39 16.29 L14.73 15.63 L15.28 14.8 L15.76 14.23 L16.5 13.56 L17.32 12.99 L18.21 12.54 L18.91 12.29 L19.64 12.11 L20.38 12.01 L21.62 12.01 L22.85 12.22 L24.02 12.64 L25.1 13.26 L26.06 14.05 L26.87 15 L27.5 16.07 L27.79 16.76 L28.01 17.47 L28.18 18.45 L28.22 19.2 L28.18 22.79 L28.08 25.66 L27.89 28.4 L27.63 30.78 M6.48 29.32 L6.69 27.68 L6.82 25.85 L6.9 23.09 L6.93 18.7 L7.06 17.21 L7.35 15.74 L7.8 14.31 L8.39 12.93 L9.13 11.63 L9.7 10.8 L10.32 10.02 L11 9.29 L11.73 8.6 L13.11 7.54 L13.96 7.01 L14.84 6.54 L15.76 6.13 L16.7 5.79 L18.39 5.36 L19.38 5.21 L20.38 5.13 L22.12 5.16 L23.12 5.28 L24.1 5.47 L25.78 5.95 L26.7 6.33 L27.6 6.76 L29.09 7.68 L30.46 8.77 L31.17 9.47 L31.84 10.21 L32.45 11.01 L33 11.84 L33.82 13.38 L34.37 14.78 L34.76 16.22 L35 17.7 L35.08 18.95 L35.04 22.55 L34.89 25.77 L34.62 28.66 L34.2 31.52"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="base"><path class="i o" d="M21 19.2 C21 26.68 20.12 32.84 17.92 38.12"/><path class="i o" d="M12.64 35.48 C13.96 31.08 13.78 26.68 13.78 19.2 A7.22 7.22 0 0 1 28.22 19.2 C28.22 26.24 27.86 31.96 26.28 37.24"/><path class="i o" d="M6.48 29.32 C6.92 26.68 6.92 23.16 6.92 19.2 A14.08 14.08 0 0 1 35.08 19.2 C35.08 23.6 34.9 27.56 34.2 31.52"/></g><g data-part="mark"><path class="i o" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M21 19.2 C21 26.68 20.12 32.84 17.92 38.12" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M12.64 35.48 C13.96 31.08 13.78 26.68 13.78 19.2 A7.22 7.22 0 0 1 28.22 19.2 C28.22 26.24 27.86 31.96 26.28 37.24" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M6.48 29.32 C6.92 26.68 6.92 23.16 6.92 19.2 A14.08 14.08 0 0 1 35.08 19.2 C35.08 23.6 34.9 27.56 34.2 31.52" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "query", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
