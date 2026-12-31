// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "number-stepper-simple",
  label: "Number stepper simple",
  group: "Form controls",
  story: "Plus is pressed and the number jumps",
  color: "#14B8A6",
  body: "ui",
  size: 0.6,
  simple: "number-stepper",
  line: `<path class="s" d="M9.5 8 H38.5 A5 5 0 0 1 43.5 13 V35 A5 5 0 0 1 38.5 40 H9.5 A5 5 0 0 1 4.5 35 V13 A5 5 0 0 1 9.5 8 Z"/><path d="M27.5 8 V40 M27.5 24 H43.5 M32.5 32 H38.5"/><g data-part="plus"><path d="M32.5 16 H38.5 M35.5 13 V19"/></g><g data-part="digit"><path d="M13 19 L17.5 15.5 V32.5"/></g>`,
  glyph: `<path class="b" d="M9.5 8 H38.5 A5 5 0 0 1 43.5 13 V35 A5 5 0 0 1 38.5 40 H9.5 A5 5 0 0 1 4.5 35 V13 A5 5 0 0 1 9.5 8 Z"/><g data-part="plus"><path class="ko i" d="M32.5 16 H38.5"/><path class="ko i" d="M35.5 13 V19"/></g><g data-part="digit"><path class="ko i" d="M13 19 L17.5 15.5 V32.5"/></g><path class="ko i" d="M27.5 8 V40"/><path class="ko i" d="M27.5 24 H43.5"/><path class="ko i" d="M32.5 32 H38.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 8 H38.5 A5 5 0 0 1 43.5 13 V35 A5 5 0 0 1 38.5 40 H9.5 A5 5 0 0 1 4.5 35 V13 A5 5 0 0 1 9.5 8 Z" fill="#14B8A6" stroke="#14B8A6"/><g data-part="plus"><path d="M32.5 16 H38.5" fill="none" stroke="#fff"/><path d="M35.5 13 V19" fill="none" stroke="#fff"/></g><g data-part="digit"><path d="M13 19 L17.5 15.5 V32.5" fill="none" stroke="#fff"/></g><path d="M27.5 8 V40" fill="none" stroke="#fff"/><path d="M27.5 24 H43.5" fill="none" stroke="#fff"/><path d="M32.5 32 H38.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {plus: null, digit: null},
  motion: [{verb: "pop", part: "plus", scale: 1.5, tone: "none", sfx: "stepup"}, {verb: "slide", part: "digit", by: [0, -2], hold: 0, material: "switch", delay: 120, sfx: "none"}],
};
