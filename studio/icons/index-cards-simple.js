// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "index-cards-simple",
  label: "Index cards simple",
  group: "Desk & paper",
  story: "Flip to the next",
  color: "#FFBE2E",
  accent: "#FF5C93",
  body: "paper",
  size: 0.2,
  simple: "index-cards",
  line: `<g data-part="card"><path class="s" d="M10 15.5 H38 A5 5 0 0 1 43 20.5 V37.5 A5 5 0 0 1 38 42.5 H10 A5 5 0 0 1 5 37.5 V20.5 A5 5 0 0 1 10 15.5 Z"/><path d="M5 25 H43 M13 33.5 H26"/></g><g data-part="back"><path d="M10.5 7.5 H37.5"/></g>`,
  glyph: `<g data-part="card"><path class="b" d="M10 15.5 H38 A5 5 0 0 1 43 20.5 V37.5 A5 5 0 0 1 38 42.5 H10 A5 5 0 0 1 5 37.5 V20.5 A5 5 0 0 1 10 15.5 Z"/><path class="ko i" d="M5 25 H43"/><path class="ko i" d="M13 33.5 H26"/></g><g data-part="back"><path class="i" d="M10.5 7.5 H37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="card"><path d="M10 15.5 H38 A5 5 0 0 1 43 20.5 V37.5 A5 5 0 0 1 38 42.5 H10 A5 5 0 0 1 5 37.5 V20.5 A5 5 0 0 1 10 15.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M5 25 H43" fill="none" stroke="#fff"/><path d="M13 33.5 H26" fill="none" stroke="#fff"/></g><g data-part="back"><path d="M10.5 7.5 H37.5" fill="none" stroke="#FFBE2E"/></g></g></svg>`,
  parts: {card: null, back: null},
  motion: [{verb: "slide", part: "back", by: [0, -4], hold: 50, sfx: "card"}],
};
