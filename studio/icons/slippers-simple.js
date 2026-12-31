// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "slippers-simple",
  label: "Slippers simple",
  group: "Spa & wellness",
  story: "Slippers shuffle: step, step",
  color: "#43C59E",
  simple: "slippers",
  line: `<g data-part="left"><path class="s" d="M12.8 4.5 C17.5 4.5 20.3 8.5 20.3 15 C20.3 21 19.3 24 19.3 31 C19.3 39 17 43.5 12.8 43.5 C8.6 43.5 6.3 39 6.3 31 C6.3 24 5.3 21 5.3 15 C5.3 8.5 8.1 4.5 12.8 4.5 Z"/><path d="M5.8 22.5 C9.5 18.8 16.1 18.8 19.8 22.5"/></g><g data-part="right"><path class="s" d="M35.2 4.5 C39.9 4.5 42.7 8.5 42.7 15 C42.7 21 41.7 24 41.7 31 C41.7 39 39.4 43.5 35.2 43.5 C31 43.5 28.7 39 28.7 31 C28.7 24 27.7 21 27.7 15 C27.7 8.5 30.5 4.5 35.2 4.5 Z"/><path d="M28.2 22.5 C31.9 18.8 38.5 18.8 42.2 22.5"/></g>`,
  glyph: `<g data-part="left"><path class="b" d="M12.8 4.5 C17.5 4.5 20.3 8.5 20.3 15 C20.3 21 19.3 24 19.3 31 C19.3 39 17 43.5 12.8 43.5 C8.6 43.5 6.3 39 6.3 31 C6.3 24 5.3 21 5.3 15 C5.3 8.5 8.1 4.5 12.8 4.5 Z"/><path class="ko i" d="M5.8 22.5 C9.5 18.8 16.1 18.8 19.8 22.5"/></g><g data-part="right"><path class="b" d="M35.2 4.5 C39.9 4.5 42.7 8.5 42.7 15 C42.7 21 41.7 24 41.7 31 C41.7 39 39.4 43.5 35.2 43.5 C31 43.5 28.7 39 28.7 31 C28.7 24 27.7 21 27.7 15 C27.7 8.5 30.5 4.5 35.2 4.5 Z"/><path class="ko i" d="M28.2 22.5 C31.9 18.8 38.5 18.8 42.2 22.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="left"><path d="M12.8 4.5 C17.5 4.5 20.3 8.5 20.3 15 C20.3 21 19.3 24 19.3 31 C19.3 39 17 43.5 12.8 43.5 C8.6 43.5 6.3 39 6.3 31 C6.3 24 5.3 21 5.3 15 C5.3 8.5 8.1 4.5 12.8 4.5 Z" fill="#43C59E" stroke="#43C59E"/><path d="M5.8 22.5 C9.5 18.8 16.1 18.8 19.8 22.5" fill="none" stroke="#fff"/></g><g data-part="right"><path d="M35.2 4.5 C39.9 4.5 42.7 8.5 42.7 15 C42.7 21 41.7 24 41.7 31 C41.7 39 39.4 43.5 35.2 43.5 C31 43.5 28.7 39 28.7 31 C28.7 24 27.7 21 27.7 15 C27.7 8.5 30.5 4.5 35.2 4.5 Z" fill="#43C59E" stroke="#43C59E"/><path d="M28.2 22.5 C31.9 18.8 38.5 18.8 42.2 22.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {left: null, right: null},
  motion: [{verb: "slide", part: "left", by: [0, -3], hold: 120, material: "drawer"}, {verb: "slide", part: "right", by: [0, -3], hold: 120, material: "drawer", delay: 380}],
};
