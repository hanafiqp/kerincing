// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-off-simple",
  label: "Monitor off simple",
  group: "Basic devices",
  story: "Screen wakes, line strikes it out",
  color: "#8B5CF6",
  accent: "#FF5263",
  body: "plastic",
  size: 1.6,
  simple: "monitor-off",
  line: `<g data-part="base"><path class="s" d="M15.75 6.5 L38.75 6.51 L39.71 6.65 L40.64 6.98 L41.28 7.34 L42.04 7.96 L42.66 8.72 L43.12 9.59 L43.4 10.52 L43.49 11.25 L43.5 28.5 L43.4 29.48 L43.21 30.18 L43.02 30.64 L42.79 31.07 L42.37 31.67 L41.67 32.37"/><path class="s" d="M24.25 33.5 L9.01 33.48 L8.29 33.35 L7.36 33.02 L6.72 32.66 L5.96 32.04 L5.34 31.28 L4.98 30.64 L4.65 29.71 L4.52 28.99 L4.5 13.75"/><path d="M24 33.5 L24 41.5 M15.5 41.5 L32.25 41.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 6.5 H38.5 A5 5 0 0 1 43.5 11.5 V28.5 A5 5 0 0 1 38.5 33.5 H9.5 A5 5 0 0 1 4.5 28.5 V11.5 A5 5 0 0 1 9.5 6.5 Z"/><path class="i" d="M24 33.5 V41.5"/><path class="i" d="M15.5 41.5 H32.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 6.5 H38.5 A5 5 0 0 1 43.5 11.5 V28.5 A5 5 0 0 1 38.5 33.5 H9.5 A5 5 0 0 1 4.5 28.5 V11.5 A5 5 0 0 1 9.5 6.5 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M24 33.5 V41.5" fill="none" stroke="#8B5CF6"/><path d="M15.5 41.5 H32.5" fill="none" stroke="#8B5CF6"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
