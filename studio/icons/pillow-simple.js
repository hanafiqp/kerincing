// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pillow-simple",
  label: "Pillow simple",
  group: "Housekeeping",
  story: "Pillow squishes, puffs up, mint hops",
  color: "#9775FA",
  simple: "pillow",
  line: `<g data-part="pillow"><g data-part="puff"><path class="s" d="M5 11.5 C5 9 8 9 11 10 C19 8.6 29 8.6 37 10 C40 9 43 9 43 11.5 C43 14 41.6 16 42 18.5 C42.6 22 42.6 26 42 29.5 C41.6 32 43 34 43 36.5 C43 39 40 39 37 38 C29 39.4 19 39.4 11 38 C8 39 5 39 5 36.5 C5 34 6.4 32 6 29.5 C5.4 26 5.4 22 6 18.5 C6.4 16 5 14 5 11.5 Z"/><path d="M35 17.5 C32.5 18.5 30.5 20.5 29.5 23 M13 30.5 C15.5 29.5 17.5 27.5 18.5 25"/></g></g>`,
  glyph: `<g data-part="pillow"><g data-part="puff"><path class="b" d="M5 11.5 C5 9 8 9 11 10 C19 8.6 29 8.6 37 10 C40 9 43 9 43 11.5 C43 14 41.6 16 42 18.5 C42.6 22 42.6 26 42 29.5 C41.6 32 43 34 43 36.5 C43 39 40 39 37 38 C29 39.4 19 39.4 11 38 C8 39 5 39 5 36.5 C5 34 6.4 32 6 29.5 C5.4 26 5.4 22 6 18.5 C6.4 16 5 14 5 11.5 Z"/><path class="ko i" d="M35 17.5 C32.5 18.5 30.5 20.5 29.5 23"/><path class="ko i" d="M13 30.5 C15.5 29.5 17.5 27.5 18.5 25"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pillow"><g data-part="puff"><path d="M5 11.5 C5 9 8 9 11 10 C19 8.6 29 8.6 37 10 C40 9 43 9 43 11.5 C43 14 41.6 16 42 18.5 C42.6 22 42.6 26 42 29.5 C41.6 32 43 34 43 36.5 C43 39 40 39 37 38 C29 39.4 19 39.4 11 38 C8 39 5 39 5 36.5 C5 34 6.4 32 6 29.5 C5.4 26 5.4 22 6 18.5 C6.4 16 5 14 5 11.5 Z" fill="#9775FA" stroke="#9775FA"/><path d="M35 17.5 C32.5 18.5 30.5 20.5 29.5 23" fill="none" stroke="#fff"/><path d="M13 30.5 C15.5 29.5 17.5 27.5 18.5 25" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {pillow: null, puff: "pillow"},
  motion: [{verb: "press", part: "puff", depth: 2.2, squash: "pillow", hold: 120}],
};
