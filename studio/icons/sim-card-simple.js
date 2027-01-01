// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sim-card-simple",
  label: "SIM card simple",
  group: "Gadgets",
  story: "Clicks into place",
  color: "#4A90FF",
  accent: "#FFBE2E",
  body: "plastic",
  size: 0.1,
  simple: "sim-card",
  line: `<g data-part="all"><g data-part="card"><path class="s" d="M13 4.5 H27 L39.5 17 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/></g><g data-part="chip"><path class="s lt" d="M18.5 22 H29 A2.5 2.5 0 0 1 31.5 24.5 V32.5 A2.5 2.5 0 0 1 29 35 H18.5 A2.5 2.5 0 0 1 16 32.5 V24.5 A2.5 2.5 0 0 1 18.5 22 Z"/><path d="M23.75 22 V35"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="card"><path class="b" d="M13 4.5 H27 L39.5 17 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/></g><g data-part="chip"><path class="ko i" d="M18.5 22 H29 A2.5 2.5 0 0 1 31.5 24.5 V32.5 A2.5 2.5 0 0 1 29 35 H18.5 A2.5 2.5 0 0 1 16 32.5 V24.5 A2.5 2.5 0 0 1 18.5 22 Z"/><path class="ko i" d="M23.75 22 V35"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="card"><path d="M13 4.5 H27 L39.5 17 V38.5 A5 5 0 0 1 34.5 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z" fill="#4A90FF" stroke="#4A90FF"/></g><g data-part="chip"><path d="M18.5 22 H29 A2.5 2.5 0 0 1 31.5 24.5 V32.5 A2.5 2.5 0 0 1 29 35 H18.5 A2.5 2.5 0 0 1 16 32.5 V24.5 A2.5 2.5 0 0 1 18.5 22 Z" fill="none" stroke="#fff"/><path d="M23.75 22 V35" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {all: null, card: "all", chip: "all"},
  motion: [{verb: "slide", part: "all", by: [0, 4], hold: 50, sfx: "click"}],
};
