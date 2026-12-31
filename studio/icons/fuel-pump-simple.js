// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-simple",
  label: "Fuel pump simple",
  group: "Transport",
  story: "Slides out and back",
  color: "#2DBE6C",
  simple: "fuel-pump",
  line: `<path class="s" d="M9 42.5 V10 A4.5 4.5 0 0 1 13.5 5.5 H24.5 A4.5 4.5 0 0 1 29 10 V42.5"/><path d="M4.5 42.5 H33.5"/><g data-part="screen"><path d="M9 20 H29"/></g><g data-part="nozzle"><path d="M29 26 H31.5 A3.5 3.5 0 0 1 35 29.5 V33 A4 4 0 0 0 43 33 V17.5 L35.5 10"/></g>`,
  glyph: `<path class="b" d="M9 42.5 V10 A4.5 4.5 0 0 1 13.5 5.5 H24.5 A4.5 4.5 0 0 1 29 10 V42.5"/><path class="i" d="M4.5 42.5 H33.5"/><g data-part="screen"><path class="ko i" d="M9 20 H29"/></g><g data-part="nozzle"><path class="i" d="M29 26 H31.5 A3.5 3.5 0 0 1 35 29.5 V33 A4 4 0 0 0 43 33 V17.5 L35.5 10"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 42.5 V10 A4.5 4.5 0 0 1 13.5 5.5 H24.5 A4.5 4.5 0 0 1 29 10 V42.5" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M4.5 42.5 H33.5" fill="none" stroke="#2DBE6C"/><g data-part="screen"><path d="M9 20 H29" fill="none" stroke="#fff"/></g><g data-part="nozzle"><path d="M29 26 H31.5 A3.5 3.5 0 0 1 35 29.5 V33 A4 4 0 0 0 43 33 V17.5 L35.5 10" fill="none" stroke="#2DBE6C"/></g></g></svg>`,
  parts: {screen: null, nozzle: null},
  motion: [{verb: "slide", part: "nozzle", by: [0, -4], hold: 750, material: "drawer", sfx: "engine"}],
};
