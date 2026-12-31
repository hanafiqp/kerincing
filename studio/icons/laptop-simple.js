// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-simple",
  label: "Laptop simple",
  group: "Office & tech",
  story: "Lid closes over the keys, opens, lights up",
  color: "#5B6CFF",
  body: "plastic",
  size: 0.8,
  simple: "laptop",
  line: `<g data-part="screen"><path class="s" d="M12.5 8.5 H35.5 A4 4 0 0 1 39.5 12.5 V27 A4 4 0 0 1 35.5 31 H12.5 A4 4 0 0 1 8.5 27 V12.5 A4 4 0 0 1 12.5 8.5 Z"/></g><g data-part="deck"><path d="M4.5 39 H43.5"/></g>`,
  glyph: `<g data-part="screen"><path class="b" d="M12.5 8.5 H35.5 A4 4 0 0 1 39.5 12.5 V27 A4 4 0 0 1 35.5 31 H12.5 A4 4 0 0 1 8.5 27 V12.5 A4 4 0 0 1 12.5 8.5 Z"/></g><g data-part="deck"><path class="i" d="M4.5 39 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="screen"><path d="M12.5 8.5 H35.5 A4 4 0 0 1 39.5 12.5 V27 A4 4 0 0 1 35.5 31 H12.5 A4 4 0 0 1 8.5 27 V12.5 A4 4 0 0 1 12.5 8.5 Z" fill="#5B6CFF" stroke="#5B6CFF"/></g><g data-part="deck"><path d="M4.5 39 H43.5" fill="none" stroke="#5B6CFF"/></g></g></svg>`,
  parts: {screen: null, deck: null},
  motion: [{verb: "open", sfx: "boot", part: "screen", hinge: [24, 32.9], mode: "fold", fold: 0.3, hold: 180, material: "hard"}],
};
