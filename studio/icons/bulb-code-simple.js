// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-code-simple",
  label: "Bulb code simple",
  group: "Hardware",
  story: "Bulb swings, brackets type",
  color: "#FFB81C",
  accent: "#B98CFF",
  body: "glass",
  size: 0.5,
  simple: "bulb-code",
  line: `<g data-part="bulb"><path class="s n" d="M25.73 29.76 L15.28 29.76 L15.09 28.21 L14.58 26.86 L13.83 25.64 L11.48 22.69 L10.57 21.38 L9.82 19.9 L9.31 18.16 L9.17 17.19 L9.13 15.62 L9.21 14.63 L9.49 13.17 L9.78 12.21 L10.36 10.84 L10.84 9.97 L11.69 8.74 L12.34 7.99 L13.43 6.97 L14.63 6.09 L15.5 5.59 L16.86 4.99 L18.29 4.55 L19.26 4.37 L20.75 4.24 L22.74 4.37 L24.67 4.82 L26.5 5.59 L28.18 6.66 L29.66 7.99 L30.9 9.55 L31.85 11.29 L32.22 12.21 L32.62 13.65 L32.87 15.62 L32.83 17.19 L32.59 18.62 L32.18 19.9 L31.63 21.03 L30.99 22.06 L28.61 25.05 L27.78 26.24 L27.13 27.52 L26.75 29 L26.64 29.15 L26.52 29.14 L26.11 29.71 L25.96 29.76 Z"/><path d="M25.73 29.76 L15.28 29.76 L15.25 29.14 L15.13 28.38 L14.92 27.66 L14.64 26.99 L14.29 26.35 L13.79 25.59 L11.41 22.6 L10.4 21.08 L9.93 20.14 L9.54 19.1 L9.32 18.19 L9.17 17.2 L9.12 15.87 L9.21 14.63 L9.49 13.17 L9.87 11.98 L10.36 10.84 L11.1 9.55 L12.01 8.36 L12.87 7.46 L13.82 6.66 L14.85 5.96 L15.94 5.37 L17.33 4.82 L18.53 4.5 L19.76 4.31 L21 4.24 L22.49 4.33 L23.71 4.55 L24.91 4.9 L26.06 5.37 L27.15 5.96 L28.38 6.81 L29.31 7.63 L30.15 8.55 L30.9 9.55 L31.53 10.62 L31.95 11.52 L32.37 12.69 L32.67 13.89 L32.81 14.88 L32.88 16.12 L32.83 17.2 L32.64 18.42 L32.24 19.74 L31.6 21.08 L30.71 22.44 L28.54 25.15 L27.8 26.2 L27.44 26.83 L27.14 27.49 L26.92 28.19 L26.8 28.75 M17.48 37.68 L22.09 37.68"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z"/><path class="i" d="M17.48 37.68 H24.52"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M17.48 37.68 H24.52" fill="none" stroke="#FFB81C"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#B98CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#B98CFF"/></g></g></svg>`,
  parts: {bulb: null, mark: null},
  motion: [{verb: "ring", part: "bulb", pivot: [21, 39], amp: 8, cycles: 1, tone: "none", sfx: "clink"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
