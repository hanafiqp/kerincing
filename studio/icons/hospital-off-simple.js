// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hospital-off-simple",
  label: "Hospital off simple",
  group: "Building actions",
  story: "Doors slide, line strikes it out",
  color: "#26C6A6",
  accent: "#FF5263",
  body: "stone",
  size: 7,
  simple: "hospital-off",
  line: `<g data-part="base"><path class="s" d="M15.25 6 L36.24 6.01 L36.96 6.12 L37.64 6.35 L38.27 6.71 L38.83 7.17 L39.29 7.73 L39.65 8.36 L39.88 9.04 L39.99 9.76 L40 30.75"/><path d="M8 42 L8 17.25 M4 42 L32.75 42 M20 42 L20 34 L24.75 34 M28 37.25 L28 42"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42"/><path class="i" d="M4 42 H44"/><path class="ko i" d="M20 42 V34 H28 V42"/><path class="ko i" d="M24 13.5 V26.5"/><path class="ko i" d="M17.5 20 H30.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 42 V10 A4 4 0 0 1 12 6 H36 A4 4 0 0 1 40 10 V42" fill="#26C6A6" stroke="#26C6A6"/><path d="M4 42 H44" fill="none" stroke="#26C6A6"/><path d="M20 42 V34 H28 V42" fill="none" stroke="#fff"/><path d="M24 13.5 V26.5" fill="none" stroke="#fff"/><path d="M17.5 20 H30.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "swoosh", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
