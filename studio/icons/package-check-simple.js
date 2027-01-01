// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "package-check-simple",
  label: "Package check simple",
  group: "Build & deploy",
  story: "Box lands, a check pops on",
  color: "#F0A04B",
  accent: "#34C96B",
  body: "paper",
  size: 1,
  simple: "package-check",
  line: `<g data-part="box"><path class="s n" d="M30.75 30.63 L34.62 28.47 L34.62 12.13 L5.38 12.13 L5.38 28.47 L20 36.64 L23.44 34.72 L23.71 34.41 L24.61 32.9 L25.63 31.91 L26.26 31.52 L27.22 31.04 L28.26 30.73 L29.37 30.62 L30.52 30.71 Z"/><g data-part="lid"><path class="s" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/></g><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L23.49 34.69 M30.69 30.66 L34.62 28.47 L34.62 12.13 M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13"/><g data-part="lid"><path class="gap b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/></g><path class="ko i" d="M20 20.3 L20 36.64"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13" fill="#F0A04B" stroke="#F0A04B"/><g data-part="lid"><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#F0A04B" stroke="#F0A04B"/></g><path d="M20 20.3 L20 36.64" fill="none" stroke="#fff"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#34C96B"/></g></g></svg>`,
  parts: {box: null, lid: "box", mark: null},
  motion: [{verb: "slide", part: "box", by: [-1.5, -1.5], hold: 20}, {verb: "pop", part: "mark", scale: 1.3, tone: "none", sfx: "success", delay: 420}],
};
