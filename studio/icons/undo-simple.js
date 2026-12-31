// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "undo-simple",
  label: "Undo simple",
  group: "Arrows & navigation",
  story: "Hook arrow whirls back, counter-clockwise",
  color: "#FF6B5B",
  simple: "undo",
  line: `<g data-part="hook"><path class="liq" d="M6.89 15.68 L28.34 16.19 Q29.65 16.22 30.91 16.57 L31.01 16.6 Q32.17 16.92 33.23 17.5 Q34.28 18.08 35.15 18.92 L35.56 19.31 Q36.66 20.37 37.41 21.7 Q38.16 23.04 38.49 24.53 L38.54 24.74 Q38.88 26.24 38.77 27.77 L38.76 27.88 Q38.66 29.3 38.18 30.64 L38.14 30.75 Q37.71 31.98 36.97 33.06 Q36.24 34.14 35.27 35.02 Q34.28 35.92 33.11 36.53 L33.02 36.58 Q31.75 37.24 30.35 37.49 L29.7 37.6 Q27.64 37.97 25.55 37.98 L14.3 38 M16.04 6 L6.89 15.68 L15.57 25.79"/></g>`,
  glyph: `<g data-part="hook"><path class="i o" d="M6.89 15.68 L28.34 16.19 Q29.65 16.22 30.91 16.57 L31.01 16.6 Q32.17 16.92 33.23 17.5 Q34.28 18.08 35.15 18.92 L35.56 19.31 Q36.66 20.37 37.41 21.7 Q38.16 23.04 38.49 24.53 L38.54 24.74 Q38.88 26.24 38.77 27.77 L38.76 27.88 Q38.66 29.3 38.18 30.64 L38.14 30.75 Q37.71 31.98 36.97 33.06 Q36.24 34.14 35.27 35.02 Q34.28 35.92 33.11 36.53 L33.02 36.58 Q31.75 37.24 30.35 37.49 L29.7 37.6 Q27.64 37.97 25.55 37.98 L14.3 38"/><path class="i o" d="M16.04 6 L6.89 15.68 L15.57 25.79"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hook"><path d="M6.89 15.68 L28.34 16.19 Q29.65 16.22 30.91 16.57 L31.01 16.6 Q32.17 16.92 33.23 17.5 Q34.28 18.08 35.15 18.92 L35.56 19.31 Q36.66 20.37 37.41 21.7 Q38.16 23.04 38.49 24.53 L38.54 24.74 Q38.88 26.24 38.77 27.77 L38.76 27.88 Q38.66 29.3 38.18 30.64 L38.14 30.75 Q37.71 31.98 36.97 33.06 Q36.24 34.14 35.27 35.02 Q34.28 35.92 33.11 36.53 L33.02 36.58 Q31.75 37.24 30.35 37.49 L29.7 37.6 Q27.64 37.97 25.55 37.98 L14.3 38" fill="none" stroke="#FF6B5B" stroke-width="4.8"/><path d="M16.04 6 L6.89 15.68 L15.57 25.79" fill="none" stroke="#FF6B5B" stroke-width="4.8"/></g></g></svg>`,
  parts: {hook: null},
  motion: [{verb: "spin", part: "hook", pivot: [23.5, 23], turns: 1, dir: -1, duration: 700, sound: "whoosh", sfx: "loop"}],
};
