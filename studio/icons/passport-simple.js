// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "passport-simple",
  label: "Passport simple",
  group: "Front desk",
  story: "Cover opens to the photo page",
  color: "#D9456E",
  simple: "passport",
  line: `<g data-part="cover"><path class="s" d="M14 5.5 H34 A5 5 0 0 1 39 10.5 V37.5 A5 5 0 0 1 34 42.5 H14 A5 5 0 0 1 9 37.5 V10.5 A5 5 0 0 1 14 5.5 Z"/><path class="s lt" d="M30.5 20 A6.5 6.5 0 0 1 24 26.5 A6.5 6.5 0 0 1 17.5 20 A6.5 6.5 0 0 1 24 13.5 A6.5 6.5 0 0 1 30.5 20 Z"/><path d="M18 34.5 H30"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M14 5.5 H34 A5 5 0 0 1 39 10.5 V37.5 A5 5 0 0 1 34 42.5 H14 A5 5 0 0 1 9 37.5 V10.5 A5 5 0 0 1 14 5.5 Z"/><path class="ko i" d="M30.5 20 A6.5 6.5 0 0 1 24 26.5 A6.5 6.5 0 0 1 17.5 20 A6.5 6.5 0 0 1 24 13.5 A6.5 6.5 0 0 1 30.5 20 Z"/><path class="ko i" d="M18 34.5 H30"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M14 5.5 H34 A5 5 0 0 1 39 10.5 V37.5 A5 5 0 0 1 34 42.5 H14 A5 5 0 0 1 9 37.5 V10.5 A5 5 0 0 1 14 5.5 Z" fill="#D9456E" stroke="#D9456E"/><path d="M30.5 20 A6.5 6.5 0 0 1 24 26.5 A6.5 6.5 0 0 1 17.5 20 A6.5 6.5 0 0 1 24 13.5 A6.5 6.5 0 0 1 30.5 20 Z" fill="none" stroke="#fff"/><path d="M18 34.5 H30" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cover: null},
  motion: [{verb: "open", part: "cover", hinge: [9, 24], mode: "fold", axis: "x", fold: 0.72, hold: 420, material: "soft"}],
};
