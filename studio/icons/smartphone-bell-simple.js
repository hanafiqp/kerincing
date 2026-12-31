// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-bell-simple",
  label: "Smartphone bell simple",
  group: "Screens",
  story: "Phone buzzes, bell rings",
  color: "#0EA5E9",
  accent: "#FFC83D",
  body: "glass",
  size: 0.5,
  simple: "smartphone-bell",
  line: `<g data-part="base"><path class="s n" d="M21.96 38.56 L15.72 38.56 L14.75 38.47 L13.81 38.2 L12.94 37.77 L11.82 36.84 L10.99 35.63 L10.64 34.72 L10.44 33.28 L10.44 9.52 L10.64 8.08 L10.99 7.17 L11.51 6.34 L12.16 5.62 L12.94 5.03 L14.28 4.44 L15.23 4.26 L26.77 4.26 L28.19 4.6 L29.46 5.31 L30.49 6.34 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 22.39 L30.95 23.09 L30.22 23.41 L29.55 23.86 L27.73 25.4 L26.69 26.57 L25.88 27.89 L25.23 29.27 L24.62 31.41 L24.45 34.25 L24.23 34.9 L23.31 36.22 L22.9 36.94 L22.64 37.71 Z"/><path d="M22.11 38.56 L15.48 38.55 L14.75 38.47 L14.04 38.29 L13.59 38.11 L12.94 37.77 L12.35 37.34 L11.99 37.01 L11.51 36.46 L11.23 36.06 L10.89 35.41 L10.71 34.96 L10.49 34.01 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.64 8.08 L10.89 7.39 L11.23 6.74 L11.51 6.34 L11.99 5.79 L12.35 5.46 L12.94 5.03 L13.37 4.79 L14.04 4.51 L14.51 4.38 L15.23 4.26 L26.77 4.26 L27.49 4.38 L28.19 4.6 L28.85 4.91 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.36 8.08 L31.51 8.79 L31.56 9.52 L31.56 22.64"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="liq" d="M35 45.2 H38"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap b" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="gap i" d="M35 45.2 H38"/><g data-part="mark"><path class="i" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="i" d="M35 45.2 H38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 45.2 H38" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="none" stroke="#FFC83D"/><path d="M35 45.2 H38" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150}],
};
