// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-front-heart-simple",
  label: "Shop front heart simple",
  group: "Stays",
  story: "Awning flaps, heart beats",
  color: "#FF6B8A",
  accent: "#FFC83D",
  body: "stone",
  size: 4,
  simple: "shop-front-heart",
  line: `<g data-part="base"><path class="s" d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z"/><path class="s n" d="M34.2 24.85 L34.2 21.4 L7.8 21.4 L7.83 34.18 L8.07 35.07 L8.53 35.86 L8.83 36.21 L9.56 36.77 L10.41 37.12 L10.86 37.21 L22.74 37.24 L23.15 36.52 L23.03 35.77 L23.05 35.01 L23.37 32.75 L23.89 31.31 L24.57 29.91 L25.48 28.66 L27.16 27.06 L29.11 25.85 L29.81 25.55 L32.01 25 L33.48 24.88 Z"/><path d="M7.8 21.4 L7.81 33.96 L7.93 34.67 L8.09 35.12 L8.44 35.75 L8.75 36.12 L9.1 36.45 L9.7 36.85 L10.37 37.11 L11.08 37.23 L22.99 37.24 M34.2 24.85 L34.2 21.4 M16.6 37.24 L16.6 28.44 L25.4 28.44 L25.4 28.68"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z"/><path class="gap b" d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4"/><path class="b" d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4"/><path class="ko i" d="M16.6 37.24 V28.44 H25.4 V37.24"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z" fill="#FF6B8A" stroke="#FF6B8A"/><path d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4" fill="#FF6B8A" stroke="#FF6B8A"/><path d="M16.6 37.24 V28.44 H25.4 V37.24" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
