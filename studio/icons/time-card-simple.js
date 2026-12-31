// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "time-card-simple",
  label: "Time card simple",
  group: "Desk & paper",
  story: "Clocked in",
  color: "#FF8A3D",
  accent: "#4A90FF",
  body: "paper",
  size: 0.2,
  simple: "time-card",
  line: `<g data-part="machine"><path class="s" d="M10 4.5 H38 A5 5 0 0 1 43 9.5 V22.5 A5 5 0 0 1 38 27.5 H10 A5 5 0 0 1 5 22.5 V9.5 A5 5 0 0 1 10 4.5 Z"/><path d="M24 10.5 V16.5 H29.5"/></g><g data-part="card"><path d="M13.5 27.5 V43.5 H34.5 V27.5 M21 35.5 H27"/></g>`,
  glyph: `<g data-part="machine"><path class="b" d="M10 4.5 H38 A5 5 0 0 1 43 9.5 V22.5 A5 5 0 0 1 38 27.5 H10 A5 5 0 0 1 5 22.5 V9.5 A5 5 0 0 1 10 4.5 Z"/><path class="ko i" d="M24 10.5 V16.5 H29.5"/></g><g data-part="card"><path class="i" d="M13.5 27.5 V43.5 H34.5 V27.5"/><path class="i" d="M21 35.5 H27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="machine"><path d="M10 4.5 H38 A5 5 0 0 1 43 9.5 V22.5 A5 5 0 0 1 38 27.5 H10 A5 5 0 0 1 5 22.5 V9.5 A5 5 0 0 1 10 4.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M24 10.5 V16.5 H29.5" fill="none" stroke="#fff"/></g><g data-part="card"><path d="M13.5 27.5 V43.5 H34.5 V27.5" fill="none" stroke="#FF8A3D"/><path d="M21 35.5 H27" fill="none" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {machine: null, card: null},
  motion: [{verb: "slide", part: "card", by: [0, 4], hold: 90, sfx: "stamp"}],
};
