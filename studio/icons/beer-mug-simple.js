// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "beer-mug-simple",
  label: "Beer mug simple",
  group: "Restaurant & bar",
  story: "Foam swells twice, bubbles fizz",
  color: "#FFB020",
  simple: "beer-mug",
  line: `<path class="s" d="M8 19 V38 A4 4 0 0 0 12 42 H27 A4 4 0 0 0 31 38 V19"/><g data-part="foam"><path class="s" d="M10 19 A5.4 5.4 0 0 1 9.5 8.5 A7 7 0 0 1 21 7 A5.5 5.5 0 0 1 29 10 A4.6 4.6 0 0 1 29.5 19 Z"/></g><path d="M31 22 H36 A6 6 0 0 1 42 28 V31 A6 6 0 0 1 36 37 H31"/><g data-part="bubbles"><path d="M15.5 27 V34 M23.5 27 V34"/></g>`,
  glyph: `<path class="b" d="M8 19 V38 A4 4 0 0 0 12 42 H27 A4 4 0 0 0 31 38 V19"/><g data-part="foam"><path class="gap b" d="M10 19 A5.4 5.4 0 0 1 9.5 8.5 A7 7 0 0 1 21 7 A5.5 5.5 0 0 1 29 10 A4.6 4.6 0 0 1 29.5 19 Z"/><path class="b" d="M10 19 A5.4 5.4 0 0 1 9.5 8.5 A7 7 0 0 1 21 7 A5.5 5.5 0 0 1 29 10 A4.6 4.6 0 0 1 29.5 19 Z"/></g><path class="i" d="M31 22 H36 A6 6 0 0 1 42 28 V31 A6 6 0 0 1 36 37 H31"/><g data-part="bubbles"><path class="ko i" d="M15.5 27 V34"/><path class="ko i" d="M23.5 27 V34"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 19 V38 A4 4 0 0 0 12 42 H27 A4 4 0 0 0 31 38 V19" fill="#FFB020" stroke="#FFB020"/><g data-part="foam"><path d="M10 19 A5.4 5.4 0 0 1 9.5 8.5 A7 7 0 0 1 21 7 A5.5 5.5 0 0 1 29 10 A4.6 4.6 0 0 1 29.5 19 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M10 19 A5.4 5.4 0 0 1 9.5 8.5 A7 7 0 0 1 21 7 A5.5 5.5 0 0 1 29 10 A4.6 4.6 0 0 1 29.5 19 Z" fill="#FFB020" stroke="#FFB020"/></g><path d="M31 22 H36 A6 6 0 0 1 42 28 V31 A6 6 0 0 1 36 37 H31" fill="none" stroke="#FFB020"/><g data-part="bubbles"><path d="M15.5 27 V34" fill="none" stroke="#fff"/><path d="M23.5 27 V34" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {foam: null, bubbles: null},
  motion: [{verb: "pop", sfx: "bubble", part: "foam", scale: 1.16, beats: 2, gap: 100, origin: "50% 100%"}, {verb: "light", glow: "bubbles", hold: 500, tone: "none"}],
};
