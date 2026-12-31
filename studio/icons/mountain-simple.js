// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mountain-simple",
  label: "Mountain simple",
  group: "Weather & nature",
  story: "Folds and springs back",
  color: "#5B7CFA",
  simple: "mountain",
  line: `<g data-part="peaks"><path class="s" d="M4.5 39.5 18 10.5l8 16.5 5-7.5 12.5 20Z"/></g>`,
  glyph: `<g data-part="peaks"><path class="b" d="M4.5 39.5 18 10.5l8 16.5 5-7.5 12.5 20Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="peaks"><path d="M4.5 39.5 18 10.5l8 16.5 5-7.5 12.5 20Z" fill="#5B7CFA" stroke="#5B7CFA"/></g></g></svg>`,
  parts: {peaks: null},
  motion: [{verb: "open", part: "peaks", hinge: [24, 39.5], mode: "fold", fold: 0.6, hold: 60, sfx: "swoosh"}],
};
