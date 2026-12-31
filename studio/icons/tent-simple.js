// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tent-simple",
  label: "Tent simple",
  group: "Travel",
  story: "Opens and shuts",
  color: "#3AA857",
  simple: "tent",
  line: `<path class="s" d="M24 8.5 5.5 40h37Z"/><g data-part="flapL"><path d="M24 25l-8 15"/></g><g data-part="flapR"><path d="M24 25l8 15"/></g>`,
  glyph: `<path class="b" d="M24 8.5 5.5 40h37Z"/><g data-part="flapL"><path class="ko i" d="M24 25l-8 15"/></g><g data-part="flapR"><path class="ko i" d="M24 25l8 15"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M24 8.5 5.5 40h37Z" fill="#3AA857" stroke="#3AA857"/><g data-part="flapL"><path d="M24 25l-8 15" fill="none" stroke="#fff"/></g><g data-part="flapR"><path d="M24 25l8 15" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {flapL: null, flapR: null},
  motion: [{verb: "open", part: "flapL", hinge: [16, 40], angle: -14, hold: 500, material: "soft"}, {verb: "open", part: "flapR", hinge: [32, 40], angle: 14, hold: 500, sfx: "none"}],
};
