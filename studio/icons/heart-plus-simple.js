// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-plus-simple",
  label: "Heart plus simple",
  group: "Interface",
  story: "Heart beats, plus spins in",
  color: "#FF4D7D",
  accent: "#5B7CFF",
  body: "creature",
  size: 0.6,
  simple: "heart-plus",
  line: `<g data-part="heart"><path class="s" d="M23.69 33.75 L21 36.36 L7.36 23.16 L6.85 22.61 L6.39 22.02 L5.99 21.39 L5.63 20.74 L5.25 19.82 L5.03 19.1 L4.88 18.37 L4.79 17.63 L4.76 16.88 L4.79 16.13 L4.89 15.39 L5.05 14.66 L5.27 13.95 L5.55 13.25 L5.89 12.59 L6.43 11.75 L6.89 11.16 L7.4 10.62 L8.15 9.96 L8.97 9.39 L9.85 8.92 L10.78 8.56 L11.74 8.29 L12.72 8.14 L13.72 8.1 L14.47 8.15 L15.45 8.31 L16.41 8.58 L17.11 8.85 L17.99 9.3 L18.83 9.85 L19.41 10.32 L21 11.9 L22.41 10.5 L23.37 9.71 L24 9.31 L24.66 8.96 L25.35 8.67 L26.06 8.44 L26.79 8.27 L27.53 8.16 L28.28 8.11 L29.27 8.15 L30.01 8.25 L30.74 8.42 L31.45 8.64 L32.14 8.93 L33.02 9.4 L34.04 10.12 L34.77 10.8 L35.57 11.75 L36.1 12.59 L36.54 13.49 L36.88 14.42 L37.15 15.64 L37.23 16.63 L37.19 17.88 L37.02 18.86 L36.75 19.82 L36.37 20.74 L35.88 21.61 L35.31 22.42 L34.46 23.33"/><path d="M30.51 27.15 L26.92 30.63"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
