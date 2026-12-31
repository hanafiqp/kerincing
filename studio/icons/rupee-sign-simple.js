// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rupee-sign-simple",
  label: "Rupee sign simple",
  group: "Currencies",
  story: "Rings up",
  color: "#FF8A2B",
  body: "ui",
  size: 0.35,
  simple: "rupee-sign",
  line: `<g data-part="sign"><path class="liq" d="M9.4 7.4 L38.6 7.4 M9.4 17.4 L38.6 17.4 M10 7.4 L19.2 7.4 Q20 7.4 20.8 7.47 Q21.6 7.54 22.36 7.8 L22.94 8 Q24.29 8.46 25.43 9.31 Q26.57 10.16 27.39 11.31 Q28.22 12.47 28.66 13.82 Q29.09 15.18 29.09 16.6 Q29.09 18.02 28.66 19.38 Q28.22 20.73 27.39 21.89 Q26.57 23.04 25.43 23.89 Q24.29 24.74 22.94 25.2 Q21.6 25.66 20.18 25.68 L13 25.77 Q11 25.8 12.53 27.09 L30.6 42.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M9.4 7.4 L38.6 7.4"/><path class="i o" d="M9.4 17.4 L38.6 17.4"/><path class="i o" d="M10 7.4 L19.2 7.4 Q20 7.4 20.8 7.47 Q21.6 7.54 22.36 7.8 L22.94 8 Q24.29 8.46 25.43 9.31 Q26.57 10.16 27.39 11.31 Q28.22 12.47 28.66 13.82 Q29.09 15.18 29.09 16.6 Q29.09 18.02 28.66 19.38 Q28.22 20.73 27.39 21.89 Q26.57 23.04 25.43 23.89 Q24.29 24.74 22.94 25.2 Q21.6 25.66 20.18 25.68 L13 25.77 Q11 25.8 12.53 27.09 L30.6 42.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M9.4 7.4 L38.6 7.4" fill="none" stroke="#FF8A2B" stroke-width="4.8"/><path d="M9.4 17.4 L38.6 17.4" fill="none" stroke="#FF8A2B" stroke-width="4.8"/><path d="M10 7.4 L19.2 7.4 Q20 7.4 20.8 7.47 Q21.6 7.54 22.36 7.8 L22.94 8 Q24.29 8.46 25.43 9.31 Q26.57 10.16 27.39 11.31 Q28.22 12.47 28.66 13.82 Q29.09 15.18 29.09 16.6 Q29.09 18.02 28.66 19.38 Q28.22 20.73 27.39 21.89 Q26.57 23.04 25.43 23.89 Q24.29 24.74 22.94 25.2 Q21.6 25.66 20.18 25.68 L13 25.77 Q11 25.8 12.53 27.09 L30.6 42.4" fill="none" stroke="#FF8A2B" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 10, cycles: 2, tone: "none", sfx: "coin"}],
};
