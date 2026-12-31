// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "function-sign-simple",
  label: "Function sign simple",
  group: "Math",
  story: "Input in, output out",
  color: "#16B8C4",
  body: "ui",
  size: 0.6,
  simple: "function-sign",
  line: `<g data-part="sign"><path class="liq" d="M34 8.6 L33.8 8.07 Q33.6 7.54 33.16 7.18 L32.76 6.85 Q31.92 6.16 30.9 5.81 Q29.87 5.46 28.79 5.5 Q27.7 5.54 26.7 5.96 Q25.7 6.39 24.92 7.14 Q24.14 7.89 23.67 8.87 Q23.2 9.85 23.03 10.92 L18.6 38 L18.91 38.04 L18.51 39.1 Q18.11 40.15 17.34 40.98 Q16.58 41.81 15.57 42.3 Q14.55 42.8 13.43 42.88 Q12.3 42.96 11.23 42.62 Q10.15 42.28 9.28 41.57 L8.4 40.86 M12 21.4 L32 21.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M34 8.6 L33.8 8.07 Q33.6 7.54 33.16 7.18 L32.76 6.85 Q31.92 6.16 30.9 5.81 Q29.87 5.46 28.79 5.5 Q27.7 5.54 26.7 5.96 Q25.7 6.39 24.92 7.14 Q24.14 7.89 23.67 8.87 Q23.2 9.85 23.03 10.92 L18.6 38 L18.91 38.04 L18.51 39.1 Q18.11 40.15 17.34 40.98 Q16.58 41.81 15.57 42.3 Q14.55 42.8 13.43 42.88 Q12.3 42.96 11.23 42.62 Q10.15 42.28 9.28 41.57 L8.4 40.86"/><path class="i o" d="M12 21.4 L32 21.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M34 8.6 L33.8 8.07 Q33.6 7.54 33.16 7.18 L32.76 6.85 Q31.92 6.16 30.9 5.81 Q29.87 5.46 28.79 5.5 Q27.7 5.54 26.7 5.96 Q25.7 6.39 24.92 7.14 Q24.14 7.89 23.67 8.87 Q23.2 9.85 23.03 10.92 L18.6 38 L18.91 38.04 L18.51 39.1 Q18.11 40.15 17.34 40.98 Q16.58 41.81 15.57 42.3 Q14.55 42.8 13.43 42.88 Q12.3 42.96 11.23 42.62 Q10.15 42.28 9.28 41.57 L8.4 40.86" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M12 21.4 L32 21.4" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [3.4, 0], hold: 40, sfx: "ping"}],
};
