// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "webcam-bolt-simple",
  label: "Webcam bolt simple",
  group: "Device states",
  story: "Camera looks up, bolt zaps",
  color: "#06B6D4",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.3,
  simple: "webcam-bolt",
  line: `<g data-part="base"><path class="s n" d="M25.48 34.42 L24 34.5 L23.01 34.47 L21.05 34.2 L19.14 33.66 L17.77 33.09 L16.89 32.64 L15.24 31.55 L14.47 30.93 L13.4 29.9 L12.15 28.36 L11.13 26.67 L10.7 25.78 L10.18 24.39 L9.71 22.46 L9.51 20.5 L9.58 18.52 L9.91 16.57 L10.51 14.68 L11.36 12.89 L11.88 12.05 L12.75 10.85 L13.75 9.75 L15.24 8.45 L16.47 7.61 L18.22 6.7 L19.61 6.18 L21.54 5.71 L23.5 5.51 L25.48 5.58 L26.95 5.8 L28.86 6.34 L30.67 7.13 L31.95 7.88 L33.15 8.75 L34.6 10.1 L35.55 11.24 L36.64 12.89 L37.49 14.68 L37.82 15.61 L38.2 17.05 L38.47 19.01 L38.5 20 L38.42 21.48 L37.48 21.83 L36.59 22 L35.74 22.42 L34.22 23.6 L29.81 28.9 L29.09 29.89 L26.73 32.75 L25.95 33.85 Z"/><path class="s lt" d="M29 20 A5 5 0 0 1 24 25 A5 5 0 0 1 19 20 A5 5 0 0 1 24 15 A5 5 0 0 1 29 20 Z"/><path d="M25.48 34.42 L24.25 34.5 L23.26 34.48 L22.27 34.4 L21.05 34.2 L19.85 33.89 L18.91 33.58 L17.77 33.09 L16.89 32.64 L16.05 32.12 L15.04 31.4 L14.29 30.76 L13.4 29.9 L12.6 28.96 L12.01 28.16 L11.36 27.11 L10.91 26.23 L10.42 25.09 L10.11 24.15 L9.86 23.19 L9.64 21.97 L9.52 20.74 L9.5 19.75 L9.58 18.52 L9.71 17.54 L9.97 16.33 L10.26 15.38 L10.6 14.45 L11.13 13.33 L11.61 12.47 L12.3 11.44 L13.07 10.47 L13.75 9.75 L14.47 9.07 L15.44 8.3 L16.47 7.61 L17.33 7.13 L18.45 6.6 L19.38 6.26 L20.33 5.97 L21.54 5.71 L22.52 5.58 L23.75 5.5 L24.74 5.52 L25.97 5.64 L26.95 5.8 L28.15 6.11 L29.09 6.42 L30.23 6.91 L31.32 7.48 L32.16 8.01 L32.96 8.6 L33.9 9.4 L34.6 10.1 L35.4 11.04 L36.12 12.05 L36.64 12.89 L37.09 13.77 L37.58 14.91 L37.89 15.85 L38.2 17.05 L38.4 18.27 L38.48 19.26 L38.5 20.25 L38.42 21.48"/><path d="M14 42.5 L28.25 42.5"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M38.5 20 A14.5 14.5 0 0 1 24 34.5 A14.5 14.5 0 0 1 9.5 20 A14.5 14.5 0 0 1 24 5.5 A14.5 14.5 0 0 1 38.5 20 Z"/><path class="i" d="M14 42.5 H34"/><path class="ko i" d="M29 20 A5 5 0 0 1 24 25 A5 5 0 0 1 19 20 A5 5 0 0 1 24 15 A5 5 0 0 1 29 20 Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M38.5 20 A14.5 14.5 0 0 1 24 34.5 A14.5 14.5 0 0 1 9.5 20 A14.5 14.5 0 0 1 24 5.5 A14.5 14.5 0 0 1 38.5 20 Z" fill="#06B6D4" stroke="#06B6D4"/><path d="M14 42.5 H34" fill="none" stroke="#06B6D4"/><path d="M29 20 A5 5 0 0 1 24 25 A5 5 0 0 1 19 20 A5 5 0 0 1 24 15 A5 5 0 0 1 29 20 Z" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rec", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
