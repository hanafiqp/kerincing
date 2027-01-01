// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-off-simple",
  label: "Tv off simple",
  group: "Device actions",
  story: "Screen flickers, line strikes it out",
  color: "#F2B632",
  accent: "#FF5263",
  body: "plastic",
  size: 1.8,
  simple: "tv-off",
  line: `<g data-part="base"><path class="s" d="M22.75 13.5 L38.99 13.52 L39.71 13.65 L40.64 13.98 L41.28 14.34 L42.04 14.96 L42.66 15.72 L43.02 16.36 L43.35 17.29 L43.48 18.01 L43.5 34.25"/><path class="s" d="M32.75 42 L9.25 41.99 L8.52 41.9 L7.59 41.62 L6.72 41.16 L5.96 40.54 L5.34 39.78 L4.88 38.91 L4.6 37.98 L4.5 37 L4.51 18.25 L4.6 17.52 L4.88 16.59 L5.34 15.72 L5.8 15.14"/><path d="M16 5.5 L24 13.5 L32 5.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 13.5 H38.5 A5 5 0 0 1 43.5 18.5 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V18.5 A5 5 0 0 1 9.5 13.5 Z"/><path class="i" d="M16 5.5 L24 13.5 L32 5.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 13.5 H38.5 A5 5 0 0 1 43.5 18.5 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V18.5 A5 5 0 0 1 9.5 13.5 Z" fill="#F2B632" stroke="#F2B632"/><path d="M16 5.5 L24 13.5 L32 5.5" fill="none" stroke="#F2B632"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
