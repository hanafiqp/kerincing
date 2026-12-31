// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "subset-of-simple",
  label: "Subset of simple",
  group: "Math",
  story: "Fits inside",
  color: "#9B6BFF",
  body: "ui",
  size: 0.6,
  simple: "subset-of",
  line: `<g data-part="sign"><path class="liq" d="M39 9 L22.52 9 Q22 9 21.48 9.02 Q20.95 9.04 20.44 9.13 L19.37 9.32 Q17.79 9.6 16.31 10.21 Q14.83 10.83 13.51 11.74 Q12.19 12.65 11.09 13.83 Q10 15 9.18 16.38 Q8.36 17.76 7.85 19.29 Q7.34 20.81 7.17 22.4 Q7 24 7.17 25.6 Q7.34 27.19 7.85 28.71 Q8.36 30.24 9.18 31.62 Q10 33 11.09 34.17 Q12.19 35.35 13.51 36.26 Q14.83 37.17 16.31 37.79 Q17.79 38.4 19.37 38.68 Q20.95 38.96 22.56 38.97 L39 39"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M39 9 L22.52 9 Q22 9 21.48 9.02 Q20.95 9.04 20.44 9.13 L19.37 9.32 Q17.79 9.6 16.31 10.21 Q14.83 10.83 13.51 11.74 Q12.19 12.65 11.09 13.83 Q10 15 9.18 16.38 Q8.36 17.76 7.85 19.29 Q7.34 20.81 7.17 22.4 Q7 24 7.17 25.6 Q7.34 27.19 7.85 28.71 Q8.36 30.24 9.18 31.62 Q10 33 11.09 34.17 Q12.19 35.35 13.51 36.26 Q14.83 37.17 16.31 37.79 Q17.79 38.4 19.37 38.68 Q20.95 38.96 22.56 38.97 L39 39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M39 9 L22.52 9 Q22 9 21.48 9.02 Q20.95 9.04 20.44 9.13 L19.37 9.32 Q17.79 9.6 16.31 10.21 Q14.83 10.83 13.51 11.74 Q12.19 12.65 11.09 13.83 Q10 15 9.18 16.38 Q8.36 17.76 7.85 19.29 Q7.34 20.81 7.17 22.4 Q7 24 7.17 25.6 Q7.34 27.19 7.85 28.71 Q8.36 30.24 9.18 31.62 Q10 33 11.09 34.17 Q12.19 35.35 13.51 36.26 Q14.83 37.17 16.31 37.79 Q17.79 38.4 19.37 38.68 Q20.95 38.96 22.56 38.97 L39 39" fill="none" stroke="#9B6BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [-3.4, 0], hold: 40, sfx: "latch"}],
};
