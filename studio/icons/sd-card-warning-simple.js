// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sd-card-warning-simple",
  label: "SD card warning simple",
  group: "Device actions",
  story: "Card clicks in, warning wobbles",
  color: "#4F7BFF",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.15,
  simple: "sd-card-warning",
  line: `<g data-part="base"><path class="s n" d="M27.5 41 L11.52 40.97 L10.58 40.74 L9.73 40.29 L9.01 39.65 L8.46 38.86 L8.12 37.96 L8 37 L8 9.5 L8.12 8.54 L8.26 8.08 L8.71 7.23 L9.35 6.51 L10.14 5.96 L10.58 5.76 L11.52 5.53 L25 5.5 L34 14.5 L34 22 L33.07 22.86 L32.17 23.53 L31.42 24.44 L30.78 25.38 L30.35 26.51 L30.16 27.81 L30.13 29.08 L30.17 32.67 L30.11 34.45 L30.19 35.98 L30.1 36.9 L30.01 37.37 L29.14 38.5 L28.3 39.96 Z"/><path d="M27.75 41 L11.52 40.97 L10.58 40.74 L9.93 40.42 L9.17 39.83 L8.58 39.07 L8.18 38.19 L8.07 37.72 L8 37 L8 9.5 L8.07 8.78 L8.18 8.31 L8.35 7.86 L8.71 7.23 L9.35 6.51 L9.93 6.08 L10.36 5.85 L11.28 5.57 L12 5.5 L25 5.5 L34 14.5 L34 22.25 M16 13 L16 18.5 M23.5 13 L23.5 18.5"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z"/><path class="ko i" d="M16 13 V18.5"/><path class="ko i" d="M23.5 13 V18.5"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M16 13 V18.5" fill="none" stroke="#fff"/><path d="M23.5 13 V18.5" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
