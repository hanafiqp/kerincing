// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shekel-sign-simple",
  label: "Shekel sign simple",
  group: "Currencies",
  story: "Two coins knock together",
  color: "#2FC274",
  body: "ui",
  size: 0.35,
  simple: "shekel-sign",
  line: `<g data-part="sign"><path class="liq" d="M9 40 L9 8.4 L19.47 8.4 Q20 8.4 20.53 8.41 Q21.06 8.43 21.58 8.54 L21.98 8.63 Q22.9 8.82 23.74 9.24 Q24.58 9.65 25.29 10.26 Q26 10.87 26.55 11.63 Q27.09 12.39 27.43 13.27 Q27.77 14.14 27.88 15.07 Q28 16 28 16.94 L28 30 M39 8 L39 39.6 L28.53 39.6 Q28 39.6 27.47 39.59 Q26.94 39.57 26.42 39.46 L26.02 39.37 Q25.1 39.18 24.26 38.76 Q23.42 38.35 22.71 37.74 Q22 37.13 21.45 36.37 Q20.91 35.61 20.57 34.73 Q20.23 33.86 20.12 32.93 Q20 32 20 31.06 L20 18"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M9 40 L9 8.4 L19.47 8.4 Q20 8.4 20.53 8.41 Q21.06 8.43 21.58 8.54 L21.98 8.63 Q22.9 8.82 23.74 9.24 Q24.58 9.65 25.29 10.26 Q26 10.87 26.55 11.63 Q27.09 12.39 27.43 13.27 Q27.77 14.14 27.88 15.07 Q28 16 28 16.94 L28 30"/><path class="i o" d="M39 8 L39 39.6 L28.53 39.6 Q28 39.6 27.47 39.59 Q26.94 39.57 26.42 39.46 L26.02 39.37 Q25.1 39.18 24.26 38.76 Q23.42 38.35 22.71 37.74 Q22 37.13 21.45 36.37 Q20.91 35.61 20.57 34.73 Q20.23 33.86 20.12 32.93 Q20 32 20 31.06 L20 18"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M9 40 L9 8.4 L19.47 8.4 Q20 8.4 20.53 8.41 Q21.06 8.43 21.58 8.54 L21.98 8.63 Q22.9 8.82 23.74 9.24 Q24.58 9.65 25.29 10.26 Q26 10.87 26.55 11.63 Q27.09 12.39 27.43 13.27 Q27.77 14.14 27.88 15.07 Q28 16 28 16.94 L28 30" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M39 8 L39 39.6 L28.53 39.6 Q28 39.6 27.47 39.59 Q26.94 39.57 26.42 39.46 L26.02 39.37 Q25.1 39.18 24.26 38.76 Q23.42 38.35 22.71 37.74 Q22 37.13 21.45 36.37 Q20.91 35.61 20.57 34.73 Q20.23 33.86 20.12 32.93 Q20 32 20 31.06 L20 18" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 8, cycles: 2, tone: "none", sfx: "jingle"}],
};
