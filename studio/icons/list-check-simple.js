// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "list-check-simple",
  label: "Checklist simple",
  group: "Text format",
  story: "Pops, then gets pressed",
  color: "#FF9F1C",
  body: "ui",
  size: 0.8,
  simple: "list-check",
  line: `<g data-part="tick1"><path class="liq" d="M6 13.5 9.5 17 16 10"/></g><g data-part="tick2"><path class="liq" d="M6 32l3.5 3.5 6.5-7"/></g><g data-part="row1"><path class="liq" d="M24 14h18"/></g><g data-part="row2"><path class="liq" d="M24 32.5h18"/></g>`,
  glyph: `<g data-part="tick1"><path class="i o" d="M6 13.5 9.5 17 16 10"/></g><g data-part="tick2"><path class="i o" d="M6 32l3.5 3.5 6.5-7"/></g><g data-part="row1"><path class="i o" d="M24 14h18"/></g><g data-part="row2"><path class="i o" d="M24 32.5h18"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tick1"><path d="M6 13.5 9.5 17 16 10" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g><g data-part="tick2"><path d="M6 32l3.5 3.5 6.5-7" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g><g data-part="row1"><path d="M24 14h18" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g><g data-part="row2"><path d="M24 32.5h18" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g></g></svg>`,
  parts: {tick1: null, tick2: null, row1: null, row2: null},
  motion: [{verb: "pop", part: "tick1", scale: 1.35, tone: "none", sfx: "step"}, {verb: "press", part: "row1", depth: 1.4, delay: 40, sfx: "none"}, {verb: "pop", part: "tick2", scale: 1.35, delay: 280, tone: "none", sfx: "success"}, {verb: "press", part: "row2", depth: 1.4, delay: 320, sfx: "none"}],
};
