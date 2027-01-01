// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hotel-building-warning-simple",
  label: "Hotel building warning simple",
  group: "Stays",
  story: "Lift dings, warning wobbles",
  color: "#8B5CF6",
  accent: "#FFC83D",
  body: "stone",
  size: 7,
  simple: "hotel-building-warning",
  line: `<g data-part="base"><path class="s n" d="M29.65 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.39 7.32 L7.65 6.94 L8.3 6.29 L9.09 5.83 L9.98 5.59 L10.44 5.56 L31.56 5.56 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.35 6.94 L34.81 7.73 L34.96 8.17 L35.08 9.08 L35.08 21.92 L34.2 22.23 L33.38 22.69 L32.6 23.19 L31.91 23.83 L30.79 25.37 L30.44 26.35 L30.19 27.32 L30.15 28.44 L30.17 36.08 L30.1 36.84 Z"/><path d="M6.92 37.24 L6.93 8.84 L7.05 8.13 L7.21 7.68 L7.43 7.25 L7.71 6.86 L8.04 6.51 L8.41 6.2 L8.82 5.95 L9.49 5.69 L9.96 5.59 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.51 5.69 L32.96 5.85 L33.39 6.07 L33.96 6.51 L34.44 7.05 L34.79 7.68 L34.95 8.13 L35.05 8.6 L35.08 9.08 L35.08 21.79 M3.4 37.24 L29.86 37.24"/><path d="M16.6 12.6 V23.16 M25.4 12.6 V23.16 M16.6 17.88 H25.4"/><path d="M17.48 37.24 V30.2 H24.52 V37.24"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M16.6 12.6 V23.16"/><path class="ko i" d="M25.4 12.6 V23.16"/><path class="ko i" d="M16.6 17.88 H25.4"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#8B5CF6"/><path d="M16.6 12.6 V23.16" fill="none" stroke="#fff"/><path d="M25.4 12.6 V23.16" fill="none" stroke="#fff"/><path d="M16.6 17.88 H25.4" fill="none" stroke="#fff"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
