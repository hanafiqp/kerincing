// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-off-simple",
  label: "Table off simple",
  group: "Chart actions",
  story: "Rows line up, line strikes it out",
  color: "#3B82F6",
  accent: "#FF5263",
  body: "ui",
  size: 0.6,
  simple: "table-off",
  line: `<g data-part="base"><path class="s" d="M16.25 7 L38.25 7.01 L39.21 7.15 L40.14 7.48 L40.78 7.84 L41.54 8.46 L42.16 9.22 L42.62 10.09 L42.9 11.02 L42.99 11.75 L43 33.75"/><path class="s" d="M31.75 41 L9.75 40.99 L9.02 40.9 L8.09 40.62 L7.22 40.16 L6.46 39.54 L5.84 38.78 L5.48 38.14 L5.15 37.21 L5.01 36.25 L5 14.25"/><path d="M18 27.25 L18 41"/><path d="M5 18 L8.75 18 M27.25 18 L43 18"/><path d="M5 29.5 L20.25 29.5 M38.75 29.5 L43 29.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><path class="ko i" d="M18 18 V41"/><path class="ko i" d="M5 18 H43"/><path class="ko i" d="M5 29.5 H43"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M18 18 V41" fill="none" stroke="#fff"/><path d="M5 18 H43" fill="none" stroke="#fff"/><path d="M5 29.5 H43" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "rows", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
