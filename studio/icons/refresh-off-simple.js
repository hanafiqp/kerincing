// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "refresh-off-simple",
  label: "Refresh off simple",
  group: "Basic tools",
  story: "Arrows turn, line strikes it out",
  color: "#E64980",
  body: "ui",
  size: 1,
  simple: "refresh-off",
  line: `<g data-part="base"><path class="liq" d="M19.36 10.12 L20.8 9.72 L22.02 9.5 L23.26 9.39 L24.5 9.38 L25.74 9.48 L26.96 9.68 L28.17 9.99 L29.57 10.49 L30.69 11.02 L31.77 11.64 L32.79 12.35 L33.92 13.32 L34.95 14.4 L35.72 15.37 L36.41 16.41 L37 17.5 M38 9.5 L38 18 L29.5 18 M28.64 37.88 L27.44 38.22 L25.98 38.5 L24.74 38.61 L23.5 38.62 L22.02 38.49 L20.79 38.27 L19.6 37.94 L18.43 37.51 L17.31 36.98 L16.23 36.36 L15.21 35.65 L14.08 34.68 L13.05 33.6 L12.28 32.63 L11.59 31.59 L11 30.5 M10 38.5 L10 30 L18.5 30"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M10 20 A14.5 14.5 0 0 1 37 17.5"/><path class="i o" d="M38 9.5 V18 H29.5"/><path class="i o" d="M38 28 A14.5 14.5 0 0 1 11 30.5"/><path class="i o" d="M10 38.5 V30 H18.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 20 A14.5 14.5 0 0 1 37 17.5" fill="none" stroke="#E64980" stroke-width="4.8"/><path d="M38 9.5 V18 H29.5" fill="none" stroke="#E64980" stroke-width="4.8"/><path d="M38 28 A14.5 14.5 0 0 1 11 30.5" fill="none" stroke="#E64980" stroke-width="4.8"/><path d="M10 38.5 V30 H18.5" fill="none" stroke="#E64980" stroke-width="4.8"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#E64980" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "spin", pivot: [24, 24], turns: 1, duration: 520, sound: "whoosh", part: "base", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
