// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-off-simple",
  label: "Warehouse off simple",
  group: "Building actions",
  story: "Shutter moves, line strikes it out",
  color: "#7C8DB5",
  accent: "#FF5263",
  body: "metal",
  size: 7,
  simple: "warehouse-off",
  line: `<g data-part="base"><path class="s" d="M18.8 9.43 L24 6.5 L43.5 17.5 L43.5 34.25"/><path d="M4.5 41.5 L4.5 17.5 L6.88 16.16 M13.5 41.5 L13.5 24.5 L15.25 24.5"/><path d="M13.5 33 L23.75 33"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.5 41.5 V17.5 L24 6.5 L43.5 17.5 V41.5 Z"/><path class="ko i" d="M13.5 41.5 V24.5 H34.5 V41.5"/><path class="ko i" d="M13.5 33 H34.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.5 41.5 V17.5 L24 6.5 L43.5 17.5 V41.5 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M13.5 41.5 V24.5 H34.5 V41.5" fill="none" stroke="#fff"/><path d="M13.5 33 H34.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
