// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "webcam-off-simple",
  label: "Webcam off simple",
  group: "Basic devices",
  story: "Lens looks round, line strikes it out",
  color: "#06B6D4",
  accent: "#FF5263",
  body: "plastic",
  size: 0.6,
  simple: "webcam-off",
  line: `<g data-part="base"><path class="s" d="M16.68 7.48 L17.77 6.91 L18.91 6.42 L19.85 6.11 L21.05 5.8 L22.27 5.6 L23.5 5.51 L24.74 5.52 L25.97 5.64 L27.19 5.86 L28.39 6.18 L29.55 6.6 L30.45 7.01 L31.53 7.61 L32.56 8.3 L33.53 9.07 L34.25 9.75 L35.09 10.66 L35.85 11.64 L36.52 12.68 L37.09 13.77 L37.58 14.91 L37.89 15.85 L38.2 17.05 L38.4 18.27 L38.49 19.5 L38.49 20.5 L38.4 21.73 L38.2 22.95 L37.89 24.15 L37.49 25.32 L37.09 26.23 L36.52 27.32"/><path d="M25.24 34.45 L23.75 34.5 L22.27 34.4 L20.81 34.14 L19.14 33.66 L17.77 33.09 L16.26 32.26 L14.85 31.25 L13.75 30.25 L12.6 28.96 L11.74 27.74 L11.01 26.45 L10.42 25.09 L9.91 23.43 L9.64 21.97 L9.51 20.5 L9.55 18.76"/><path d="M24.25 15.01 L25.21 15.15 L25.91 15.38 L26.78 15.84 L27.54 16.46 L28.16 17.22 L28.62 18.09 L28.85 18.79 L28.99 19.75"/><path d="M14 42.5 L33.25 42.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M38.5 20 A14.5 14.5 0 0 1 24 34.5 A14.5 14.5 0 0 1 9.5 20 A14.5 14.5 0 0 1 24 5.5 A14.5 14.5 0 0 1 38.5 20 Z"/><path class="i" d="M14 42.5 H34"/><path class="ko i" d="M29 20 A5 5 0 0 1 24 25 A5 5 0 0 1 19 20 A5 5 0 0 1 24 15 A5 5 0 0 1 29 20 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M38.5 20 A14.5 14.5 0 0 1 24 34.5 A14.5 14.5 0 0 1 9.5 20 A14.5 14.5 0 0 1 24 5.5 A14.5 14.5 0 0 1 38.5 20 Z" fill="#06B6D4" stroke="#06B6D4"/><path d="M14 42.5 H34" fill="none" stroke="#06B6D4"/><path d="M29 20 A5 5 0 0 1 24 25 A5 5 0 0 1 19 20 A5 5 0 0 1 24 15 A5 5 0 0 1 29 20 Z" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 6, cycles: 1, tone: "none", sfx: "shutter", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
