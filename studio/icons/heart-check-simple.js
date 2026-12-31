// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-check-simple",
  label: "Heart check simple",
  group: "Interface",
  story: "Heart beats, check lands",
  color: "#FF4D7D",
  accent: "#2FC274",
  body: "creature",
  size: 0.6,
  simple: "heart-check",
  line: `<g data-part="heart"><path class="s" d="M24.59 32.89 L21 36.36 L7.36 23.16 L6.54 22.22 L6.12 21.61 L5.74 20.96 L5.34 20.05 L5.1 19.34 L4.92 18.61 L4.81 17.87 L4.76 17.13 L4.77 16.38 L4.89 15.39 L5.05 14.66 L5.27 13.95 L5.55 13.25 L5.89 12.59 L6.43 11.75 L6.89 11.16 L7.4 10.62 L8.15 9.96 L8.97 9.39 L9.85 8.92 L10.78 8.56 L11.74 8.29 L12.72 8.14 L13.72 8.1 L14.47 8.15 L15.45 8.31 L16.41 8.58 L17.11 8.85 L17.99 9.3 L18.83 9.85 L19.41 10.32 L21 11.9 L22.78 10.17 L23.58 9.57 L24.44 9.07 L25.35 8.67 L26.3 8.37 L27.28 8.19 L28.53 8.11 L29.27 8.15 L30.26 8.3 L31.22 8.56 L32.14 8.93 L33.02 9.4 L33.84 9.97 L34.41 10.45 L35.1 11.17 L35.85 12.16 L36.44 13.26 L36.88 14.42 L37.15 15.64 L37.24 16.88 L37.16 18.12 L36.9 19.34 L36.47 20.51 L36.14 21.18 L35.75 21.82 L35.31 22.42 L34.81 22.98 L25.67 31.84"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
