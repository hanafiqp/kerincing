// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "speaker-minus-simple",
  label: "Speaker minus simple",
  group: "Sound actions",
  story: "Cone thumps, minus slides",
  color: "#F5B000",
  accent: "#5B7CFF",
  body: "wood",
  size: 0.9,
  simple: "speaker-minus",
  line: `<g data-part="base"><path class="s n" d="M22.96 38.56 L11.71 38.53 L11.22 38.45 L10.29 38.12 L9.46 37.6 L8.76 36.9 L8.24 36.07 L7.91 35.14 L7.8 34.16 L7.8 8.64 L7.91 7.66 L8.05 7.19 L8.24 6.73 L8.76 5.9 L9.46 5.2 L10.29 4.68 L10.75 4.49 L11.22 4.35 L12.2 4.24 L30.29 4.27 L31.25 4.49 L31.71 4.68 L32.54 5.2 L33.24 5.9 L33.76 6.73 L34.09 7.66 L34.2 8.64 L34.2 29.74 L33.92 30.1 L33.52 30.17 L32.57 30.11 L32.11 30.17 L31.52 30.11 L30.97 30.18 L28.76 30.17 L28.01 30.32 L27.26 30.53 L26.6 30.86 L25.29 31.68 L24.76 32.2 L23.62 34.11 L23.23 35.54 L23.26 37.76 Z"/><path class="s lt" d="M27.6 25.8 A6.6 6.6 0 0 1 21 32.4 A6.6 6.6 0 0 1 14.4 25.8 A6.6 6.6 0 0 1 21 19.2 A6.6 6.6 0 0 1 27.6 25.8 Z"/><path d="M23.35 38.56 L12.2 38.56 L11.46 38.5 L10.52 38.23 L9.86 37.89 L9.46 37.6 L8.76 36.9 L8.35 36.29 L8.13 35.84 L7.91 35.14 L7.8 34.16 L7.81 8.39 L7.97 7.42 L8.35 6.51 L8.76 5.9 L9.46 5.2 L10.07 4.79 L10.75 4.49 L11.22 4.35 L11.95 4.25 L29.8 4.24 L30.78 4.35 L31.48 4.57 L32.14 4.91 L32.91 5.53 L33.39 6.09 L33.87 6.96 L34.09 7.66 L34.19 8.39 L34.2 29.95"/><circle class="pt" cx="21" cy="12.16" r="2.8"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 4.24 H29.8 A4.4 4.4 0 0 1 34.2 8.64 V34.16 A4.4 4.4 0 0 1 29.8 38.56 H12.2 A4.4 4.4 0 0 1 7.8 34.16 V8.64 A4.4 4.4 0 0 1 12.2 4.24 Z"/><circle class="ko pt" cx="21" cy="12.16" r="2.8"/><path class="ko i" d="M27.6 25.8 A6.6 6.6 0 0 1 21 32.4 A6.6 6.6 0 0 1 14.4 25.8 A6.6 6.6 0 0 1 21 19.2 A6.6 6.6 0 0 1 27.6 25.8 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 4.24 H29.8 A4.4 4.4 0 0 1 34.2 8.64 V34.16 A4.4 4.4 0 0 1 29.8 38.56 H12.2 A4.4 4.4 0 0 1 7.8 34.16 V8.64 A4.4 4.4 0 0 1 12.2 4.24 Z" fill="#F5B000" stroke="#F5B000"/><circle cx="21" cy="12.16" r="2.8" fill="#fff"/><path d="M27.6 25.8 A6.6 6.6 0 0 1 21 32.4 A6.6 6.6 0 0 1 14.4 25.8 A6.6 6.6 0 0 1 21 19.2 A6.6 6.6 0 0 1 27.6 25.8 Z" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "boot", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
