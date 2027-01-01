// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toilet-off-simple",
  label: "Toilet off simple",
  group: "Room & key actions",
  story: "Cistern fills, line strikes it out",
  color: "#7A86E0",
  accent: "#FF5263",
  body: "ceramic",
  size: 1.8,
  simple: "toilet-off",
  line: `<g data-part="base"><path class="s" d="M30.43 39.52 L31.5 43 L14 43 L15.5 36 L14.8 35.46 L14.14 34.88 L13.09 33.76 L12.19 32.51 L11.44 31.13 L11.07 30.28 L10.76 29.38 L10.34 27.72 L10.09 25.93 L10 24 L14.75 24"/><path d="M10 24 L10 19.25 M14.75 5.5 L18 5.5 L18.49 5.54 L18.97 5.66 L19.43 5.86 L20.03 6.29 L20.37 6.66 L20.64 7.07 L20.84 7.53 L20.96 8.01 L21 8.5 L21 11.75"/><path d="M41 24 L40.91 25.81 L40.63 27.5 L40.19 29.05 L39.57 30.46"/><path d="M33.25 24 L41 24"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M41 24 C41 31.5 36.5 36 29.5 36.5 L31.5 43 H14 L15.5 36 C12 33.5 10 29.5 10 24 H21"/><path class="i" d="M10 24 V8.5 A3 3 0 0 1 13 5.5 H18 A3 3 0 0 1 21 8.5 V24"/><path class="i" d="M21 24 H41"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M41 24 C41 31.5 36.5 36 29.5 36.5 L31.5 43 H14 L15.5 36 C12 33.5 10 29.5 10 24 H21" fill="#7A86E0" stroke="#7A86E0"/><path d="M10 24 V8.5 A3 3 0 0 1 13 5.5 H18 A3 3 0 0 1 21 8.5 V24" fill="none" stroke="#7A86E0"/><path d="M21 24 H41" fill="none" stroke="#7A86E0"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "drip", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
