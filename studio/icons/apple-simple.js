// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "apple-simple",
  label: "Apple simple",
  group: "Food",
  story: "Swings",
  color: "#FF4F4F",
  accent: "#6cc24a",
  simple: "apple",
  line: `<path class="s" d="M24 16.5 C21 14.5 18.5 13.5 15.5 13.5 C9.5 13.5 6 18.5 6 25 C6 34 12 43 18 43 C20.5 43 22 41.7 24 41.7 C26 41.7 27.5 43 30 43 C36 43 42 34 42 25 C42 18.5 38.5 13.5 32.5 13.5 C29.5 13.5 27 14.5 24 16.5 Z"/><g data-part="leaf"><path d="M24 16.5 C24 9.5 27 5.5 33 4.5"/></g>`,
  glyph: `<path class="b" d="M24 16.5 C21 14.5 18.5 13.5 15.5 13.5 C9.5 13.5 6 18.5 6 25 C6 34 12 43 18 43 C20.5 43 22 41.7 24 41.7 C26 41.7 27.5 43 30 43 C36 43 42 34 42 25 C42 18.5 38.5 13.5 32.5 13.5 C29.5 13.5 27 14.5 24 16.5 Z"/><g data-part="leaf"><path class="i" d="M24 16.5 C24 9.5 27 5.5 33 4.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M24 16.5 C21 14.5 18.5 13.5 15.5 13.5 C9.5 13.5 6 18.5 6 25 C6 34 12 43 18 43 C20.5 43 22 41.7 24 41.7 C26 41.7 27.5 43 30 43 C36 43 42 34 42 25 C42 18.5 38.5 13.5 32.5 13.5 C29.5 13.5 27 14.5 24 16.5 Z" fill="#FF4F4F" stroke="#FF4F4F"/><g data-part="leaf"><path d="M24 16.5 C24 9.5 27 5.5 33 4.5" fill="none" stroke="#FF4F4F"/></g></g></svg>`,
  parts: {leaf: null},
  motion: [{verb: "ring", part: "leaf", pivot: [24, 16.5], amp: 16, cycles: 2, tone: "none", sfx: "rustle"}],
};
