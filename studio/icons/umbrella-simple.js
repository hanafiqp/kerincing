// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "umbrella-simple",
  label: "Umbrella simple",
  group: "Travel",
  story: "Canopy folds shut, pops open",
  color: "#F0508A",
  simple: "umbrella",
  line: `<g data-part="canopy"><path class="s" d="M4.5 25 C4.5 14 13 6.5 24 6.5 C35 6.5 43.5 14 43.5 25 C41 21.2 33 21.2 30.5 25 C28 21.2 20 21.2 17.5 25 C15 21.2 7 21.2 4.5 25 Z"/></g><path d="M24 22.5 V38.5 A4.5 4.5 0 0 1 15 38.5"/>`,
  glyph: `<g data-part="canopy"><path class="b" d="M4.5 25 C4.5 14 13 6.5 24 6.5 C35 6.5 43.5 14 43.5 25 C41 21.2 33 21.2 30.5 25 C28 21.2 20 21.2 17.5 25 C15 21.2 7 21.2 4.5 25 Z"/></g><path class="i" d="M24 22.5 V38.5 A4.5 4.5 0 0 1 15 38.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="canopy"><path d="M4.5 25 C4.5 14 13 6.5 24 6.5 C35 6.5 43.5 14 43.5 25 C41 21.2 33 21.2 30.5 25 C28 21.2 20 21.2 17.5 25 C15 21.2 7 21.2 4.5 25 Z" fill="#F0508A" stroke="#F0508A"/></g><path d="M24 22.5 V38.5 A4.5 4.5 0 0 1 15 38.5" fill="none" stroke="#F0508A"/></g></svg>`,
  parts: {canopy: null},
  motion: [{verb: "open", part: "canopy", hinge: [24, 15], mode: "fold", axis: "x", fold: 0.5, hold: 260, material: "soft"}],
};
