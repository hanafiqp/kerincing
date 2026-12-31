// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "braces-simple",
  label: "Braces simple",
  group: "Basics",
  story: "Braces spread open",
  color: "#EC4899",
  body: "ui",
  size: 0.7,
  simple: "braces",
  line: `<g data-part="left"><path class="liq" d="M19.6 6.6 L17.6 6.7 Q15.6 6.8 14.28 8.31 L14.2 8.4 Q12.8 10 12.8 12.13 L12.8 15.8 Q12.8 18.4 10.84 20.11 L8.36 22.29 Q6.4 24 8.36 25.71 L10.84 27.89 Q12.8 29.6 12.8 32.2 L12.8 35.87 Q12.8 38 14.2 39.6 L14.28 39.69 Q15.6 41.2 17.6 41.3 L19.6 41.4"/></g><g data-part="right"><path class="liq" d="M28.4 6.6 L30.4 6.7 Q32.4 6.8 33.72 8.31 L33.8 8.4 Q35.2 10 35.2 12.13 L35.2 15.8 Q35.2 18.4 37.16 20.11 L39.64 22.29 Q41.6 24 39.64 25.71 L37.16 27.89 Q35.2 29.6 35.2 32.2 L35.2 35.87 Q35.2 38 33.8 39.6 L33.72 39.69 Q32.4 41.2 30.4 41.3 L28.4 41.4"/></g>`,
  glyph: `<g data-part="left"><path class="i o" d="M19.6 6.6 L17.6 6.7 Q15.6 6.8 14.28 8.31 L14.2 8.4 Q12.8 10 12.8 12.13 L12.8 15.8 Q12.8 18.4 10.84 20.11 L8.36 22.29 Q6.4 24 8.36 25.71 L10.84 27.89 Q12.8 29.6 12.8 32.2 L12.8 35.87 Q12.8 38 14.2 39.6 L14.28 39.69 Q15.6 41.2 17.6 41.3 L19.6 41.4"/></g><g data-part="right"><path class="i o" d="M28.4 6.6 L30.4 6.7 Q32.4 6.8 33.72 8.31 L33.8 8.4 Q35.2 10 35.2 12.13 L35.2 15.8 Q35.2 18.4 37.16 20.11 L39.64 22.29 Q41.6 24 39.64 25.71 L37.16 27.89 Q35.2 29.6 35.2 32.2 L35.2 35.87 Q35.2 38 33.8 39.6 L33.72 39.69 Q32.4 41.2 30.4 41.3 L28.4 41.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="left"><path d="M19.6 6.6 L17.6 6.7 Q15.6 6.8 14.28 8.31 L14.2 8.4 Q12.8 10 12.8 12.13 L12.8 15.8 Q12.8 18.4 10.84 20.11 L8.36 22.29 Q6.4 24 8.36 25.71 L10.84 27.89 Q12.8 29.6 12.8 32.2 L12.8 35.87 Q12.8 38 14.2 39.6 L14.28 39.69 Q15.6 41.2 17.6 41.3 L19.6 41.4" fill="none" stroke="#EC4899" stroke-width="4.8"/></g><g data-part="right"><path d="M28.4 6.6 L30.4 6.7 Q32.4 6.8 33.72 8.31 L33.8 8.4 Q35.2 10 35.2 12.13 L35.2 15.8 Q35.2 18.4 37.16 20.11 L39.64 22.29 Q41.6 24 39.64 25.71 L37.16 27.89 Q35.2 29.6 35.2 32.2 L35.2 35.87 Q35.2 38 33.8 39.6 L33.72 39.69 Q32.4 41.2 30.4 41.3 L28.4 41.4" fill="none" stroke="#EC4899" stroke-width="4.8"/></g></g></svg>`,
  parts: {left: null, right: null},
  motion: [{verb: "slide", part: "left", by: [-3, 0], hold: 90, sfx: "pair"}, {verb: "slide", part: "right", by: [3, 0], hold: 90, sfx: "none"}],
};
