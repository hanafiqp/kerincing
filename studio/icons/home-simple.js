// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-simple",
  label: "Home simple",
  group: "Interface",
  story: "Folds and springs back",
  color: "#FF8A3D",
  simple: "home",
  line: `<path class="s" d="M11 18.5V37a4.5 4.5 0 0 0 4.5 4.5h17A4.5 4.5 0 0 0 37 37V18.5"/><path d="M6 22.5 24 7l18 15.5"/><g data-part="door"><path d="M19.5 41.5V31a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v10.5"/></g>`,
  glyph: `<path class="b" d="M11 18.5V37a4.5 4.5 0 0 0 4.5 4.5h17A4.5 4.5 0 0 0 37 37V18.5"/><path class="i" d="M6 22.5 24 7l18 15.5"/><g data-part="door"><path class="ko i" d="M19.5 41.5V31a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v10.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 18.5V37a4.5 4.5 0 0 0 4.5 4.5h17A4.5 4.5 0 0 0 37 37V18.5" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M6 22.5 24 7l18 15.5" fill="none" stroke="#FF8A3D"/><g data-part="door"><path d="M19.5 41.5V31a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v10.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {door: null},
  motion: [{verb: "open", part: "door", hinge: [19.5, 41.5], mode: "fold", axis: "x", fold: 0.5, hold: 460, material: "hard"}],
};
