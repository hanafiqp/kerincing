// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bitcoin-sign-simple",
  label: "Bitcoin sign simple",
  group: "Basics",
  story: "Spins up",
  color: "#F7931A",
  body: "ui",
  size: 0.4,
  simple: "bitcoin-sign",
  line: `<g data-part="sign"><path class="liq" d="M12 8.4 L24.14 8.4 Q25 8.4 25.86 8.46 Q26.72 8.52 27.53 8.81 L27.96 8.97 Q29.2 9.42 30.21 10.27 Q31.22 11.11 31.88 12.26 Q32.54 13.4 32.77 14.7 Q33 16 32.77 17.3 Q32.54 18.6 31.88 19.74 Q31.22 20.89 30.21 21.73 Q29.2 22.58 27.96 23.03 Q26.72 23.48 25.4 23.52 L16 23.8 M16 23.8 L26.02 23.8 Q27 23.8 27.98 23.86 Q28.95 23.92 29.87 24.25 L30.23 24.38 Q31.5 24.85 32.54 25.72 Q33.58 26.59 34.25 27.76 Q34.93 28.93 35.16 30.27 Q35.4 31.6 35.16 32.93 Q34.93 34.27 34.25 35.44 Q33.58 36.61 32.54 37.48 Q31.5 38.35 30.23 38.82 Q28.95 39.28 27.6 39.31 L12 39.6 M15.8 9 L15.8 39 M20 3.4 L20 8 M27.4 3.4 L27.4 8 M20 40 L20 44.6 M27.4 40 L27.4 44.6"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M12 8.4 L24.14 8.4 Q25 8.4 25.86 8.46 Q26.72 8.52 27.53 8.81 L27.96 8.97 Q29.2 9.42 30.21 10.27 Q31.22 11.11 31.88 12.26 Q32.54 13.4 32.77 14.7 Q33 16 32.77 17.3 Q32.54 18.6 31.88 19.74 Q31.22 20.89 30.21 21.73 Q29.2 22.58 27.96 23.03 Q26.72 23.48 25.4 23.52 L16 23.8"/><path class="i o" d="M16 23.8 L26.02 23.8 Q27 23.8 27.98 23.86 Q28.95 23.92 29.87 24.25 L30.23 24.38 Q31.5 24.85 32.54 25.72 Q33.58 26.59 34.25 27.76 Q34.93 28.93 35.16 30.27 Q35.4 31.6 35.16 32.93 Q34.93 34.27 34.25 35.44 Q33.58 36.61 32.54 37.48 Q31.5 38.35 30.23 38.82 Q28.95 39.28 27.6 39.31 L12 39.6"/><path class="i o" d="M15.8 9 L15.8 39"/><path class="i o" d="M20 3.4 L20 8"/><path class="i o" d="M27.4 3.4 L27.4 8"/><path class="i o" d="M20 40 L20 44.6"/><path class="i o" d="M27.4 40 L27.4 44.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M12 8.4 L24.14 8.4 Q25 8.4 25.86 8.46 Q26.72 8.52 27.53 8.81 L27.96 8.97 Q29.2 9.42 30.21 10.27 Q31.22 11.11 31.88 12.26 Q32.54 13.4 32.77 14.7 Q33 16 32.77 17.3 Q32.54 18.6 31.88 19.74 Q31.22 20.89 30.21 21.73 Q29.2 22.58 27.96 23.03 Q26.72 23.48 25.4 23.52 L16 23.8" fill="none" stroke="#F7931A" stroke-width="4.8"/><path d="M16 23.8 L26.02 23.8 Q27 23.8 27.98 23.86 Q28.95 23.92 29.87 24.25 L30.23 24.38 Q31.5 24.85 32.54 25.72 Q33.58 26.59 34.25 27.76 Q34.93 28.93 35.16 30.27 Q35.4 31.6 35.16 32.93 Q34.93 34.27 34.25 35.44 Q33.58 36.61 32.54 37.48 Q31.5 38.35 30.23 38.82 Q28.95 39.28 27.6 39.31 L12 39.6" fill="none" stroke="#F7931A" stroke-width="4.8"/><path d="M15.8 9 L15.8 39" fill="none" stroke="#F7931A" stroke-width="4.8"/><path d="M20 3.4 L20 8" fill="none" stroke="#F7931A" stroke-width="4.8"/><path d="M27.4 3.4 L27.4 8" fill="none" stroke="#F7931A" stroke-width="4.8"/><path d="M20 40 L20 44.6" fill="none" stroke="#F7931A" stroke-width="4.8"/><path d="M27.4 40 L27.4 44.6" fill="none" stroke="#F7931A" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "spin", pivot: [24, 24], turns: 1, duration: 700, sfx: "coin", sfxAt: 0}],
};
