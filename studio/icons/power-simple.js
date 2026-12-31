// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "power-simple",
  label: "Power simple",
  group: "Basics",
  story: "Presses in and boots up",
  color: "#2FC274",
  body: "plastic",
  size: 0.7,
  simple: "power",
  line: `<g data-part="ring"><path class="liq" d="M14 11.5 A17 17 0 1 0 34 11.5"/></g><g data-part="bar"><path class="liq" d="M24 5.5 V22"/></g>`,
  glyph: `<g data-part="ring"><path class="i o" d="M14 11.5 A17 17 0 1 0 34 11.5"/></g><g data-part="bar"><path class="i o" d="M24 5.5 V22"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ring"><path d="M14 11.5 A17 17 0 1 0 34 11.5" fill="none" stroke="#2FC274" stroke-width="4.8"/></g><g data-part="bar"><path d="M24 5.5 V22" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {ring: null, bar: null},
  motion: [{verb: "press", part: "bar", depth: 4, sfx: "on"}, {verb: "pop", part: "ring", scale: 1.08, delay: 120, sfx: "none"}],
};
