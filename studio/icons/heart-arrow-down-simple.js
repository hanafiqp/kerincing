// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-arrow-down-simple",
  label: "Heart arrow down simple",
  group: "Goals & flags",
  story: "Heart beats, arrow darts",
  color: "#FF4D7D",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.6,
  simple: "heart-arrow-down",
  line: `<g data-part="heart"><path class="s n" d="M29.97 27.68 L21 36.36 L7.36 23.16 L6.7 22.43 L5.87 21.2 L5.26 19.85 L4.99 18.9 L4.77 17.44 L4.81 15.96 L4.97 14.98 L5.42 13.57 L6.09 12.25 L6.66 11.44 L7.32 10.71 L8.05 10.04 L8.85 9.47 L9.72 8.99 L10.63 8.61 L11.57 8.33 L13.04 8.12 L14.52 8.15 L15.49 8.32 L16.44 8.59 L17.36 8.96 L18.22 9.44 L19.03 10 L21 11.9 L22.59 10.33 L23.78 9.45 L25.09 8.77 L26.5 8.33 L27.48 8.16 L28.46 8.11 L29.94 8.24 L31.37 8.61 L32.28 9 L33.14 9.48 L34.32 10.37 L35.34 11.45 L35.9 12.26 L36.58 13.57 L37.02 14.98 L37.19 15.96 L37.24 16.94 L37.11 18.42 L36.89 19.38 L36.56 20.31 L36.13 21.2 L35.3 22.43 L34.73 22.87 L34.14 23.06 L33.33 23.54 L33.04 23.61 L31.64 24.84 L30.78 26.16 L30.44 27.07 Z"/><path d="M30.15 27.5 L21 36.36 L7.36 23.16 L6.54 22.22 L6.12 21.61 L5.74 20.96 L5.25 19.82 L5.03 19.1 L4.88 18.37 L4.79 17.63 L4.76 16.88 L4.79 16.13 L4.89 15.39 L5.19 14.18 L5.45 13.48 L5.77 12.81 L6.43 11.75 L6.89 11.16 L7.4 10.62 L8.15 9.96 L8.97 9.39 L9.85 8.92 L10.78 8.56 L11.74 8.29 L12.72 8.14 L13.72 8.1 L14.47 8.15 L15.45 8.31 L16.41 8.58 L17.11 8.85 L17.99 9.3 L18.83 9.85 L19.41 10.32 L21 11.9 L22.41 10.5 L23.37 9.71 L24 9.31 L24.66 8.96 L25.35 8.67 L26.06 8.44 L26.79 8.27 L27.53 8.16 L28.28 8.11 L29.02 8.13 L29.77 8.21 L30.5 8.36 L31.22 8.56 L31.92 8.83 L32.81 9.27 L33.64 9.82 L34.41 10.45 L35.26 11.36 L35.85 12.16 L36.34 13.03 L36.72 13.95 L37.01 14.91 L37.18 15.89 L37.24 16.88 L37.19 17.88 L36.96 19.1 L36.66 20.05 L36.25 20.96 L35.75 21.82 L35.15 22.61"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF8F4A"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
