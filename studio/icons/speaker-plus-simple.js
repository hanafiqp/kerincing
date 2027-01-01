// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "speaker-plus-simple",
  label: "Speaker plus simple",
  group: "Device actions",
  story: "Cone thumps, plus spins in",
  color: "#F5B000",
  accent: "#5B7CFF",
  body: "wood",
  size: 0.9,
  simple: "speaker-plus",
  line: `<g data-part="base"><path class="s n" d="M22.96 38.56 L11.71 38.53 L11.22 38.45 L10.29 38.12 L9.46 37.6 L8.76 36.9 L8.24 36.07 L7.91 35.14 L7.8 34.16 L7.8 8.64 L7.91 7.66 L8.05 7.19 L8.24 6.73 L8.76 5.9 L9.46 5.2 L10.29 4.68 L10.75 4.49 L11.22 4.35 L12.2 4.24 L30.29 4.27 L31.25 4.49 L31.71 4.68 L32.54 5.2 L33.24 5.9 L33.76 6.73 L34.09 7.66 L34.2 8.64 L34.2 23.36 L33.49 23.96 L32.78 24.36 L32.14 24.89 L31.55 25.46 L31.07 26.14 L30.4 27.71 L30.02 30.11 L28.33 30.23 L26.75 30.78 L25.97 31.17 L25.29 31.68 L24.21 32.93 L23.47 34.41 L23.26 35.21 L23.2 36.86 L23.25 37.68 Z"/><path class="s lt" d="M27.6 25.8 A6.6 6.6 0 0 1 21 32.4 A6.6 6.6 0 0 1 14.4 25.8 A6.6 6.6 0 0 1 21 19.2 A6.6 6.6 0 0 1 27.6 25.8 Z"/><path d="M23.35 38.56 L12.2 38.56 L11.46 38.5 L10.52 38.23 L9.86 37.89 L9.46 37.6 L8.76 36.9 L8.24 36.07 L7.91 35.14 L7.8 34.16 L7.8 8.64 L7.86 7.9 L8.05 7.19 L8.35 6.51 L8.61 6.09 L9.27 5.36 L10.07 4.79 L10.98 4.41 L11.95 4.25 L30.05 4.25 L30.54 4.3 L31.25 4.49 L31.71 4.68 L32.35 5.05 L32.91 5.53 L33.53 6.3 L33.95 7.19 L34.17 8.15 L34.2 23.51"/><circle class="pt" cx="21" cy="12.16" r="2.8"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 4.24 H29.8 A4.4 4.4 0 0 1 34.2 8.64 V34.16 A4.4 4.4 0 0 1 29.8 38.56 H12.2 A4.4 4.4 0 0 1 7.8 34.16 V8.64 A4.4 4.4 0 0 1 12.2 4.24 Z"/><circle class="ko pt" cx="21" cy="12.16" r="2.8"/><path class="ko i" d="M27.6 25.8 A6.6 6.6 0 0 1 21 32.4 A6.6 6.6 0 0 1 14.4 25.8 A6.6 6.6 0 0 1 21 19.2 A6.6 6.6 0 0 1 27.6 25.8 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 4.24 H29.8 A4.4 4.4 0 0 1 34.2 8.64 V34.16 A4.4 4.4 0 0 1 29.8 38.56 H12.2 A4.4 4.4 0 0 1 7.8 34.16 V8.64 A4.4 4.4 0 0 1 12.2 4.24 Z" fill="#F5B000" stroke="#F5B000"/><circle cx="21" cy="12.16" r="2.8" fill="#fff"/><path d="M27.6 25.8 A6.6 6.6 0 0 1 21 32.4 A6.6 6.6 0 0 1 14.4 25.8 A6.6 6.6 0 0 1 21 19.2 A6.6 6.6 0 0 1 27.6 25.8 Z" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "boot", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
