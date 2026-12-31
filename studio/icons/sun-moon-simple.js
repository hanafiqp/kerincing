// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sun-moon-simple",
  label: "Sun moon simple",
  group: "Weather",
  story: "Day turns into night",
  color: "#6C7BFF",
  body: "ui",
  size: 0.9,
  simple: "sun-moon",
  line: `<g data-part="all"><g data-part="moon"><path class="s ac" d="M24 6.5a17.5 17.5 0 0 1 0 35Z"/></g><g data-part="sun"><path class="liq" d="M41.5 24 A17.5 17.5 0 0 1 24 41.5 A17.5 17.5 0 0 1 6.5 24 A17.5 17.5 0 0 1 24 6.5 A17.5 17.5 0 0 1 41.5 24 Z"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="sun"><path class="i" d="M41.5 24 A17.5 17.5 0 0 1 24 41.5 A17.5 17.5 0 0 1 6.5 24 A17.5 17.5 0 0 1 24 6.5 A17.5 17.5 0 0 1 41.5 24 Z"/></g><g data-part="moon"><path class="b" d="M24 6.5a17.5 17.5 0 0 1 0 35Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="sun"><path d="M41.5 24 A17.5 17.5 0 0 1 24 41.5 A17.5 17.5 0 0 1 6.5 24 A17.5 17.5 0 0 1 24 6.5 A17.5 17.5 0 0 1 41.5 24 Z" fill="none" stroke="#6C7BFF"/></g><g data-part="moon"><path d="M24 6.5a17.5 17.5 0 0 1 0 35Z" fill="#6C7BFF" stroke="#6C7BFF"/></g></g></g></svg>`,
  parts: {all: null, moon: "all", sun: "all"},
  motion: [{verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 900, sfx: "whistle"}],
};
