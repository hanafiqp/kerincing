// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cpu-off-simple",
  label: "CPU off simple",
  group: "Device actions",
  story: "Chip clicks, line strikes it out",
  color: "#22B07D",
  accent: "#FF5263",
  body: "metal",
  size: 0.3,
  simple: "cpu-off",
  line: `<g data-part="base"><path class="s" d="M20.25 11 L33.24 11.01 L33.96 11.12 L34.64 11.35 L35.27 11.71 L35.83 12.17 L36.29 12.73 L36.65 13.36 L36.88 14.04 L36.99 14.76 L37 27.75"/><path class="s" d="M27.75 37 L14.76 36.99 L14.04 36.88 L13.36 36.65 L12.73 36.29 L12.17 35.83 L11.71 35.27 L11.35 34.64 L11.12 33.96 L11.01 33.24 L11 20.25"/><path d="M18 4.5 L18 8.75 M30 4.5 L30 11 M18 37 L18 43.5 M30 39.25 L30 43.5 M4.5 18 L8.75 18 M4.5 30 L11 30 M37 18 L43.5 18 M39.25 30 L43.5 30"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15 11 H33 A4 4 0 0 1 37 15 V33 A4 4 0 0 1 33 37 H15 A4 4 0 0 1 11 33 V15 A4 4 0 0 1 15 11 Z"/><path class="i" d="M18 4.5 V11"/><path class="i" d="M30 4.5 V11"/><path class="i" d="M18 37 V43.5"/><path class="i" d="M30 37 V43.5"/><path class="i" d="M4.5 18 H11"/><path class="i" d="M4.5 30 H11"/><path class="i" d="M37 18 H43.5"/><path class="i" d="M37 30 H43.5"/><path class="ko i" d="M20.5 19.5 H27.5 A1 1 0 0 1 28.5 20.5 V27.5 A1 1 0 0 1 27.5 28.5 H20.5 A1 1 0 0 1 19.5 27.5 V20.5 A1 1 0 0 1 20.5 19.5 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15 11 H33 A4 4 0 0 1 37 15 V33 A4 4 0 0 1 33 37 H15 A4 4 0 0 1 11 33 V15 A4 4 0 0 1 15 11 Z" fill="#22B07D" stroke="#22B07D"/><path d="M18 4.5 V11" fill="none" stroke="#22B07D"/><path d="M30 4.5 V11" fill="none" stroke="#22B07D"/><path d="M18 37 V43.5" fill="none" stroke="#22B07D"/><path d="M30 37 V43.5" fill="none" stroke="#22B07D"/><path d="M4.5 18 H11" fill="none" stroke="#22B07D"/><path d="M4.5 30 H11" fill="none" stroke="#22B07D"/><path d="M37 18 H43.5" fill="none" stroke="#22B07D"/><path d="M37 30 H43.5" fill="none" stroke="#22B07D"/><path d="M20.5 19.5 H27.5 A1 1 0 0 1 28.5 20.5 V27.5 A1 1 0 0 1 27.5 28.5 H20.5 A1 1 0 0 1 19.5 27.5 V20.5 A1 1 0 0 1 20.5 19.5 Z" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
