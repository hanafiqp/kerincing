// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tree-off-simple",
  label: "Tree off simple",
  group: "Plant & pet actions",
  story: "Branches sway, line strikes it out",
  color: "#4DB85C",
  accent: "#FF5263",
  body: "plant",
  size: 4,
  simple: "tree-off",
  line: `<g data-part="base"><path class="s" d="M16.54 7.43 L17.58 6.74 L18.46 6.27 L19.37 5.86 L20.55 5.46 L21.77 5.18 L22.76 5.05 L23.75 4.99 L25 5.02 L26.23 5.18 L27.21 5.4 L28.39 5.78 L29.31 6.16 L30.42 6.74 L31.25 7.28 L32.05 7.89 L32.96 8.73 L33.64 9.47 L34.39 10.46 L34.92 11.3 L35.39 12.19 L35.78 13.1 L36.09 14.05 L36.34 15.02 L36.5 16 L37.36 16.5 L38.16 17.09 L38.89 17.77 L39.39 18.33 L39.98 19.14 L40.36 19.78 L40.78 20.69 L41.09 21.63 L41.34 22.86 L41.41 23.85 L41.35 25.1 L41.18 26.08 L40.81 27.27 L40.4 28.18 L39.75 29.24 L39.12 30.02"/><path d="M23.75 33 L15 33 L14.01 32.88 L13.28 32.72 L12.57 32.5 L11.42 32 L10.77 31.63 L10.16 31.2 L9.22 30.38 L8.56 29.64 L8.11 29.03 L7.6 28.18 L7.29 27.5 L7.03 26.8 L6.82 26.08 L6.65 25.1 L6.59 24.35 L6.61 23.35 L6.7 22.61 L6.84 21.88 L7.05 21.16 L7.42 20.23 L7.76 19.57 L8.16 18.93 L8.77 18.14"/><path d="M24 43.5 L24 33.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15 33 A9 9 0 0 1 11.5 16 A12.6 12.6 0 0 1 36.5 16 A9 9 0 0 1 33 33 Z"/><path class="i" d="M24 43.5 L24 32.5"/><path class="ko i" d="M24 32.5 L24 21"/><path class="ko i" d="M24 29 L30 23.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15 33 A9 9 0 0 1 11.5 16 A12.6 12.6 0 0 1 36.5 16 A9 9 0 0 1 33 33 Z" fill="#4DB85C" stroke="#4DB85C"/><path d="M24 43.5 L24 32.5" fill="none" stroke="#4DB85C"/><path d="M24 32.5 L24 21" fill="none" stroke="#fff"/><path d="M24 29 L30 23.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "wind", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
