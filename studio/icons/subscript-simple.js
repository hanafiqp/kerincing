// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "subscript-simple",
  label: "Subscript simple",
  group: "Basics",
  story: "Little two sinks down",
  color: "#8B6CFF",
  body: "ui",
  size: 0.6,
  simple: "subscript",
  line: `<g data-part="base"><path class="liq" d="M6.6 6 L27 33 M27 6 L6.6 33"/></g><g data-part="digit"><path class="liq" d="M32.57 31.11 L33.07 30.15 Q33.57 29.19 34.43 28.53 Q35.29 27.87 36.34 27.63 Q37.4 27.4 38.46 27.63 Q39.51 27.87 40.37 28.53 Q41.23 29.19 41.73 30.15 Q42.23 31.11 42.28 32.19 Q42.32 33.27 41.91 34.27 Q41.5 35.27 40.72 36.03 L32.6 44 L43.4 44"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M6.6 6 L27 33"/><path class="i o" d="M27 6 L6.6 33"/></g><g data-part="digit"><path class="i o" d="M32.57 31.11 L33.07 30.15 Q33.57 29.19 34.43 28.53 Q35.29 27.87 36.34 27.63 Q37.4 27.4 38.46 27.63 Q39.51 27.87 40.37 28.53 Q41.23 29.19 41.73 30.15 Q42.23 31.11 42.28 32.19 Q42.32 33.27 41.91 34.27 Q41.5 35.27 40.72 36.03 L32.6 44 L43.4 44"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.6 6 L27 33" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M27 6 L6.6 33" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g><g data-part="digit"><path d="M32.57 31.11 L33.07 30.15 Q33.57 29.19 34.43 28.53 Q35.29 27.87 36.34 27.63 Q37.4 27.4 38.46 27.63 Q39.51 27.87 40.37 28.53 Q41.23 29.19 41.73 30.15 Q42.23 31.11 42.28 32.19 Q42.32 33.27 41.91 34.27 Q41.5 35.27 40.72 36.03 L32.6 44 L43.4 44" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, digit: null},
  motion: [{verb: "slide", part: "digit", by: [0, 3.4], hold: 90, sfx: "sub"}],
};
