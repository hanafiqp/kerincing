// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-off-simple",
  label: "Heart off simple",
  group: "Interface",
  story: "Heart beats, line strikes it out",
  color: "#FF4D7D",
  accent: "#FFC83D",
  body: "creature",
  size: 0.6,
  simple: "heart-off",
  line: `<g data-part="heart"><path class="s" d="M18.35 9.29 L19.75 9.82 L20.41 10.16 L21.26 10.68 L22.24 11.46 L24 13.2 L25.95 11.29 L26.74 10.68 L27.59 10.16 L28.48 9.72 L29.65 9.29 L30.62 9.06 L31.61 8.93 L32.86 8.9 L33.85 8.99 L34.83 9.18 L36.02 9.55 L36.93 9.96 L37.8 10.45 L38.81 11.18 L39.55 11.85 L40.22 12.59 L40.94 13.61 L41.53 14.7 L41.91 15.63 L42.24 16.83 L42.42 18.06 L42.45 19.31 L42.36 20.3 L42.17 21.28 L41.8 22.47 L41.39 23.38 L40.9 24.25 L40.33 25.07 L39.85 25.64 L37.36 28.07"/><path class="s" d="M27.92 37.21 L24 41 L8.5 26 L7.52 24.87 L6.72 23.61 L6.12 22.24 L5.78 21.04 L5.57 19.56 L5.56 18.31 L5.76 16.83 L6.18 15.39"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M24 41 8.5 26a10 10 0 0 1 14.1-14.2L24 13.2l1.4-1.4A10 10 0 0 1 39.5 26Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M24 41 8.5 26a10 10 0 0 1 14.1-14.2L24 13.2l1.4-1.4A10 10 0 0 1 39.5 26Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
