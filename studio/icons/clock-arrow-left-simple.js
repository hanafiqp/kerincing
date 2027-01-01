// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-arrow-left-simple",
  label: "Clock arrow left simple",
  group: "Clocks & alarms",
  story: "Hands jump, arrow darts",
  color: "#2FA8F0",
  accent: "#9B6BFF",
  body: "metal",
  size: 0.8,
  simple: "clock-arrow-left",
  line: `<path class="s n" d="M22.96 37.56 L21 37.68 L19.04 37.56 L17.1 37.21 L15.23 36.62 L13.43 35.82 L11.75 34.8 L10.2 33.59 L8.81 32.2 L7.6 30.65 L6.58 28.97 L5.78 27.17 L5.19 25.3 L4.91 23.85 L4.73 21.89 L4.79 19.93 L5.08 17.98 L5.61 16.09 L6.58 13.83 L7.6 12.15 L9.15 10.24 L10.58 8.89 L12.58 7.47 L14.77 6.36 L16.63 5.72 L18.55 5.31 L21 5.12 L23.45 5.31 L25.37 5.72 L27.68 6.55 L29.42 7.47 L31.42 8.89 L32.85 10.24 L34.11 11.75 L35.18 13.4 L36.04 15.17 L36.54 16.56 L37.01 18.47 L37.25 20.42 L37.25 22.38 L37.09 23.85 L36.26 24.21 L34.59 24.19 L33.77 24.36 L32.25 25.05 L30.95 26.11 L27.59 29.39 L24.62 32.41 L24.08 33.16 L23.35 34.83 L23.17 35.72 L23.15 36.63 Z"/><path d="M22.98 37.56 L21.74 37.66 L20.26 37.66 L19.02 37.56 L17.79 37.36 L16.59 37.07 L15.41 36.69 L14.26 36.22 L13.15 35.66 L11.88 34.88 L10.88 34.15 L9.94 33.34 L9.06 32.46 L8.25 31.52 L7.52 30.52 L6.86 29.47 L6.29 28.37 L5.71 26.99 L5.33 25.81 L5.04 24.61 L4.84 23.38 L4.74 22.14 L4.73 20.9 L4.81 19.67 L4.99 18.44 L5.26 17.23 L5.63 16.04 L6.08 14.88 L6.74 13.55 L7.38 12.48 L8.1 11.47 L8.89 10.52 L9.75 9.63 L10.68 8.81 L11.67 8.06 L12.72 7.38 L13.81 6.79 L14.94 6.29 L16.11 5.87 L17.31 5.54 L18.77 5.27 L20.01 5.15 L21.25 5.12 L22.49 5.19 L23.72 5.35 L25.17 5.66 L26.36 6.03 L27.52 6.48 L28.63 7.02 L29.92 7.78 L30.93 8.5 L31.88 9.29 L32.77 10.15 L33.59 11.08 L34.34 12.07 L35.02 13.12 L35.61 14.21 L36.11 15.34 L36.53 16.51 L36.86 17.71 L37.09 18.93 L37.25 20.41 L37.28 21.65 L37.21 22.89 L37.05 24.12"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="liq" d="M44 36.5 H29.5 M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap i" d="M44 36.5 H29.5"/><path class="gap i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M44 36.5 H29.5"/><path class="i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M44 36.5 H29.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M44 36.5 H29.5" fill="none" stroke="#9B6BFF"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4}, {part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150}],
};
