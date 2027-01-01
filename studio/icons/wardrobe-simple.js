// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wardrobe-simple",
  label: "Wardrobe simple",
  group: "Room",
  story: "Both doors swing open, clothes inside",
  color: "#B07CD8",
  simple: "wardrobe",
  line: `<path class="s" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V34.5 A5 5 0 0 1 35 39.5 H13 A5 5 0 0 1 8 34.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path d="M24 4.5 V39.5 M13 39.5 V43.5 M35 39.5 V43.5"/><g data-part="doorL"><path d="M16.5 18.5 V25.5"/></g><g data-part="doorR"><path d="M31.5 18.5 V25.5"/></g>`,
  glyph: `<path class="b" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V34.5 A5 5 0 0 1 35 39.5 H13 A5 5 0 0 1 8 34.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path class="i" d="M13 39.5 V43.5"/><path class="i" d="M35 39.5 V43.5"/><g data-part="doorL"><path class="ko i" d="M16.5 18.5 V25.5"/></g><g data-part="doorR"><path class="ko i" d="M31.5 18.5 V25.5"/></g><path class="ko i" d="M24 4.5 V39.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V34.5 A5 5 0 0 1 35 39.5 H13 A5 5 0 0 1 8 34.5 V9.5 A5 5 0 0 1 13 4.5 Z" fill="#B07CD8" stroke="#B07CD8"/><path d="M13 39.5 V43.5" fill="none" stroke="#B07CD8"/><path d="M35 39.5 V43.5" fill="none" stroke="#B07CD8"/><g data-part="doorL"><path d="M16.5 18.5 V25.5" fill="none" stroke="#fff"/></g><g data-part="doorR"><path d="M31.5 18.5 V25.5" fill="none" stroke="#fff"/></g><path d="M24 4.5 V39.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {doorL: null, doorR: null},
  motion: [{verb: "open", part: "doorL", hinge: [10, 22], mode: "fold", axis: "x", fold: 0.3, hold: 500, material: "hard"}, {verb: "open", part: "doorR", hinge: [38, 22], mode: "fold", axis: "x", fold: 0.3, hold: 500, material: "hard", delay: 50}],
};
