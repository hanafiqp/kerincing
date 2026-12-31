// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "package-search-simple",
  label: "Package search simple",
  group: "Basic shopping",
  story: "Gets pressed, then slides out and back",
  color: "#F0A04B",
  accent: "#46C8FF",
  body: "paper",
  size: 1.4,
  simple: "package-search",
  line: `<g data-part="box"><path class="s n" d="M34.62 22.03 L34.62 12.13 L5.38 12.13 L5.38 28.47 L20 36.64 L22.15 35.44 L22.58 34.69 L22.74 32.34 L22.89 31.56 L23.4 30.05 L24.09 28.6 L26.01 26.02 L28.59 24.09 L30.04 23.4 L31.55 22.89 L33.9 22.59 Z"/><g data-part="lid"><path class="s" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/></g><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L20.44 36.4 M34.62 20.3 L34.62 12.13 M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13"/><g data-part="lid"><path class="gap b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><path class="ko i" d="M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13" fill="#F0A04B" stroke="#F0A04B"/><g data-part="lid"><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#F0A04B" stroke="#F0A04B"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M20 20.3 L20 36.64" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {box: null, lid: "box", mark: null},
  motion: [{verb: "press", part: "box", depth: -1.4, sfx: "touch"}, {verb: "slide", part: "mark", by: [-2, -2], hold: 160, sfx: "look", delay: 150}],
};
