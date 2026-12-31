// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flower-simple",
  label: "Flower simple",
  group: "Weather & nature",
  story: "Flower sways, its head nods along",
  color: "#FF6FA5",
  simple: "flower",
  line: `<g data-part="plant"><g data-part="head"><path class="s" d="M19.30 12.33 A5.5 5.5 0 1 1 28.70 12.33 A5.5 5.5 0 1 1 31.61 21.27 A5.5 5.5 0 1 1 24.00 26.80 A5.5 5.5 0 1 1 16.39 21.27 A5.5 5.5 0 1 1 19.30 12.33 Z"/><circle class="pt" cx="24" cy="18.8" r="2.4"/></g><path d="M24 27 V43.5 M24 43 C25 39.5 28 37.7 34 37.7"/></g>`,
  glyph: `<g data-part="plant"><g data-part="head"><path class="b" d="M19.30 12.33 A5.5 5.5 0 1 1 28.70 12.33 A5.5 5.5 0 1 1 31.61 21.27 A5.5 5.5 0 1 1 24.00 26.80 A5.5 5.5 0 1 1 16.39 21.27 A5.5 5.5 0 1 1 19.30 12.33 Z"/><circle class="ko pt" cx="24" cy="18.8" r="2.4"/></g><path class="i" d="M24 27 V43.5"/><path class="i" d="M24 43 C25 39.5 28 37.7 34 37.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="plant"><g data-part="head"><path d="M19.30 12.33 A5.5 5.5 0 1 1 28.70 12.33 A5.5 5.5 0 1 1 31.61 21.27 A5.5 5.5 0 1 1 24.00 26.80 A5.5 5.5 0 1 1 16.39 21.27 A5.5 5.5 0 1 1 19.30 12.33 Z" fill="#FF6FA5" stroke="#FF6FA5"/><circle cx="24" cy="18.8" r="2.4" fill="#fff"/></g><path d="M24 27 V43.5" fill="none" stroke="#FF6FA5"/><path d="M24 43 C25 39.5 28 37.7 34 37.7" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {plant: null, head: "plant"},
  motion: [{verb: "ring", sfx: "rustle", part: "plant", pivot: [24, 44], amp: 6, cycles: 3, tone: "none", lag: {part: "head", pivot: [24, 26], amp: 11}}],
};
