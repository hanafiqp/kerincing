// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tent-dollar-simple",
  label: "Tent dollar simple",
  group: "Stock & transport actions",
  story: "Canvas flaps, dollar chimes",
  color: "#3AA857",
  accent: "#FFC83D",
  body: "cloth",
  size: 1.8,
  simple: "tent-dollar",
  line: `<g data-part="base"><path class="s n" d="M30.77 24.39 L21 7.76 L4.72 35.48 L25.44 35.48 L25.77 35.07 L25.61 33.16 L25.77 31.68 L26.22 30.25 L26.62 29.31 L27.11 28.39 L28.07 27.15 L28.83 26.42 L30.57 25.22 Z"/><path d="M30.84 24.52 L21 7.76 L4.72 35.48 L25.6 35.48"/><path d="M21 22.28 l-7.04 13.2"/><path d="M21 22.28 L25.81 31.3"/></g><g data-part="mark"><path class="liq" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41 M36.5 27.8 V30 M36.5 43.4 V45.6"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 7.76 L4.72 35.48 h32.56 Z"/><path class="ko i" d="M21 22.28 l-7.04 13.2"/><path class="ko i" d="M21 22.28 l7.04 13.2"/></g><path class="gap i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="gap i" d="M36.5 27.8 V30"/><path class="gap i" d="M36.5 43.4 V45.6"/><g data-part="mark"><path class="i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="i" d="M36.5 27.8 V30"/><path class="i" d="M36.5 43.4 V45.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 7.76 L4.72 35.48 h32.56 Z" fill="#3AA857" stroke="#3AA857"/><path d="M21 22.28 l-7.04 13.2" fill="none" stroke="#fff"/><path d="M21 22.28 l7.04 13.2" fill="none" stroke="#fff"/></g><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 27.8 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#FFC83D"/><path d="M36.5 27.8 V30" fill="none" stroke="#FFC83D"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "wind", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "coin", delay: 150}],
};
