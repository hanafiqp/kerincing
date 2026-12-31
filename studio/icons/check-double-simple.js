// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "check-double-simple",
  label: "Check double simple",
  group: "Basics",
  story: "One tick lands, then the other",
  color: "#2FC274",
  body: "ui",
  size: 0.6,
  simple: "check-double",
  line: `<g data-part="two"><path class="liq" d="M17.4 30 L22.2 34.4 L42.4 14.4"/></g><g data-part="one"><path class="liq" d="M4.6 26 L13 34.4 L29.4 14.4"/></g>`,
  glyph: `<g data-part="two"><path class="i o" d="M17.4 30 L22.2 34.4 L42.4 14.4"/></g><g data-part="one"><path class="i o" d="M4.6 26 L13 34.4 L29.4 14.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="two"><path d="M17.4 30 L22.2 34.4 L42.4 14.4" fill="none" stroke="#2FC274" stroke-width="4.8"/></g><g data-part="one"><path d="M4.6 26 L13 34.4 L29.4 14.4" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {two: null, one: null},
  motion: [{verb: "pop", part: "one", scale: 1.2, sfx: "checks"}, {verb: "pop", part: "two", scale: 1.2, delay: 190, sfx: "none"}],
};
