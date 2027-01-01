// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-check-simple",
  label: "Clock check simple",
  group: "Basic places & time",
  story: "Hands jump, check lands",
  color: "#2FA8F0",
  accent: "#2FC274",
  body: "metal",
  size: 0.8,
  simple: "clock-check",
  line: `<path class="s n" d="M22.96 37.56 L21 37.68 L19.04 37.56 L17.1 37.21 L15.23 36.62 L13.43 35.82 L11.75 34.8 L10.2 33.59 L8.81 32.2 L7.6 30.65 L6.58 28.97 L5.78 27.17 L5.19 25.3 L4.84 23.36 L4.72 21.4 L4.84 19.44 L5.19 17.5 L5.96 15.17 L6.82 13.4 L8.18 11.36 L9.49 9.89 L10.96 8.58 L13 7.22 L14.77 6.36 L17.1 5.59 L19.53 5.19 L21.49 5.13 L23.45 5.31 L25.37 5.72 L27.68 6.55 L29.42 7.47 L31.42 8.89 L32.85 10.24 L34.4 12.15 L35.42 13.83 L36.39 16.09 L37.01 18.47 L37.27 20.91 L37.21 22.87 L36.81 25.3 L36.22 27.17 L35.18 29.4 L34.4 30.65 L33.51 31.82 L33.17 31.76 L31.99 31.13 L31.36 30.88 L29.52 30.61 L28.36 30.76 L27.19 31.08 L26.11 31.59 L25.62 31.93 L24.77 32.72 L24.08 33.66 L23.56 34.7 L23.39 35.25 L23.23 35.82 L23.1 36.97 Z"/><path d="M22.98 37.56 L21.74 37.66 L20.26 37.66 L18.77 37.53 L17.31 37.26 L16.11 36.93 L14.71 36.42 L13.59 35.89 L12.29 35.16 L11.07 34.3 L10.12 33.51 L9.06 32.46 L8.25 31.52 L7.52 30.52 L6.74 29.25 L6.08 27.92 L5.55 26.53 L5.2 25.33 L4.91 23.87 L4.75 22.39 L4.73 20.9 L4.84 19.42 L5.04 18.19 L5.4 16.75 L5.89 15.34 L6.39 14.21 L7.11 12.9 L7.95 11.67 L8.89 10.52 L9.94 9.46 L10.88 8.65 L11.88 7.92 L13.15 7.14 L14.48 6.48 L15.64 6.03 L17.07 5.6 L18.53 5.31 L19.76 5.17 L21.25 5.12 L22.73 5.21 L24.21 5.44 L25.65 5.8 L26.83 6.2 L28.19 6.79 L29.28 7.38 L30.53 8.2 L31.7 9.13 L32.77 10.15 L33.59 11.08 L34.48 12.28 L35.14 13.33 L35.71 14.43 L36.29 15.81 L36.67 16.99 L37.01 18.44 L37.21 19.91 L37.28 21.4 L37.21 22.89 L37.01 24.36 L36.74 25.57 L36.29 26.99 L35.71 28.37 L35.02 29.68 L34.34 30.73 L33.44 31.91"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
