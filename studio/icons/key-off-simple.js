// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-off-simple",
  label: "Key off simple",
  group: "Basic tools",
  story: "Key jingles, line strikes it out",
  color: "#F97316",
  body: "metal",
  size: 0.4,
  simple: "key-off",
  line: `<g data-part="base"><path class="liq" d="M24.42 33.74 L24.18 34.96 L23.78 36.14 L23.1 37.46 L22.38 38.48 L21.54 39.39 L20.58 40.19 L19.53 40.85 L18.17 41.46 L16.98 41.79 L15.5 41.99 L14.01 41.95 L12.78 41.74 L11.6 41.37 L10.25 40.73 L9.22 40.04 L8.28 39.22 L7.46 38.28 L6.65 37.03 L6.04 35.67 L5.71 34.48 L5.53 33.25 L5.53 31.75 L5.71 30.52 L6.04 29.33 L6.54 28.19 L7.31 26.92 L8.11 25.96 L9.02 25.12 L10.04 24.4 L11.14 23.82 L12.3 23.39 L13.76 23.08"/><path class="liq" d="M28.55 19.32 L42 6 M33.5 14.5 L40 21"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="base"><path class="i o" d="M24.5 32.5 A9.5 9.5 0 0 1 15 42 A9.5 9.5 0 0 1 5.5 32.5 A9.5 9.5 0 0 1 15 23 A9.5 9.5 0 0 1 24.5 32.5 Z"/><path class="i o" d="M22 25.8 L42 6"/><path class="i o" d="M33.5 14.5 L40 21"/></g><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M24.5 32.5 A9.5 9.5 0 0 1 15 42 A9.5 9.5 0 0 1 5.5 32.5 A9.5 9.5 0 0 1 15 23 A9.5 9.5 0 0 1 24.5 32.5 Z" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M22 25.8 L42 6" fill="none" stroke="#F97316" stroke-width="4.8"/><path d="M33.5 14.5 L40 21" fill="none" stroke="#F97316" stroke-width="4.8"/></g><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#F97316" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
