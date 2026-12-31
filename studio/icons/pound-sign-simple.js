// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pound-sign-simple",
  label: "Pound sign simple",
  group: "Basics",
  story: "Pays up",
  color: "#8B6CFF",
  body: "ui",
  size: 0.5,
  simple: "pound-sign",
  line: `<g data-part="sign"><path class="liq" d="M35.99 13.6 L35.61 12.5 Q35.23 11.39 34.59 10.41 Q33.95 9.43 33.1 8.63 Q32.24 7.83 31.22 7.27 Q30.2 6.7 29.07 6.4 Q27.94 6.09 26.77 6.07 Q25.6 6.05 24.46 6.32 Q23.32 6.58 22.27 7.11 Q21.23 7.64 20.35 8.41 Q19.47 9.18 18.79 10.13 Q18.12 11.09 17.7 12.19 Q17.29 13.28 17.14 14.44 Q17 15.6 17 16.77 L17 31 L11.6 40.6 L38 40.6 M9.6 26.4 L30.4 26.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M35.99 13.6 L35.61 12.5 Q35.23 11.39 34.59 10.41 Q33.95 9.43 33.1 8.63 Q32.24 7.83 31.22 7.27 Q30.2 6.7 29.07 6.4 Q27.94 6.09 26.77 6.07 Q25.6 6.05 24.46 6.32 Q23.32 6.58 22.27 7.11 Q21.23 7.64 20.35 8.41 Q19.47 9.18 18.79 10.13 Q18.12 11.09 17.7 12.19 Q17.29 13.28 17.14 14.44 Q17 15.6 17 16.77 L17 31 L11.6 40.6 L38 40.6"/><path class="i o" d="M9.6 26.4 L30.4 26.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M35.99 13.6 L35.61 12.5 Q35.23 11.39 34.59 10.41 Q33.95 9.43 33.1 8.63 Q32.24 7.83 31.22 7.27 Q30.2 6.7 29.07 6.4 Q27.94 6.09 26.77 6.07 Q25.6 6.05 24.46 6.32 Q23.32 6.58 22.27 7.11 Q21.23 7.64 20.35 8.41 Q19.47 9.18 18.79 10.13 Q18.12 11.09 17.7 12.19 Q17.29 13.28 17.14 14.44 Q17 15.6 17 16.77 L17 31 L11.6 40.6 L38 40.6" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M9.6 26.4 L30.4 26.4" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 11, cycles: 2, tone: "none", sfx: "coin", sfxAt: 0}],
};
