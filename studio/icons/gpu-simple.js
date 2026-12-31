// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gpu-simple",
  label: "GPU simple",
  group: "AI & hardware",
  story: "Both fans spin up on the card",
  color: "#7AC943",
  accent: "#F2B33D",
  body: "plastic",
  size: 1.1,
  simple: "gpu",
  line: `<path class="s" d="M9.5 8 H38.5 A5 5 0 0 1 43.5 13 V29 A5 5 0 0 1 38.5 34 H9.5 A5 5 0 0 1 4.5 29 V13 A5 5 0 0 1 9.5 8 Z"/><g data-part="fanA"><path class="s lt" d="M20.8 21 A5.8 5.8 0 0 1 15 26.8 A5.8 5.8 0 0 1 9.2 21 A5.8 5.8 0 0 1 15 15.2 A5.8 5.8 0 0 1 20.8 21 Z"/><path d="M15 15.2 V21"/></g><g data-part="fanB"><path class="s lt" d="M38.8 21 A5.8 5.8 0 0 1 33 26.8 A5.8 5.8 0 0 1 27.2 21 A5.8 5.8 0 0 1 33 15.2 A5.8 5.8 0 0 1 38.8 21 Z"/><path d="M33 26.8 V21"/></g><path d="M11 41.5 H27"/>`,
  glyph: `<path class="b" d="M9.5 8 H38.5 A5 5 0 0 1 43.5 13 V29 A5 5 0 0 1 38.5 34 H9.5 A5 5 0 0 1 4.5 29 V13 A5 5 0 0 1 9.5 8 Z"/><path class="i" d="M11 41.5 H27"/><g data-part="fanA"><path class="ko i" d="M20.8 21 A5.8 5.8 0 0 1 15 26.8 A5.8 5.8 0 0 1 9.2 21 A5.8 5.8 0 0 1 15 15.2 A5.8 5.8 0 0 1 20.8 21 Z"/><path class="ko i" d="M15 15.2 V21"/></g><g data-part="fanB"><path class="ko i" d="M38.8 21 A5.8 5.8 0 0 1 33 26.8 A5.8 5.8 0 0 1 27.2 21 A5.8 5.8 0 0 1 33 15.2 A5.8 5.8 0 0 1 38.8 21 Z"/><path class="ko i" d="M33 26.8 V21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 8 H38.5 A5 5 0 0 1 43.5 13 V29 A5 5 0 0 1 38.5 34 H9.5 A5 5 0 0 1 4.5 29 V13 A5 5 0 0 1 9.5 8 Z" fill="#7AC943" stroke="#7AC943"/><path d="M11 41.5 H27" fill="none" stroke="#7AC943"/><g data-part="fanA"><path d="M20.8 21 A5.8 5.8 0 0 1 15 26.8 A5.8 5.8 0 0 1 9.2 21 A5.8 5.8 0 0 1 15 15.2 A5.8 5.8 0 0 1 20.8 21 Z" fill="none" stroke="#fff"/><path d="M15 15.2 V21" fill="none" stroke="#fff"/></g><g data-part="fanB"><path d="M38.8 21 A5.8 5.8 0 0 1 33 26.8 A5.8 5.8 0 0 1 27.2 21 A5.8 5.8 0 0 1 33 15.2 A5.8 5.8 0 0 1 38.8 21 Z" fill="none" stroke="#fff"/><path d="M33 26.8 V21" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {fanA: null, fanB: null},
  motion: [{verb: "spin", part: "fanA", pivot: [15, 21], turns: 2, duration: 900, sfx: "wind"}, {verb: "spin", part: "fanB", pivot: [33, 21], turns: 2, duration: 900, tone: "none"}],
};
