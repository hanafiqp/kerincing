// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "u-turn-right-simple",
  label: "U turn right simple",
  group: "Basic arrows",
  story: "Swings all the way round and heads right",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "u-turn-right",
  line: `<g data-part="arrow"><path class="liq" d="M42 12 L22.57 12 Q21 12 19.43 12.14 L19.13 12.17 Q17.86 12.29 16.66 12.71 Q15.45 13.13 14.37 13.81 Q13.29 14.49 12.39 15.39 Q11.49 16.29 10.81 17.37 Q10.13 18.45 9.71 19.66 Q9.29 20.86 9.14 22.13 Q9 23.4 9.14 24.67 Q9.29 25.94 9.71 27.14 Q10.13 28.35 10.81 29.43 Q11.49 30.51 12.39 31.41 Q13.29 32.31 14.37 32.99 Q15.45 33.67 16.66 34.09 Q17.86 34.51 19.13 34.63 L19.43 34.66 Q21 34.8 22.57 34.8 L41.4 34.8 M29.3 46.9 L41.4 34.8 L29.3 22.7"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M42 12 L22.57 12 Q21 12 19.43 12.14 L19.13 12.17 Q17.86 12.29 16.66 12.71 Q15.45 13.13 14.37 13.81 Q13.29 14.49 12.39 15.39 Q11.49 16.29 10.81 17.37 Q10.13 18.45 9.71 19.66 Q9.29 20.86 9.14 22.13 Q9 23.4 9.14 24.67 Q9.29 25.94 9.71 27.14 Q10.13 28.35 10.81 29.43 Q11.49 30.51 12.39 31.41 Q13.29 32.31 14.37 32.99 Q15.45 33.67 16.66 34.09 Q17.86 34.51 19.13 34.63 L19.43 34.66 Q21 34.8 22.57 34.8 L41.4 34.8"/><path class="i o" d="M29.3 46.9 L41.4 34.8 L29.3 22.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M42 12 L22.57 12 Q21 12 19.43 12.14 L19.13 12.17 Q17.86 12.29 16.66 12.71 Q15.45 13.13 14.37 13.81 Q13.29 14.49 12.39 15.39 Q11.49 16.29 10.81 17.37 Q10.13 18.45 9.71 19.66 Q9.29 20.86 9.14 22.13 Q9 23.4 9.14 24.67 Q9.29 25.94 9.71 27.14 Q10.13 28.35 10.81 29.43 Q11.49 30.51 12.39 31.41 Q13.29 32.31 14.37 32.99 Q15.45 33.67 16.66 34.09 Q17.86 34.51 19.13 34.63 L19.43 34.66 Q21 34.8 22.57 34.8 L41.4 34.8" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M29.3 46.9 L41.4 34.8 L29.3 22.7" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "ring", part: "arrow", pivot: [24, 24], amp: 13, cycles: 2, tone: "none", sfx: "uturn"}],
};
