// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ruble-sign-simple",
  label: "Ruble sign simple",
  group: "Currencies",
  story: "Slides over the counter",
  color: "#4C8DFF",
  body: "ui",
  size: 0.35,
  simple: "ruble-sign",
  line: `<g data-part="sign"><path class="liq" d="M14 24.6 L14 7 L24.32 7 Q25 7 25.68 7.02 Q26.37 7.03 27.03 7.2 L27.77 7.39 Q29.16 7.75 30.37 8.55 Q31.58 9.34 32.46 10.48 Q33.35 11.62 33.81 12.99 Q34.28 14.36 34.28 15.8 Q34.28 17.24 33.81 18.61 Q33.35 19.98 32.46 21.12 Q31.58 22.26 30.37 23.05 Q29.16 23.85 27.77 24.21 Q26.37 24.57 24.92 24.57 L7 24.6 M14 24 L14 43 M7 33.4 L29 33.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M14 24.6 L14 7 L24.32 7 Q25 7 25.68 7.02 Q26.37 7.03 27.03 7.2 L27.77 7.39 Q29.16 7.75 30.37 8.55 Q31.58 9.34 32.46 10.48 Q33.35 11.62 33.81 12.99 Q34.28 14.36 34.28 15.8 Q34.28 17.24 33.81 18.61 Q33.35 19.98 32.46 21.12 Q31.58 22.26 30.37 23.05 Q29.16 23.85 27.77 24.21 Q26.37 24.57 24.92 24.57 L7 24.6"/><path class="i o" d="M14 24 L14 43"/><path class="i o" d="M7 33.4 L29 33.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M14 24.6 L14 7 L24.32 7 Q25 7 25.68 7.02 Q26.37 7.03 27.03 7.2 L27.77 7.39 Q29.16 7.75 30.37 8.55 Q31.58 9.34 32.46 10.48 Q33.35 11.62 33.81 12.99 Q34.28 14.36 34.28 15.8 Q34.28 17.24 33.81 18.61 Q33.35 19.98 32.46 21.12 Q31.58 22.26 30.37 23.05 Q29.16 23.85 27.77 24.21 Q26.37 24.57 24.92 24.57 L7 24.6" fill="none" stroke="#4C8DFF" stroke-width="4.8"/><path d="M14 24 L14 43" fill="none" stroke="#4C8DFF" stroke-width="4.8"/><path d="M7 33.4 L29 33.4" fill="none" stroke="#4C8DFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [4, 0], hold: 40, sfx: "coin"}],
};
