// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tent-check-simple",
  label: "Tent check simple",
  group: "Stock & transport actions",
  story: "Canvas flaps, check lands",
  color: "#3AA857",
  accent: "#FFC83D",
  body: "cloth",
  size: 1.8,
  simple: "tent-check",
  line: `<g data-part="base"><path class="s n" d="M34.78 31.22 L21 7.76 L4.72 35.48 L22.97 35.48 L23.53 34.91 L23.73 34.33 L24.76 32.75 L25.74 31.91 L26.76 31.22 L27.98 30.79 L30 30.67 L30.64 30.73 L31.33 30.91 L32.61 31.42 L33.25 31.83 L33.89 32.37 L34.24 32.52 L34.76 31.96 Z"/><path d="M34.88 31.4 L21 7.76 L4.72 35.48 L23.11 35.48"/><path d="M21 22.28 l-7.04 13.2"/><path d="M21 22.28 L25.93 31.52"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 7.76 L4.72 35.48 h32.56 Z"/><path class="ko i" d="M21 22.28 l-7.04 13.2"/><path class="ko i" d="M21 22.28 l7.04 13.2"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 7.76 L4.72 35.48 h32.56 Z" fill="#3AA857" stroke="#3AA857"/><path d="M21 22.28 l-7.04 13.2" fill="none" stroke="#fff"/><path d="M21 22.28 l7.04 13.2" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "wind", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
