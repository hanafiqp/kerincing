// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-open-simple",
  label: "Open folder simple",
  group: "Files & documents",
  story: "Front flap tips open, papers rise",
  color: "#FFC53D",
  accent: "#F08C00",
  simple: "folder-open",
  line: `<g data-part="front"><path class="s" d="M9 40.5 C6.8 40.5 5.4 38.9 6.2 36.8 L11.4 23.6 A4 4 0 0 1 15.1 21 H41 A2.6 2.6 0 0 1 43.5 24.5 L38.9 37.4 A4.5 4.5 0 0 1 34.6 40.5 Z"/></g><g data-part="sheet"><path d="M6 37.5 V12.5 A4.5 4.5 0 0 1 10.5 8 H16.8 A4.5 4.5 0 0 1 20.4 9.8 L22.7 13 H33.5 A4.5 4.5 0 0 1 38 17.5 V21"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M9 40.5 C6.8 40.5 5.4 38.9 6.2 36.8 L11.4 23.6 A4 4 0 0 1 15.1 21 H41 A2.6 2.6 0 0 1 43.5 24.5 L38.9 37.4 A4.5 4.5 0 0 1 34.6 40.5 Z"/></g><g data-part="sheet"><path class="i" d="M6 37.5 V12.5 A4.5 4.5 0 0 1 10.5 8 H16.8 A4.5 4.5 0 0 1 20.4 9.8 L22.7 13 H33.5 A4.5 4.5 0 0 1 38 17.5 V21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M9 40.5 C6.8 40.5 5.4 38.9 6.2 36.8 L11.4 23.6 A4 4 0 0 1 15.1 21 H41 A2.6 2.6 0 0 1 43.5 24.5 L38.9 37.4 A4.5 4.5 0 0 1 34.6 40.5 Z" fill="#FFC53D" stroke="#FFC53D"/></g><g data-part="sheet"><path d="M6 37.5 V12.5 A4.5 4.5 0 0 1 10.5 8 H16.8 A4.5 4.5 0 0 1 20.4 9.8 L22.7 13 H33.5 A4.5 4.5 0 0 1 38 17.5 V21" fill="none" stroke="#FFC53D"/></g></g></svg>`,
  parts: {front: null, sheet: null},
  motion: [{verb: "open", part: "front", hinge: [24, 40.5], mode: "fold", axis: "y", fold: 0.7, hold: 420, material: "paper"}],
};
