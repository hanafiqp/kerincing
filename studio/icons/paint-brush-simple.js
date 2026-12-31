// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "paint-brush-simple",
  label: "Paint brush simple",
  group: "Editing & text",
  story: "Sways",
  color: "#F25C54",
  accent: "#FFC93C",
  simple: "paint-brush",
  line: `<g data-part="brush"><path class="s" d="M18 25.3 C12.5 25 9.5 28.5 9.5 33 C9.5 37 8 39 5.5 40.5 C9 43 14 43 17 42.3 C21.5 41.2 24 36.5 22.8 30.3 C22 27.3 20.5 25.5 18 25.3 Z"/><path d="M18 25.3 L35.5 7 A4 4 0 0 1 41.2 12.7 L22.8 30.3"/></g>`,
  glyph: `<g data-part="brush"><path class="b" d="M18 25.3 C12.5 25 9.5 28.5 9.5 33 C9.5 37 8 39 5.5 40.5 C9 43 14 43 17 42.3 C21.5 41.2 24 36.5 22.8 30.3 C22 27.3 20.5 25.5 18 25.3 Z"/><path class="i" d="M18 25.3 L35.5 7 A4 4 0 0 1 41.2 12.7 L22.8 30.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="brush"><path d="M18 25.3 C12.5 25 9.5 28.5 9.5 33 C9.5 37 8 39 5.5 40.5 C9 43 14 43 17 42.3 C21.5 41.2 24 36.5 22.8 30.3 C22 27.3 20.5 25.5 18 25.3 Z" fill="#F25C54" stroke="#F25C54"/><path d="M18 25.3 L35.5 7 A4 4 0 0 1 41.2 12.7 L22.8 30.3" fill="none" stroke="#F25C54"/></g></g></svg>`,
  parts: {brush: null},
  motion: [{verb: "ring", part: "brush", pivot: [39, 9], style: "swing", amp: 7, cycles: 2, tone: "none", sfx: "swoosh"}],
};
