// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "taka-sign-simple",
  label: "Taka sign simple",
  group: "Currencies",
  story: "Sways and pays",
  color: "#16B8A6",
  body: "ui",
  size: 0.35,
  simple: "taka-sign",
  line: `<g data-part="sign"><path class="liq" d="M11 7 L17.4 9 L17.4 33.45 Q17.4 34 17.47 34.55 Q17.53 35.09 17.71 35.61 L18 36.42 Q18.47 37.75 19.35 38.86 Q20.22 39.97 21.41 40.73 Q22.59 41.5 23.96 41.84 Q25.33 42.17 26.74 42.05 Q28.15 41.93 29.44 41.36 Q30.73 40.79 31.76 39.83 Q32.8 38.87 33.47 37.63 Q34.14 36.38 34.37 34.99 Q34.6 33.6 33.87 32.39 L31 27.6 M8.4 20.6 L33 20.6"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M11 7 L17.4 9 L17.4 33.45 Q17.4 34 17.47 34.55 Q17.53 35.09 17.71 35.61 L18 36.42 Q18.47 37.75 19.35 38.86 Q20.22 39.97 21.41 40.73 Q22.59 41.5 23.96 41.84 Q25.33 42.17 26.74 42.05 Q28.15 41.93 29.44 41.36 Q30.73 40.79 31.76 39.83 Q32.8 38.87 33.47 37.63 Q34.14 36.38 34.37 34.99 Q34.6 33.6 33.87 32.39 L31 27.6"/><path class="i o" d="M8.4 20.6 L33 20.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M11 7 L17.4 9 L17.4 33.45 Q17.4 34 17.47 34.55 Q17.53 35.09 17.71 35.61 L18 36.42 Q18.47 37.75 19.35 38.86 Q20.22 39.97 21.41 40.73 Q22.59 41.5 23.96 41.84 Q25.33 42.17 26.74 42.05 Q28.15 41.93 29.44 41.36 Q30.73 40.79 31.76 39.83 Q32.8 38.87 33.47 37.63 Q34.14 36.38 34.37 34.99 Q34.6 33.6 33.87 32.39 L31 27.6" fill="none" stroke="#16B8A6" stroke-width="4.8"/><path d="M8.4 20.6 L33 20.6" fill="none" stroke="#16B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "shaker"}],
};
