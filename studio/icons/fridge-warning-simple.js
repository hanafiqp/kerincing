// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fridge-warning-simple",
  label: "Fridge warning simple",
  group: "Kitchen & dining actions",
  story: "Fridge hums, warning wobbles",
  color: "#3FC1E3",
  accent: "#FFC83D",
  body: "metal",
  size: 2.6,
  simple: "fridge-warning",
  line: `<g data-part="base"><path class="s n" d="M28.92 38.56 L12.59 38.53 L11.63 38.31 L10.74 37.89 L9.97 37.27 L9.35 36.5 L8.93 35.61 L8.71 34.65 L8.68 34.16 L8.68 8.64 L8.71 8.15 L8.93 7.19 L9.35 6.3 L9.97 5.53 L10.34 5.2 L11.17 4.68 L12.1 4.35 L12.59 4.27 L28.92 4.24 L29.9 4.35 L30.83 4.68 L31.66 5.2 L32.36 5.9 L32.65 6.3 L32.88 6.73 L33.21 7.66 L33.32 8.64 L33.32 22.38 L32.58 23.19 L31.86 23.84 L31.24 24.62 L30.75 25.5 L30.39 26.49 L30.19 27.55 L30.11 29.62 L30.17 32 L30.1 35.07 L30.2 35.93 L30.11 36.72 L30.2 37.11 L29.46 38 Z"/><path d="M28.92 38.56 L12.59 38.53 L11.63 38.31 L10.74 37.89 L9.97 37.27 L9.35 36.5 L9.12 36.07 L8.85 35.38 L8.71 34.65 L8.68 34.16 L8.68 8.64 L8.71 8.15 L8.85 7.42 L9.01 6.96 L9.35 6.3 L9.8 5.71 L10.34 5.2 L10.74 4.91 L11.4 4.57 L12.1 4.35 L12.59 4.27 L29.17 4.25 L29.9 4.35 L30.37 4.49 L31.26 4.91 L32.03 5.53 L32.65 6.3 L33.07 7.19 L33.29 8.15 L33.32 22.51"/><path d="M8.68 16.56 H33.32 M15.28 9.96 V10.84 M15.28 23.16 V28.44"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z"/><path class="ko i" d="M8.68 16.56 H33.32"/><path class="ko i" d="M15.28 9.96 V10.84"/><path class="ko i" d="M15.28 23.16 V28.44"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z" fill="#3FC1E3" stroke="#3FC1E3"/><path d="M8.68 16.56 H33.32" fill="none" stroke="#fff"/><path d="M15.28 9.96 V10.84" fill="none" stroke="#fff"/><path d="M15.28 23.16 V28.44" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ice", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
