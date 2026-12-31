// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-arrow-up-simple",
  label: "Heart arrow up simple",
  group: "Goals & flags",
  story: "Heart beats, arrow darts",
  color: "#FF4D7D",
  accent: "#2FC274",
  body: "creature",
  size: 0.6,
  simple: "heart-arrow-up",
  line: `<g data-part="heart"><path class="s n" d="M24.59 32.89 L21 36.36 L7.36 23.16 L6.7 22.43 L5.87 21.2 L5.26 19.85 L4.89 18.42 L4.76 16.94 L4.88 15.47 L5.24 14.03 L5.62 13.12 L6.09 12.25 L6.98 11.07 L7.67 10.36 L8.44 9.75 L9.72 8.99 L10.63 8.61 L11.57 8.33 L12.55 8.16 L13.53 8.1 L14.52 8.15 L15.49 8.32 L16.44 8.59 L17.36 8.96 L18.22 9.44 L19.03 10 L21 11.9 L22.59 10.33 L23.36 9.72 L24.2 9.2 L25.09 8.77 L26.03 8.45 L26.99 8.23 L27.97 8.12 L28.96 8.13 L29.94 8.24 L30.9 8.46 L31.83 8.79 L32.72 9.22 L33.55 9.75 L34.32 10.37 L35.02 11.07 L35.63 11.84 L36.38 13.12 L36.75 14.03 L37.12 15.47 L37.24 16.94 L37.11 18.42 L36.74 19.85 L36.35 20.76 L35.6 22.03 L34.64 23.16 L34.11 23.67 L33.55 23.88 L33.03 24.22 L31.61 25.35 L29.32 27.77 L27.43 29.52 L27.11 29.94 L25.93 31.07 L24.98 32.43 Z"/><path d="M24.59 32.89 L21 36.36 L7.36 23.16 L6.54 22.22 L6.12 21.61 L5.74 20.96 L5.34 20.05 L5.1 19.34 L4.92 18.61 L4.81 17.87 L4.76 17.13 L4.77 16.38 L4.89 15.39 L5.05 14.66 L5.27 13.95 L5.55 13.25 L5.89 12.59 L6.43 11.75 L6.89 11.16 L7.4 10.62 L8.15 9.96 L8.97 9.39 L9.85 8.92 L10.78 8.56 L11.74 8.29 L12.72 8.14 L13.72 8.1 L14.47 8.15 L15.45 8.31 L16.41 8.58 L17.11 8.85 L17.99 9.3 L18.83 9.85 L19.41 10.32 L21 11.9 L22.41 10.5 L23.37 9.71 L24 9.31 L24.66 8.96 L25.35 8.67 L26.06 8.44 L26.79 8.27 L27.53 8.16 L28.28 8.11 L29.27 8.15 L30.01 8.25 L30.74 8.42 L31.45 8.64 L32.14 8.93 L33.02 9.4 L34.04 10.12 L34.77 10.8 L35.57 11.75 L36.1 12.59 L36.54 13.49 L36.88 14.42 L37.15 15.64 L37.23 16.63 L37.19 17.88 L37.02 18.86 L36.75 19.82 L36.37 20.74 L35.88 21.61 L35.31 22.42 L34.46 23.33"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
