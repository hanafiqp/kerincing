// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-minus-simple",
  label: "Battery minus simple",
  group: "Device states",
  story: "Cells fill up, minus slides",
  color: "#84CC16",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.3,
  simple: "battery-minus",
  line: `<g data-part="base"><path class="s" d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z"/><path d="M39.04 16.16 V21.44"/><path d="M10.88 16.16 V21.44"/><path d="M19.02 16.16 V21.44"/><path d="M27.16 16.16 V21.44"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z"/><path class="i" d="M39.04 16.16 V21.44"/><path class="ko i" d="M10.88 16.16 V21.44"/><path class="ko i" d="M19.02 16.16 V21.44"/><path class="ko i" d="M27.16 16.16 V21.44"/></g><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z" fill="#84CC16" stroke="#84CC16"/><path d="M39.04 16.16 V21.44" fill="none" stroke="#84CC16"/><path d="M10.88 16.16 V21.44" fill="none" stroke="#fff"/><path d="M19.02 16.16 V21.44" fill="none" stroke="#fff"/><path d="M27.16 16.16 V21.44" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
