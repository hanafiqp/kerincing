// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "moon-simple",
  label: "Moon simple",
  group: "Weather & nature",
  story: "Swings",
  color: "#FFC21A",
  simple: "moon",
  line: `<g data-part="moon"><path class="s" d="M41 27.5A17.5 17.5 0 1 1 20.5 7 14 14 0 0 0 41 27.5Z"/></g>`,
  glyph: `<g data-part="moon"><path class="b" d="M41 27.5A17.5 17.5 0 1 1 20.5 7 14 14 0 0 0 41 27.5Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="moon"><path d="M41 27.5A17.5 17.5 0 1 1 20.5 7 14 14 0 0 0 41 27.5Z" fill="#FFC21A" stroke="#FFC21A"/></g></g></svg>`,
  parts: {moon: null},
  motion: [{verb: "ring", part: "moon", pivot: [23.5, 24.5], amp: 12, cycles: 2, tone: "none", sfx: "sparkle"}],
};
