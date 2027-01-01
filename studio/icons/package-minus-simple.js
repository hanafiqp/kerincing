// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "package-minus-simple",
  label: "Package minus simple",
  group: "Basic shopping",
  story: "Box thuds, minus slides",
  color: "#F0A04B",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.4,
  simple: "package-minus",
  line: `<g data-part="base"><path class="s n" d="M32.04 29.91 L34.62 28.47 L34.62 12.13 L5.38 12.13 L5.38 28.47 L20 36.64 L23.01 34.96 L23.44 34.55 L24.22 32.89 L25.21 31.87 L26.28 31.01 L27.11 30.59 L28.48 30.2 L29.89 30.1 L30.39 30.17 L31.51 30.12 Z"/><path class="s" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L23.27 34.81 M31.78 30.06 L34.62 28.47 L34.62 12.13 M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13"/><path class="gap b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="ko i" d="M20 20.3 L20 36.64"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13" fill="#F0A04B" stroke="#F0A04B"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#F0A04B" stroke="#F0A04B"/><path d="M20 20.3 L20 36.64" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
