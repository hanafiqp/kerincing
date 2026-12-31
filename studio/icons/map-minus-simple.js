// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-minus-simple",
  label: "Map minus simple",
  group: "Basic places & time",
  story: "Map flutters, minus slides",
  color: "#F6A24A",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.1,
  simple: "map-minus",
  line: `<g data-part="base"><path class="s n" d="M26.72 30.47 L26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L23.06 34.95 L23.42 34.76 L23.67 33.87 L23.96 33.47 L24.02 33.25 L24.33 32.87 L24.39 32.66 L25.77 31.35 L26.14 31.07 L26.59 30.86 Z"/><path class="s n" d="M26.72 30.47 L26.72 10.84 L36.84 6.44 L36.84 30 L36.56 30.1 L35.47 30.18 L34.88 30.1 L34.61 30.18 L33.65 30.11 L32.27 30.19 L31.37 30.1 L29.31 30.14 L27.56 30.44 Z"/><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L23.06 34.95 M15.28 6.44 L15.28 31.96"/><path d="M26.72 30.66 L26.72 10.84 L36.84 6.44 L36.84 29.98"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36"/><path class="gap b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="ko i" d="M15.28 6.44 V31.96"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36" fill="#F6A24A" stroke="#F6A24A"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#F6A24A" stroke="#F6A24A"/><path d="M15.28 6.44 V31.96" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
