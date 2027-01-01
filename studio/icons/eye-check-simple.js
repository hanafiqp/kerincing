// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "eye-check-simple",
  label: "Eye check simple",
  group: "Basic tools",
  story: "Eye blinks, check lands",
  color: "#0EA5E9",
  accent: "#2FC274",
  body: "creature",
  size: 0.5,
  simple: "eye-check",
  line: `<g data-part="eye"><path class="s n" d="M25.65 31.88 L22.92 32.32 L20.03 32.38 L17.24 32.06 L15.91 31.77 L14.61 31.37 L12.55 30.51 L11.36 29.87 L10.22 29.14 L8.06 27.39 L6.07 25.27 L4.54 23.22 L3.4 21.4 L4.84 19.15 L6.71 16.78 L8.76 14.79 L10.6 13.41 L12.15 12.49 L13.77 11.74 L15.47 11.15 L16.79 10.82 L18.62 10.53 L20.51 10.41 L22.44 10.45 L24.3 10.66 L25.65 10.92 L27.39 11.43 L29.05 12.09 L30.64 12.93 L31.78 13.66 L33.24 14.79 L34.62 16.08 L35.93 17.53 L37.46 19.58 L38.6 21.4 L37.16 23.65 L36.25 24.88 L34.96 26.38 L33.59 27.71 L32.15 28.87 L30.64 29.87 L29.45 30.51 L29.09 30.65 L28.55 30.68 L27.63 30.95 L25.8 31.78 Z"/><path class="s lt" d="M25.84 21.4 A4.84 4.84 0 0 1 21 26.24 A4.84 4.84 0 0 1 16.16 21.4 A4.84 4.84 0 0 1 21 16.56 A4.84 4.84 0 0 1 25.84 21.4 Z"/><path d="M25.65 31.88 L24.08 32.18 L22.44 32.35 L20.51 32.39 L18.85 32.29 L17.24 32.06 L15.69 31.71 L14.19 31.22 L12.75 30.61 L11.56 29.99 L10.22 29.14 L8.94 28.16 L7.72 27.06 L6.55 25.84 L5.44 24.48 L4.39 23 L3.4 21.4 L4.54 19.58 L5.75 17.92 L7.04 16.42 L8.41 15.09 L9.85 13.93 L11.36 12.93 L12.95 12.09 L14.4 11.5 L15.91 11.03 L17.24 10.74 L18.85 10.51 L20.27 10.41 L21.97 10.42 L23.62 10.56 L24.98 10.78 L26.53 11.15 L27.81 11.58 L29.25 12.19 L30.44 12.81 L31.78 13.66 L32.88 14.49 L34.11 15.57 L35.29 16.78 L36.25 17.92 L37.46 19.58 L38.6 21.4 L37.75 22.78 L36.71 24.28 L35.61 25.65 L34.45 26.89 L33.24 28.01 L31.97 29.01 L30.64 29.87 L29.45 30.51"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="eye"><path class="b" d="M3.4 21.4 c4.22 -7.3 10.12 -11 17.6 -11 S34.38 14.1 38.6 21.4 c-4.22 7.3 -10.12 11 -17.6 11 S7.62 28.7 3.4 21.4 Z"/><path class="ko i" d="M25.84 21.4 A4.84 4.84 0 0 1 21 26.24 A4.84 4.84 0 0 1 16.16 21.4 A4.84 4.84 0 0 1 21 16.56 A4.84 4.84 0 0 1 25.84 21.4 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="eye"><path d="M3.4 21.4 c4.22 -7.3 10.12 -11 17.6 -11 S34.38 14.1 38.6 21.4 c-4.22 7.3 -10.12 11 -17.6 11 S7.62 28.7 3.4 21.4 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M25.84 21.4 A4.84 4.84 0 0 1 21 26.24 A4.84 4.84 0 0 1 16.16 21.4 A4.84 4.84 0 0 1 21 16.56 A4.84 4.84 0 0 1 25.84 21.4 Z" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {eye: null, mark: null},
  motion: [{verb: "open", part: "eye", hinge: [21, 21.4], mode: "fold", fold: 0.2, hold: 30, material: "soft", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
