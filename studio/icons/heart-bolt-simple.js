// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-bolt-simple",
  label: "Heart bolt simple",
  group: "Goals & flags",
  story: "Heart beats, bolt zaps",
  color: "#FF4D7D",
  accent: "#FFC83D",
  body: "creature",
  size: 0.6,
  simple: "heart-bolt",
  line: `<g data-part="heart"><path class="s" d="M33.92 23.85 L21 36.36 L7.36 23.16 L6.54 22.22 L6.12 21.61 L5.74 20.96 L5.25 19.82 L5.03 19.1 L4.88 18.37 L4.79 17.63 L4.76 16.88 L4.79 16.13 L4.89 15.39 L5.19 14.18 L5.45 13.48 L5.77 12.81 L6.43 11.75 L6.89 11.16 L7.4 10.62 L8.15 9.96 L8.97 9.39 L9.85 8.92 L10.78 8.56 L11.74 8.29 L12.72 8.14 L13.72 8.1 L14.47 8.15 L15.45 8.31 L16.41 8.58 L17.11 8.85 L17.99 9.3 L18.83 9.85 L19.41 10.32 L21 11.9 L22.41 10.5 L23.37 9.71 L24 9.31 L24.66 8.96 L25.35 8.67 L26.06 8.44 L26.79 8.27 L27.53 8.16 L28.28 8.11 L29.27 8.15 L30.01 8.25 L30.74 8.42 L31.45 8.64 L32.14 8.93 L33.02 9.4 L33.84 9.97 L34.59 10.62 L35.26 11.36 L35.85 12.16 L36.34 13.03 L36.8 14.19 L37.06 15.15 L37.2 16.13 L37.23 17.38 L37.12 18.37 L36.9 19.34 L36.57 20.28 L36.14 21.18 L35.61 22.02 L34.81 22.98"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
