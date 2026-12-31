// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plug-off-simple",
  label: "Plug off simple",
  group: "Basic devices",
  story: "Plug pulls out, line strikes it out",
  color: "#FFC233",
  accent: "#FF5263",
  body: "rubber",
  size: 0.7,
  simple: "plug-off",
  line: `<g data-part="base"><path class="s" d="M23.75 14.5 L38.5 14.5 L38.5 21.25 L38.39 22.97 L38.2 24.13 L37.87 25.46 L37.51 26.49 L36.97 27.66"/><path d="M17 5 L17 7.75 M31 5 L31 14 M25.26 34.46 L23.49 34.49 L21.77 34.38 L20.13 34.12 L18.36 33.66 L16.72 33.01 L15.4 32.31 L14.2 31.47 L13.11 30.51 L12.16 29.42 L11.33 28.22 L10.66 26.89 L10.13 25.46 L9.75 23.91 L9.56 22.49 L9.5 21.25 L9.5 18.75 M24 34.5 L24 43.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 14.5 H38.5 V21 C38.5 29.5 32.5 34.5 24 34.5 C15.5 34.5 9.5 29.5 9.5 21 Z"/><path class="i" d="M17 5 V14"/><path class="i" d="M31 5 V14"/><path class="i" d="M24 34.5 V43.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 14.5 H38.5 V21 C38.5 29.5 32.5 34.5 24 34.5 C15.5 34.5 9.5 29.5 9.5 21 Z" fill="#FFC233" stroke="#FFC233"/><path d="M17 5 V14" fill="none" stroke="#FFC233"/><path d="M31 5 V14" fill="none" stroke="#FFC233"/><path d="M24 34.5 V43.5" fill="none" stroke="#FFC233"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3.4], hold: 50, material: "switch", part: "base", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
