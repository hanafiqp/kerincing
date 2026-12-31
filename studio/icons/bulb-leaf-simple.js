// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-leaf-simple",
  label: "Bulb leaf simple",
  group: "Hardware",
  story: "Bulb swings, leaf flutters",
  color: "#FFB81C",
  accent: "#2FC274",
  body: "glass",
  size: 0.5,
  simple: "bulb-leaf",
  line: `<g data-part="bulb"><path class="s n" d="M25.73 29.76 L15.28 29.76 L15.09 28.21 L14.58 26.86 L13.83 25.64 L11.48 22.69 L10.57 21.38 L9.82 19.9 L9.31 18.16 L9.17 17.19 L9.13 15.62 L9.21 14.63 L9.49 13.17 L9.78 12.21 L10.36 10.84 L10.84 9.97 L11.69 8.74 L12.34 7.99 L13.43 6.97 L14.63 6.09 L15.5 5.59 L16.86 4.99 L18.29 4.55 L19.26 4.37 L20.75 4.24 L22.74 4.37 L24.67 4.82 L26.5 5.59 L28.18 6.66 L29.66 7.99 L30.9 9.55 L31.85 11.29 L32.22 12.21 L32.62 13.65 L32.87 15.62 L32.83 17.19 L32.59 18.62 L32.18 19.9 L31.63 21.03 L30.99 22.06 L28.61 25.05 L27.78 26.24 L27.13 27.52 L26.76 28.85 L26.07 29.76 Z"/><path d="M25.97 29.76 L15.28 29.76 L15.23 28.95 L15.08 28.19 L14.86 27.49 L14.56 26.83 L14.2 26.2 L13.68 25.44 L11.53 22.76 L10.61 21.44 L10.2 20.72 L9.84 19.94 L9.54 19.1 L9.32 18.19 L9.15 16.94 L9.12 15.87 L9.21 14.63 L9.43 13.41 L9.7 12.45 L10.15 11.29 L10.71 10.18 L11.39 9.14 L12.34 7.99 L13.24 7.13 L14.22 6.36 L15.5 5.59 L16.63 5.07 L18.05 4.61 L19.26 4.37 L20.75 4.24 L21.99 4.28 L23.47 4.5 L24.91 4.9 L26.06 5.37 L27.15 5.96 L28.38 6.81 L29.49 7.81 L30.31 8.74 L31.03 9.75 L31.64 10.84 L32.13 11.98 L32.51 13.17 L32.75 14.38 L32.87 15.62 L32.85 16.94 L32.73 17.95 L32.58 18.65 L32.32 19.53 L31.99 20.33 L31.6 21.08 L30.59 22.6 L28.65 25 L27.9 26.04 L27.53 26.67 L27.21 27.32 L26.96 28.01 L26.83 28.56 M17.48 37.68 L23.31 37.68"/></g><g data-part="mark"><path class="s ac" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="liq" d="M28.4 45 L36.8 36.4"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z"/><path class="i" d="M17.48 37.68 H24.52"/></g><path class="gap b" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="gap i" d="M28.4 45 L36.8 36.4"/><g data-part="mark"><path class="i" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="i" d="M28.4 45 L36.8 36.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M17.48 37.68 H24.52" fill="none" stroke="#FFB81C"/></g><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="none" stroke="#2FC274"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {bulb: null, mark: null},
  motion: [{verb: "ring", part: "bulb", pivot: [21, 39], amp: 8, cycles: 1, tone: "none", sfx: "clink"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150}],
};
