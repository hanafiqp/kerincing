// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-minus-simple",
  label: "Heart minus simple",
  group: "Interface",
  story: "Heart beats, minus slides",
  color: "#FF4D7D",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.6,
  simple: "heart-minus",
  line: `<g data-part="heart"><path class="s n" d="M23.51 33.93 L21 36.36 L7.36 23.16 L6.4 22.03 L5.87 21.2 L5.44 20.31 L4.99 18.9 L4.77 17.44 L4.81 15.96 L5.09 14.5 L5.62 13.12 L6.36 11.84 L7.32 10.71 L8.05 10.04 L8.85 9.47 L9.72 8.99 L10.63 8.61 L11.57 8.33 L12.55 8.16 L13.53 8.1 L14.52 8.15 L15.97 8.44 L16.91 8.76 L17.8 9.19 L18.64 9.71 L19.41 10.32 L21 11.9 L22.97 10.01 L23.78 9.45 L24.64 8.97 L25.55 8.6 L26.5 8.33 L27.97 8.12 L28.96 8.13 L29.94 8.24 L30.9 8.46 L31.83 8.79 L32.72 9.22 L33.55 9.75 L34.32 10.37 L35.02 11.07 L35.63 11.84 L36.38 13.12 L36.75 14.03 L37.12 15.47 L37.23 16.45 L37.22 17.44 L37.01 18.9 L36.74 19.85 L36.13 21.2 L35.3 22.43 L34.64 23.16 L27.1 30.45 L25.29 31.68 L25.22 31.85 L24.58 32.41 L23.83 33.59 Z"/><path d="M23.69 33.75 L21 36.36 L7.36 23.16 L6.85 22.61 L6.39 22.02 L5.99 21.39 L5.63 20.74 L5.25 19.82 L5.03 19.1 L4.88 18.37 L4.79 17.63 L4.76 16.88 L4.79 16.13 L4.89 15.39 L5.05 14.66 L5.27 13.95 L5.55 13.25 L5.89 12.59 L6.43 11.75 L6.89 11.16 L7.4 10.62 L8.15 9.96 L8.97 9.39 L9.85 8.92 L10.78 8.56 L11.74 8.29 L12.72 8.14 L13.72 8.1 L14.47 8.15 L15.45 8.31 L16.41 8.58 L17.11 8.85 L17.99 9.3 L18.83 9.85 L19.41 10.32 L21 11.9 L22.78 10.17 L23.58 9.57 L24.44 9.07 L25.35 8.67 L26.3 8.37 L27.28 8.19 L28.53 8.11 L29.27 8.15 L30.26 8.3 L30.98 8.49 L31.92 8.83 L32.81 9.27 L33.44 9.67 L34.04 10.12 L34.77 10.8 L35.57 11.75 L36.22 12.81 L36.72 13.95 L37.06 15.15 L37.22 16.38 L37.21 17.63 L37.02 18.86 L36.66 20.05 L36.25 20.96 L35.88 21.61 L35.46 22.22 L34.98 22.8 L26.92 30.63"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
