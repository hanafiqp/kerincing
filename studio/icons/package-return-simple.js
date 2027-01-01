// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "package-return-simple",
  label: "Package return simple",
  group: "Orders & delivery",
  story: "Box thuds, arrow darts",
  color: "#F0A04B",
  accent: "#9B6BFF",
  body: "paper",
  size: 1.4,
  simple: "package-return",
  line: `<g data-part="base"><path class="s n" d="M34.62 24.01 L34.62 12.13 L5.38 12.13 L5.38 28.47 L20 36.64 L23.01 34.96 L23.53 34.32 L24.11 33.05 L24.59 32.5 L25.98 30.99 L27.8 29.27 L30.73 26.23 L31.7 25.4 L32.24 25.06 L33.39 24.46 L34.02 24.3 Z"/><path class="s" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L23.27 34.81 M34.62 24.01 L34.62 12.13 M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="liq" d="M44 36.5 H29.5 M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13"/><path class="gap b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="ko i" d="M20 20.3 L20 36.64"/></g><path class="gap i" d="M44 36.5 H29.5"/><path class="gap i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/><g data-part="mark"><path class="i" d="M44 36.5 H29.5"/><path class="i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13" fill="#F0A04B" stroke="#F0A04B"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#F0A04B" stroke="#F0A04B"/><path d="M20 20.3 L20 36.64" fill="none" stroke="#fff"/></g><path d="M44 36.5 H29.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 36.5 H29.5" fill="none" stroke="#9B6BFF"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "chop", part: "base"}, {part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150}],
};
