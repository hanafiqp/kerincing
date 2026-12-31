// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mu-simple",
  label: "Mu simple",
  group: "Math",
  story: "Hums a small tone",
  color: "#E0559B",
  body: "ui",
  size: 0.6,
  simple: "mu",
  line: `<g data-part="sign"><path class="liq" d="M11.4 44 L11.4 8 M11.4 22 L11.48 23.78 Q11.54 25.2 12 26.54 Q12.46 27.89 13.31 29.03 Q14.16 30.17 15.31 30.99 Q16.47 31.82 17.82 32.26 Q19.18 32.69 20.6 32.69 Q22.02 32.69 23.38 32.26 Q24.73 31.82 25.89 30.99 Q27.04 30.17 27.89 29.03 Q28.74 27.89 29.2 26.54 Q29.66 25.2 29.67 23.78 L29.8 8 M29.8 8 L29.8 26 Q29.8 28 31.59 28.89 L38.6 32.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M11.4 44 L11.4 8"/><path class="i o" d="M11.4 22 L11.48 23.78 Q11.54 25.2 12 26.54 Q12.46 27.89 13.31 29.03 Q14.16 30.17 15.31 30.99 Q16.47 31.82 17.82 32.26 Q19.18 32.69 20.6 32.69 Q22.02 32.69 23.38 32.26 Q24.73 31.82 25.89 30.99 Q27.04 30.17 27.89 29.03 Q28.74 27.89 29.2 26.54 Q29.66 25.2 29.67 23.78 L29.8 8"/><path class="i o" d="M29.8 8 L29.8 26 Q29.8 28 31.59 28.89 L38.6 32.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M11.4 44 L11.4 8" fill="none" stroke="#E0559B" stroke-width="4.8"/><path d="M11.4 22 L11.48 23.78 Q11.54 25.2 12 26.54 Q12.46 27.89 13.31 29.03 Q14.16 30.17 15.31 30.99 Q16.47 31.82 17.82 32.26 Q19.18 32.69 20.6 32.69 Q22.02 32.69 23.38 32.26 Q24.73 31.82 25.89 30.99 Q27.04 30.17 27.89 29.03 Q28.74 27.89 29.2 26.54 Q29.66 25.2 29.67 23.78 L29.8 8" fill="none" stroke="#E0559B" stroke-width="4.8"/><path d="M29.8 8 L29.8 26 Q29.8 28 31.59 28.89 L38.6 32.4" fill="none" stroke="#E0559B" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 7, cycles: 2, tone: "none", sfx: "greek"}],
};
