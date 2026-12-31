// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "superscript-simple",
  label: "Superscript simple",
  group: "Basics",
  story: "Little two floats up",
  color: "#3F9BFF",
  body: "ui",
  size: 0.6,
  simple: "superscript",
  line: `<g data-part="base"><path class="liq" d="M6.6 14.6 L27 41.6 M27 14.6 L6.6 41.6"/></g><g data-part="digit"><path class="liq" d="M32.57 7.11 L33.07 6.15 Q33.57 5.19 34.43 4.53 Q35.29 3.87 36.34 3.63 Q37.4 3.4 38.46 3.63 Q39.51 3.87 40.37 4.53 Q41.23 5.19 41.73 6.15 Q42.23 7.11 42.28 8.19 Q42.32 9.27 41.91 10.27 Q41.5 11.27 40.72 12.03 L32.6 20 L43.4 20"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M6.6 14.6 L27 41.6"/><path class="i o" d="M27 14.6 L6.6 41.6"/></g><g data-part="digit"><path class="i o" d="M32.57 7.11 L33.07 6.15 Q33.57 5.19 34.43 4.53 Q35.29 3.87 36.34 3.63 Q37.4 3.4 38.46 3.63 Q39.51 3.87 40.37 4.53 Q41.23 5.19 41.73 6.15 Q42.23 7.11 42.28 8.19 Q42.32 9.27 41.91 10.27 Q41.5 11.27 40.72 12.03 L32.6 20 L43.4 20"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.6 14.6 L27 41.6" fill="none" stroke="#3F9BFF" stroke-width="4.8"/><path d="M27 14.6 L6.6 41.6" fill="none" stroke="#3F9BFF" stroke-width="4.8"/></g><g data-part="digit"><path d="M32.57 7.11 L33.07 6.15 Q33.57 5.19 34.43 4.53 Q35.29 3.87 36.34 3.63 Q37.4 3.4 38.46 3.63 Q39.51 3.87 40.37 4.53 Q41.23 5.19 41.73 6.15 Q42.23 7.11 42.28 8.19 Q42.32 9.27 41.91 10.27 Q41.5 11.27 40.72 12.03 L32.6 20 L43.4 20" fill="none" stroke="#3F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, digit: null},
  motion: [{verb: "slide", part: "digit", by: [0, -3.4], hold: 90, sfx: "sup"}],
};
