// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-from-axis-vertical-simple",
  label: "Chevrons from axis vertical simple",
  group: "Arrow ways",
  story: "Two chevrons leave the line",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "chevrons-from-axis-vertical",
  line: `<g data-part="axis"><path class="liq" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="liq" d="M34 14.6 L25.88 6.8 Q24 5 22.12 6.8 L14 14.6"/></g><g data-part="b"><path class="liq" d="M14 33.4 L22.12 41.2 Q24 43 25.88 41.2 L34 33.4"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="i o" d="M34 14.6 L25.88 6.8 Q24 5 22.12 6.8 L14 14.6"/></g><g data-part="b"><path class="i o" d="M14 33.4 L22.12 41.2 Q24 43 25.88 41.2 L34 33.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M43.7 24 L4.3 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="a"><path d="M34 14.6 L25.88 6.8 Q24 5 22.12 6.8 L14 14.6" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="b"><path d="M14 33.4 L22.12 41.2 Q24 43 25.88 41.2 L34 33.4" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [0, -2], hold: 100, sfx: "grow"}, {verb: "slide", part: "b", by: [0, 2], hold: 100, sfx: "none"}],
};
