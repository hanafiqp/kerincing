// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-heart-simple",
  label: "Bulb heart simple",
  group: "Device actions",
  story: "Bulb swings, heart beats",
  color: "#FFB81C",
  accent: "#FF5C93",
  body: "glass",
  size: 0.5,
  simple: "bulb-heart",
  line: `<g data-part="bulb"><path class="s n" d="M24.23 29.76 L15.28 29.76 L15.09 28.21 L14.58 26.86 L13.83 25.64 L11.48 22.69 L10.57 21.38 L9.82 19.9 L9.31 18.16 L9.12 16.12 L9.21 14.63 L9.38 13.65 L9.63 12.69 L10.15 11.29 L11.1 9.55 L11.69 8.74 L12.69 7.63 L13.82 6.66 L14.63 6.09 L15.5 5.59 L16.86 4.99 L18.77 4.45 L20.25 4.26 L21.25 4.24 L23.23 4.45 L25.14 4.99 L26.5 5.59 L27.37 6.09 L28.18 6.66 L29.31 7.63 L30.61 9.14 L31.41 10.4 L31.85 11.29 L32.51 13.17 L32.84 15.13 L32.87 16.66 L32.59 18.62 L32.01 20.29 L30.99 22.06 L28.39 25.34 L27.38 26.87 L26.07 28.13 L25.87 28.2 L24.75 29.65 Z"/><path d="M24.48 29.76 L15.28 29.76 L15.23 28.95 L15.04 28.01 L14.79 27.32 L14.39 26.51 L13.57 25.29 L11.29 22.44 L10.72 21.61 L10.3 20.9 L9.93 20.14 L9.61 19.32 L9.36 18.42 L9.23 17.7 L9.15 16.94 L9.12 15.87 L9.16 15.13 L9.29 14.14 L9.49 13.17 L9.7 12.45 L9.95 11.75 L10.36 10.84 L10.84 9.97 L11.24 9.34 L11.85 8.55 L12.51 7.81 L13.43 6.97 L14.43 6.22 L15.5 5.59 L16.63 5.07 L17.81 4.68 L19.02 4.41 L20.25 4.26 L21.5 4.25 L22.74 4.37 L23.95 4.61 L25.14 4.99 L26.5 5.59 L27.57 6.22 L28.57 6.97 L29.49 7.81 L30.31 8.74 L30.9 9.55 L31.53 10.62 L32.05 11.75 L32.44 12.93 L32.71 14.14 L32.86 15.37 L32.87 16.67 L32.77 17.7 L32.58 18.65 L32.32 19.53 L31.99 20.33 L31.5 21.26 L30.59 22.6 L28.32 25.44 L27.53 26.67 M17.48 37.68 L23.06 37.68"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z"/><path class="i" d="M17.48 37.68 H24.52"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M17.48 37.68 H24.52" fill="none" stroke="#FFB81C"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {bulb: null, mark: null},
  motion: [{verb: "ring", part: "bulb", pivot: [21, 39], amp: 8, cycles: 1, tone: "none", sfx: "clink"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
