// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "u-turn-left-simple",
  label: "U turn left simple",
  group: "Basic arrows",
  story: "Swings all the way round and heads left",
  color: "#FFC21F",
  body: "ui",
  size: 0.8,
  simple: "u-turn-left",
  line: `<g data-part="arrow"><path class="liq" d="M6 36 L25.43 36 Q27 36 28.57 35.86 L28.87 35.83 Q30.14 35.71 31.34 35.29 Q32.55 34.87 33.63 34.19 Q34.71 33.51 35.61 32.61 Q36.51 31.71 37.19 30.63 Q37.87 29.55 38.29 28.34 Q38.71 27.14 38.86 25.87 Q39 24.6 38.86 23.33 Q38.71 22.06 38.29 20.86 Q37.87 19.65 37.19 18.57 Q36.51 17.49 35.61 16.59 Q34.71 15.69 33.63 15.01 Q32.55 14.33 31.34 13.91 Q30.14 13.49 28.87 13.37 L28.57 13.34 Q27 13.2 25.43 13.2 L6.6 13.2 M18.7 1.1 L6.6 13.2 L18.7 25.3"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M6 36 L25.43 36 Q27 36 28.57 35.86 L28.87 35.83 Q30.14 35.71 31.34 35.29 Q32.55 34.87 33.63 34.19 Q34.71 33.51 35.61 32.61 Q36.51 31.71 37.19 30.63 Q37.87 29.55 38.29 28.34 Q38.71 27.14 38.86 25.87 Q39 24.6 38.86 23.33 Q38.71 22.06 38.29 20.86 Q37.87 19.65 37.19 18.57 Q36.51 17.49 35.61 16.59 Q34.71 15.69 33.63 15.01 Q32.55 14.33 31.34 13.91 Q30.14 13.49 28.87 13.37 L28.57 13.34 Q27 13.2 25.43 13.2 L6.6 13.2"/><path class="i o" d="M18.7 1.1 L6.6 13.2 L18.7 25.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M6 36 L25.43 36 Q27 36 28.57 35.86 L28.87 35.83 Q30.14 35.71 31.34 35.29 Q32.55 34.87 33.63 34.19 Q34.71 33.51 35.61 32.61 Q36.51 31.71 37.19 30.63 Q37.87 29.55 38.29 28.34 Q38.71 27.14 38.86 25.87 Q39 24.6 38.86 23.33 Q38.71 22.06 38.29 20.86 Q37.87 19.65 37.19 18.57 Q36.51 17.49 35.61 16.59 Q34.71 15.69 33.63 15.01 Q32.55 14.33 31.34 13.91 Q30.14 13.49 28.87 13.37 L28.57 13.34 Q27 13.2 25.43 13.2 L6.6 13.2" fill="none" stroke="#FFC21F" stroke-width="4.8"/><path d="M18.7 1.1 L6.6 13.2 L18.7 25.3" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "ring", part: "arrow", pivot: [24, 24], amp: 13, cycles: 2, tone: "none", sfx: "uturn"}],
};
