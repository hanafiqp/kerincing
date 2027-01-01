// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mouse-bluetooth-simple",
  label: "Mouse bluetooth simple",
  group: "Device actions",
  story: "Mouse clicks, rune pulses",
  color: "#4ADBA6",
  accent: "#3F9BFF",
  body: "plastic",
  size: 0.5,
  simple: "mouse-bluetooth",
  line: `<g data-part="base"><path class="s n" d="M25.02 39.85 L23.18 40.55 L21.73 40.87 L20.74 40.98 L19.26 40.98 L18.27 40.87 L16.35 40.41 L14.54 39.62 L13.69 39.11 L12.5 38.22 L11.44 37.18 L10.81 36.42 L9.76 34.74 L9.35 33.84 L8.88 32.44 L8.54 30.49 L8.51 16.01 L8.67 14.56 L9 13.13 L9.52 11.76 L10.47 10.06 L11.7 8.54 L12.78 7.55 L13.97 6.71 L15.26 6.02 L16.63 5.5 L18.06 5.17 L19.51 5.01 L20.98 5.04 L22.42 5.26 L23.83 5.66 L25.18 6.23 L26.44 6.97 L27.6 7.87 L28.63 8.9 L29.53 10.06 L30.27 11.32 L31 13.13 L31.24 14.08 L31.46 15.52 L31.5 23.5 L30.57 25.27 L30.01 25.82 L29.28 26.06 L27.32 27.29 L26.3 28.45 L25.92 29.12 L25.38 30.57 L25.22 32.12 L25.27 32.89 L25.7 34.4 L26.43 35.76 L27 36.37 L26.71 36.95 L25.85 38.27 L25.58 38.99 Z"/><path d="M25.17 39.77 L24.02 40.27 L23.08 40.58 L22.11 40.81 L20.87 40.97 L19.88 41 L18.88 40.95 L17.89 40.81 L16.68 40.51 L15.51 40.09 L14.61 39.66 L13.75 39.16 L12.75 38.42 L11.82 37.59 L11.16 36.85 L10.55 36.06 L10.02 35.21 L9.36 33.87 L8.95 32.7 L8.67 31.48 L8.51 30 L8.51 16.01 L8.6 15.02 L8.77 14.04 L9.02 13.09 L9.26 12.39 L9.76 11.26 L10.25 10.4 L10.97 9.39 L11.78 8.46 L12.69 7.62 L13.69 6.89 L14.76 6.26 L15.89 5.76 L17.06 5.38 L18.27 5.13 L19.51 5.01 L20.74 5.02 L21.97 5.17 L23.18 5.45 L24.34 5.85 L25.24 6.26 L26.31 6.89 L27.11 7.47 L27.87 8.11 L28.72 9 L29.33 9.78 L30 10.82 L30.45 11.7 L30.83 12.62 L31.23 14.04 L31.4 15.02 L31.48 15.76 L31.5 23.5 M20 12.5 L20 18"/></g><g data-part="mark"><path class="liq" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z"/><path class="ko i" d="M20 12.5 V18"/></g><path class="gap i" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/><g data-part="mark"><path class="i" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z" fill="#4ADBA6" stroke="#4ADBA6"/><path d="M20 12.5 V18" fill="none" stroke="#fff"/></g><path d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "click", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 160, sfx: "connect", delay: 150}],
};
