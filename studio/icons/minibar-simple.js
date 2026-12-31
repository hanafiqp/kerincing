// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "minibar-simple",
  label: "Minibar simple",
  group: "Hotel room",
  story: "Folds and springs back",
  color: "#1FB5C9",
  simple: "minibar",
  line: `<g data-part="door"><path class="s" d="M11.5 5 H36.5 A5 5 0 0 1 41.5 10 V33.5 A5 5 0 0 1 36.5 38.5 H11.5 A5 5 0 0 1 6.5 33.5 V10 A5 5 0 0 1 11.5 5 Z"/><path class="s lt" d="M14.5 12.5 H33.5 L24 23 Z"/><path d="M24 23 V31 M19 31 H29"/><path d="M13.5 38.5 V43 M34.5 38.5 V43"/></g>`,
  glyph: `<g data-part="door"><path class="b" d="M11.5 5 H36.5 A5 5 0 0 1 41.5 10 V33.5 A5 5 0 0 1 36.5 38.5 H11.5 A5 5 0 0 1 6.5 33.5 V10 A5 5 0 0 1 11.5 5 Z"/><path class="i" d="M13.5 38.5 V43"/><path class="i" d="M34.5 38.5 V43"/><path class="ko i" d="M14.5 12.5 H33.5 L24 23 Z"/><path class="ko i" d="M24 23 V31"/><path class="ko i" d="M19 31 H29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="door"><path d="M11.5 5 H36.5 A5 5 0 0 1 41.5 10 V33.5 A5 5 0 0 1 36.5 38.5 H11.5 A5 5 0 0 1 6.5 33.5 V10 A5 5 0 0 1 11.5 5 Z" fill="#1FB5C9" stroke="#1FB5C9"/><path d="M13.5 38.5 V43" fill="none" stroke="#1FB5C9"/><path d="M34.5 38.5 V43" fill="none" stroke="#1FB5C9"/><path d="M14.5 12.5 H33.5 L24 23 Z" fill="none" stroke="#fff"/><path d="M24 23 V31" fill="none" stroke="#fff"/><path d="M19 31 H29" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {door: null},
  motion: [{verb: "open", part: "door", hinge: [6.5, 22], mode: "fold", axis: "x", fold: 0.65, hold: 600, material: "hard"}],
};
