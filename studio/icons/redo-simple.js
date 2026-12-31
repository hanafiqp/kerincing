// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "redo-simple",
  label: "Redo simple",
  group: "Arrows & navigation",
  story: "Hook arrow whirls forward, clockwise",
  color: "#14B8A6",
  simple: "redo",
  line: `<g data-part="hook"><path class="liq" d="M33.7 38 L22.45 37.98 Q20.36 37.97 18.3 37.6 L17.65 37.49 Q16.25 37.24 14.98 36.58 L14.89 36.53 Q13.72 35.92 12.74 35.03 Q11.76 34.14 11.03 33.06 Q10.29 31.98 9.86 30.75 L9.82 30.64 Q9.34 29.3 9.24 27.88 L9.23 27.77 Q9.12 26.24 9.46 24.74 L9.51 24.53 Q9.84 23.04 10.59 21.7 Q11.34 20.37 12.44 19.31 L12.85 18.92 Q13.72 18.08 14.77 17.5 Q15.83 16.92 16.99 16.6 L17.09 16.57 Q18.35 16.22 19.66 16.19 L41.11 15.68 M32.43 25.79 L41.11 15.68 L31.96 6"/></g>`,
  glyph: `<g data-part="hook"><path class="i o" d="M33.7 38 L22.45 37.98 Q20.36 37.97 18.3 37.6 L17.65 37.49 Q16.25 37.24 14.98 36.58 L14.89 36.53 Q13.72 35.92 12.74 35.03 Q11.76 34.14 11.03 33.06 Q10.29 31.98 9.86 30.75 L9.82 30.64 Q9.34 29.3 9.24 27.88 L9.23 27.77 Q9.12 26.24 9.46 24.74 L9.51 24.53 Q9.84 23.04 10.59 21.7 Q11.34 20.37 12.44 19.31 L12.85 18.92 Q13.72 18.08 14.77 17.5 Q15.83 16.92 16.99 16.6 L17.09 16.57 Q18.35 16.22 19.66 16.19 L41.11 15.68"/><path class="i o" d="M32.43 25.79 L41.11 15.68 L31.96 6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hook"><path d="M33.7 38 L22.45 37.98 Q20.36 37.97 18.3 37.6 L17.65 37.49 Q16.25 37.24 14.98 36.58 L14.89 36.53 Q13.72 35.92 12.74 35.03 Q11.76 34.14 11.03 33.06 Q10.29 31.98 9.86 30.75 L9.82 30.64 Q9.34 29.3 9.24 27.88 L9.23 27.77 Q9.12 26.24 9.46 24.74 L9.51 24.53 Q9.84 23.04 10.59 21.7 Q11.34 20.37 12.44 19.31 L12.85 18.92 Q13.72 18.08 14.77 17.5 Q15.83 16.92 16.99 16.6 L17.09 16.57 Q18.35 16.22 19.66 16.19 L41.11 15.68" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M32.43 25.79 L41.11 15.68 L31.96 6" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {hook: null},
  motion: [{verb: "spin", part: "hook", pivot: [24.5, 23], turns: 1, dir: 1, duration: 700, sound: "whoosh", sfx: "loop"}],
};
