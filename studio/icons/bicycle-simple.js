// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bicycle-simple",
  label: "Bicycle simple",
  group: "Transport",
  story: "Opens and shuts",
  color: "#E14FA8",
  body: "metal",
  size: 1.2,
  simple: "bicycle",
  line: `<g data-part="bike"><path class="s" d="M11.5 31.5 19 18.5h12.5l-7 13Z"/><path d="M19 31.5 A7.5 7.5 0 0 1 11.5 39 A7.5 7.5 0 0 1 4 31.5 A7.5 7.5 0 0 1 11.5 24 A7.5 7.5 0 0 1 19 31.5 Z"/><path d="M44 31.5 A7.5 7.5 0 0 1 36.5 39 A7.5 7.5 0 0 1 29 31.5 A7.5 7.5 0 0 1 36.5 24 A7.5 7.5 0 0 1 44 31.5 Z"/><path d="M36.5 31.5 30.5 12h5 M19 18.5l-1.5-5.5 M14 13h7"/></g>`,
  glyph: `<g data-part="bike"><path class="b" d="M11.5 31.5 19 18.5h12.5l-7 13Z"/><path class="i" d="M19 31.5 A7.5 7.5 0 0 1 11.5 39 A7.5 7.5 0 0 1 4 31.5 A7.5 7.5 0 0 1 11.5 24 A7.5 7.5 0 0 1 19 31.5 Z"/><path class="i" d="M44 31.5 A7.5 7.5 0 0 1 36.5 39 A7.5 7.5 0 0 1 29 31.5 A7.5 7.5 0 0 1 36.5 24 A7.5 7.5 0 0 1 44 31.5 Z"/><path class="i" d="M36.5 31.5 30.5 12h5"/><path class="i" d="M19 18.5l-1.5-5.5"/><path class="i" d="M14 13h7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bike"><path d="M11.5 31.5 19 18.5h12.5l-7 13Z" fill="#E14FA8" stroke="#E14FA8"/><path d="M19 31.5 A7.5 7.5 0 0 1 11.5 39 A7.5 7.5 0 0 1 4 31.5 A7.5 7.5 0 0 1 11.5 24 A7.5 7.5 0 0 1 19 31.5 Z" fill="none" stroke="#E14FA8"/><path d="M44 31.5 A7.5 7.5 0 0 1 36.5 39 A7.5 7.5 0 0 1 29 31.5 A7.5 7.5 0 0 1 36.5 24 A7.5 7.5 0 0 1 44 31.5 Z" fill="none" stroke="#E14FA8"/><path d="M36.5 31.5 30.5 12h5" fill="none" stroke="#E14FA8"/><path d="M19 18.5l-1.5-5.5" fill="none" stroke="#E14FA8"/><path d="M14 13h7" fill="none" stroke="#E14FA8"/></g></g></svg>`,
  parts: {bike: null},
  motion: [{verb: "open", part: "bike", hinge: [11.5, 39], angle: -13, hold: 260, sfx: "bike-bell"}],
};
