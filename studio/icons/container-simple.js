// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "container-simple",
  label: "Container simple",
  group: "Build & deploy",
  story: "Door swings open, clangs shut",
  color: "#0EA5E9",
  accent: "#FFB020",
  body: "metal",
  size: 3.4,
  simple: "container",
  line: `<path class="s" d="M8.5 15 H39.5 A4 4 0 0 1 43.5 19 V38 A4 4 0 0 1 39.5 42 H8.5 A4 4 0 0 1 4.5 38 V19 A4 4 0 0 1 8.5 15 Z"/><path d="M10 15 L24 5 L38 15"/><g data-part="door"><path d="M14 23 V34 M24 23 V34 M34 23 V34"/></g>`,
  glyph: `<path class="b" d="M8.5 15 H39.5 A4 4 0 0 1 43.5 19 V38 A4 4 0 0 1 39.5 42 H8.5 A4 4 0 0 1 4.5 38 V19 A4 4 0 0 1 8.5 15 Z"/><path class="i" d="M10 15 L24 5 L38 15"/><g data-part="door"><path class="ko i" d="M14 23 V34"/><path class="ko i" d="M24 23 V34"/><path class="ko i" d="M34 23 V34"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 15 H39.5 A4 4 0 0 1 43.5 19 V38 A4 4 0 0 1 39.5 42 H8.5 A4 4 0 0 1 4.5 38 V19 A4 4 0 0 1 8.5 15 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M10 15 L24 5 L38 15" fill="none" stroke="#0EA5E9"/><g data-part="door"><path d="M14 23 V34" fill="none" stroke="#fff"/><path d="M24 23 V34" fill="none" stroke="#fff"/><path d="M34 23 V34" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {door: null},
  motion: [{verb: "open", part: "door", hinge: [7.5, 24], mode: "fold", axis: "x", fold: 0.25, hold: 360}],
};
