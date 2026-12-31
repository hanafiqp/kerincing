// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-off-simple",
  label: "Tablet off simple",
  group: "Device actions",
  story: "Tablet tilts, line strikes it out",
  color: "#14B8A6",
  accent: "#FF5263",
  body: "glass",
  size: 0.8,
  simple: "tablet-off",
  line: `<g data-part="base"><path class="s" d="M13.75 4.5 L36.25 4.51 L37.21 4.65 L38.14 4.98 L38.78 5.34 L39.54 5.96 L40.16 6.72 L40.62 7.59 L40.9 8.52 L40.99 9.25 L41 31.75"/><path class="s" d="M34.25 43.5 L11.75 43.49 L11.02 43.4 L10.09 43.12 L9.22 42.66 L8.46 42.04 L7.84 41.28 L7.48 40.64 L7.15 39.71 L7.01 38.75 L7 16.25"/><path d="M21 35.5 L26.25 35.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path class="ko i" d="M21 35.5 H27"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M21 35.5 H27" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
