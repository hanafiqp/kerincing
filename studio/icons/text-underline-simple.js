// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "text-underline-simple",
  label: "Underline simple",
  group: "Text format",
  story: "A line draws itself under the U",
  color: "#E0457B",
  body: "ui",
  size: 0.8,
  simple: "text-underline",
  line: `<g data-part="letter"><path class="liq" d="M33.75 5.3 L33.73 17.9 Q33.73 19.6 33.33 21.26 L33.26 21.55 Q32.93 22.92 32.18 24.11 Q31.44 25.3 30.39 26.23 Q29.33 27.16 28.06 27.75 Q26.78 28.34 25.39 28.55 Q24 28.75 22.61 28.55 Q21.22 28.34 19.94 27.75 Q18.67 27.16 17.61 26.23 Q16.56 25.3 15.82 24.11 Q15.07 22.92 14.74 21.55 L14.67 21.26 Q14.27 19.6 14.27 17.9 L14.25 5.3"/></g><g data-part="bar"><path class="liq" d="M40.7 40.5 L7.3 40.5"/></g>`,
  glyph: `<g data-part="letter"><path class="i o" d="M33.75 5.3 L33.73 17.9 Q33.73 19.6 33.33 21.26 L33.26 21.55 Q32.93 22.92 32.18 24.11 Q31.44 25.3 30.39 26.23 Q29.33 27.16 28.06 27.75 Q26.78 28.34 25.39 28.55 Q24 28.75 22.61 28.55 Q21.22 28.34 19.94 27.75 Q18.67 27.16 17.61 26.23 Q16.56 25.3 15.82 24.11 Q15.07 22.92 14.74 21.55 L14.67 21.26 Q14.27 19.6 14.27 17.9 L14.25 5.3"/></g><g data-part="bar"><path class="i o" d="M40.7 40.5 L7.3 40.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="letter"><path d="M33.75 5.3 L33.73 17.9 Q33.73 19.6 33.33 21.26 L33.26 21.55 Q32.93 22.92 32.18 24.11 Q31.44 25.3 30.39 26.23 Q29.33 27.16 28.06 27.75 Q26.78 28.34 25.39 28.55 Q24 28.75 22.61 28.55 Q21.22 28.34 19.94 27.75 Q18.67 27.16 17.61 26.23 Q16.56 25.3 15.82 24.11 Q15.07 22.92 14.74 21.55 L14.67 21.26 Q14.27 19.6 14.27 17.9 L14.25 5.3" fill="none" stroke="#E0457B" stroke-width="4.8"/></g><g data-part="bar"><path d="M40.7 40.5 L7.3 40.5" fill="none" stroke="#E0457B" stroke-width="4.8"/></g></g></svg>`,
  parts: {letter: null, bar: null},
  motion: [{verb: "open", part: "bar", hinge: [6, 40.5], mode: "fold", axis: "x", fold: 0.18, hold: 120, sfx: "write", sfxAt: 340}, {verb: "press", part: "letter", depth: 1.8, delay: 440, sfx: "none"}],
};
