// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "crown-simple",
  label: "Crown simple",
  group: "Tales & fantasy",
  story: "Set on the head",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "crown",
  line: `<g data-part="all"><path class="s" d="M7 15l5 20h24l5-20-9.5 8L24 9l-7.5 14Z"/><path d="M13 42h22"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M7 15l5 20h24l5-20-9.5 8L24 9l-7.5 14Z"/><path class="i" d="M13 42h22"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M7 15l5 20h24l5-20-9.5 8L24 9l-7.5 14Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M13 42h22" fill="none" stroke="#FFBE2E"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "brass"}],
};
