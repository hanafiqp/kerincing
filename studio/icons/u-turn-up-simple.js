// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "u-turn-up-simple",
  label: "U turn up simple",
  group: "Basic arrows",
  story: "Swings all the way round and heads up",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "u-turn-up",
  line: `<g data-part="arrow"><path class="liq" d="M12 6 L12 25.43 Q12 27 12.14 28.57 L12.17 28.87 Q12.29 30.14 12.71 31.34 Q13.13 32.55 13.81 33.63 Q14.49 34.71 15.39 35.61 Q16.29 36.51 17.37 37.19 Q18.45 37.87 19.66 38.29 Q20.86 38.71 22.13 38.86 Q23.4 39 24.67 38.86 Q25.94 38.71 27.14 38.29 Q28.35 37.87 29.43 37.19 Q30.51 36.51 31.41 35.61 Q32.31 34.71 32.99 33.63 Q33.67 32.55 34.09 31.34 Q34.51 30.14 34.63 28.87 L34.66 28.57 Q34.8 27 34.8 25.43 L34.8 6.6 M46.9 18.7 L34.8 6.6 L22.7 18.7"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M12 6 L12 25.43 Q12 27 12.14 28.57 L12.17 28.87 Q12.29 30.14 12.71 31.34 Q13.13 32.55 13.81 33.63 Q14.49 34.71 15.39 35.61 Q16.29 36.51 17.37 37.19 Q18.45 37.87 19.66 38.29 Q20.86 38.71 22.13 38.86 Q23.4 39 24.67 38.86 Q25.94 38.71 27.14 38.29 Q28.35 37.87 29.43 37.19 Q30.51 36.51 31.41 35.61 Q32.31 34.71 32.99 33.63 Q33.67 32.55 34.09 31.34 Q34.51 30.14 34.63 28.87 L34.66 28.57 Q34.8 27 34.8 25.43 L34.8 6.6"/><path class="i o" d="M46.9 18.7 L34.8 6.6 L22.7 18.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M12 6 L12 25.43 Q12 27 12.14 28.57 L12.17 28.87 Q12.29 30.14 12.71 31.34 Q13.13 32.55 13.81 33.63 Q14.49 34.71 15.39 35.61 Q16.29 36.51 17.37 37.19 Q18.45 37.87 19.66 38.29 Q20.86 38.71 22.13 38.86 Q23.4 39 24.67 38.86 Q25.94 38.71 27.14 38.29 Q28.35 37.87 29.43 37.19 Q30.51 36.51 31.41 35.61 Q32.31 34.71 32.99 33.63 Q33.67 32.55 34.09 31.34 Q34.51 30.14 34.63 28.87 L34.66 28.57 Q34.8 27 34.8 25.43 L34.8 6.6" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M46.9 18.7 L34.8 6.6 L22.7 18.7" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "ring", part: "arrow", pivot: [24, 24], amp: 13, cycles: 2, tone: "none", sfx: "uturn"}],
};
