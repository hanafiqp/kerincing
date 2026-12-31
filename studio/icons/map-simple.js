// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-simple",
  label: "Map simple",
  group: "Travel",
  story: "Folds and springs back",
  color: "#F6A24A",
  simple: "map",
  line: `<path class="s" d="M30.5 12 L17.5 7 L6 12 V41 L17.5 36 L30.5 41"/><g data-part="flap"><path class="s" d="M30.5 12 L42 7 V36 L30.5 41 Z"/></g><path d="M17.5 7 V36"/>`,
  glyph: `<path class="b" d="M30.5 12 L17.5 7 L6 12 V41 L17.5 36 L30.5 41"/><g data-part="flap"><path class="gap b" d="M30.5 12 L42 7 V36 L30.5 41 Z"/><path class="b" d="M30.5 12 L42 7 V36 L30.5 41 Z"/></g><path class="ko i" d="M17.5 7 V36"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M30.5 12 L17.5 7 L6 12 V41 L17.5 36 L30.5 41" fill="#F6A24A" stroke="#F6A24A"/><g data-part="flap"><path d="M30.5 12 L42 7 V36 L30.5 41 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M30.5 12 L42 7 V36 L30.5 41 Z" fill="#F6A24A" stroke="#F6A24A"/></g><path d="M17.5 7 V36" fill="none" stroke="#fff"/></g></svg>`,
  parts: {flap: null},
  motion: [{verb: "open", part: "flap", hinge: [30.5, 24], mode: "fold", axis: "x", fold: 0.55, hold: 420, material: "paper"}],
};
