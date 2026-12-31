// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "life-buoy-simple",
  label: "Life buoy simple",
  group: "Beach & sea",
  story: "Thrown to help",
  color: "#FF5263",
  body: "rubber",
  size: 0.8,
  simple: "life-buoy",
  line: `<g data-part="all"><path class="s" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><path class="s lt" d="M31 24 A7 7 0 0 1 24 31 A7 7 0 0 1 17 24 A7 7 0 0 1 24 17 A7 7 0 0 1 31 24 Z"/><path d="M11.3 11.3 19 19 M29 29l7.7 7.7 M36.7 11.3 29 19 M19 29l-7.7 7.7"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><path class="ko i" d="M31 24 A7 7 0 0 1 24 31 A7 7 0 0 1 17 24 A7 7 0 0 1 24 17 A7 7 0 0 1 31 24 Z"/><path class="ko i" d="M11.3 11.3 19 19"/><path class="ko i" d="M29 29l7.7 7.7"/><path class="ko i" d="M36.7 11.3 29 19"/><path class="ko i" d="M19 29l-7.7 7.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z" fill="#FF5263" stroke="#FF5263"/><path d="M31 24 A7 7 0 0 1 24 31 A7 7 0 0 1 17 24 A7 7 0 0 1 24 17 A7 7 0 0 1 31 24 Z" fill="none" stroke="#fff"/><path d="M11.3 11.3 19 19" fill="none" stroke="#fff"/><path d="M29 29l7.7 7.7" fill="none" stroke="#fff"/><path d="M36.7 11.3 29 19" fill="none" stroke="#fff"/><path d="M19 29l-7.7 7.7" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "spin", part: "all", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "whistle"}],
};
