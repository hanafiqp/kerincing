// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tent-plus-simple",
  label: "Tent plus simple",
  group: "Stock & transport actions",
  story: "Canvas flaps, plus spins in",
  color: "#3AA857",
  accent: "#5B7CFF",
  body: "cloth",
  size: 1.8,
  simple: "tent-plus",
  line: `<g data-part="base"><path class="s n" d="M31.27 25.24 L21 7.76 L4.72 35.48 L22.97 35.48 L23.39 34.95 L23.47 34.4 L23.67 33.87 L24.58 32.42 L25.43 31.63 L26.4 30.99 L27.41 30.49 L28.58 30.23 L29.72 30.13 L30.14 30 L30.2 28.86 L30.42 27.7 L30.58 27.11 L31.12 26.11 Z"/><path d="M31.35 25.38 L21 7.76 L4.72 35.48 L23.11 35.48"/><path d="M21 22.28 l-7.04 13.2"/><path d="M21 22.28 L25.69 31.08"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 7.76 L4.72 35.48 h32.56 Z"/><path class="ko i" d="M21 22.28 l-7.04 13.2"/><path class="ko i" d="M21 22.28 l7.04 13.2"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 7.76 L4.72 35.48 h32.56 Z" fill="#3AA857" stroke="#3AA857"/><path d="M21 22.28 l-7.04 13.2" fill="none" stroke="#fff"/><path d="M21 22.28 l7.04 13.2" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "wind", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
