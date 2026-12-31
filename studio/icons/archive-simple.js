// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "archive-simple",
  label: "Archive simple",
  group: "Basics",
  story: "Lid lifts, box shuts",
  color: "#B07A4F",
  accent: "#FFB35C",
  body: "paper",
  size: 1.4,
  simple: "archive",
  line: `<g data-part="box"><path class="s" d="M8.5 17.5 V36 A5 5 0 0 0 13.5 41 H34.5 A5 5 0 0 0 39.5 36 V17.5"/><path d="M19 26.5 H29"/></g><g data-part="lid"><path class="s" d="M8 7 H40 A3 3 0 0 1 43 10 V14.5 A3 3 0 0 1 40 17.5 H8 A3 3 0 0 1 5 14.5 V10 A3 3 0 0 1 8 7 Z"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M8.5 17.5 V36 A5 5 0 0 0 13.5 41 H34.5 A5 5 0 0 0 39.5 36 V17.5"/><path class="ko i" d="M19 26.5 H29"/></g><g data-part="lid"><path class="gap b" d="M8 7 H40 A3 3 0 0 1 43 10 V14.5 A3 3 0 0 1 40 17.5 H8 A3 3 0 0 1 5 14.5 V10 A3 3 0 0 1 8 7 Z"/><path class="b" d="M8 7 H40 A3 3 0 0 1 43 10 V14.5 A3 3 0 0 1 40 17.5 H8 A3 3 0 0 1 5 14.5 V10 A3 3 0 0 1 8 7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M8.5 17.5 V36 A5 5 0 0 0 13.5 41 H34.5 A5 5 0 0 0 39.5 36 V17.5" fill="#B07A4F" stroke="#B07A4F"/><path d="M19 26.5 H29" fill="none" stroke="#fff"/></g><g data-part="lid"><path d="M8 7 H40 A3 3 0 0 1 43 10 V14.5 A3 3 0 0 1 40 17.5 H8 A3 3 0 0 1 5 14.5 V10 A3 3 0 0 1 8 7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M8 7 H40 A3 3 0 0 1 43 10 V14.5 A3 3 0 0 1 40 17.5 H8 A3 3 0 0 1 5 14.5 V10 A3 3 0 0 1 8 7 Z" fill="#B07A4F" stroke="#B07A4F"/></g></g></svg>`,
  parts: {box: null, lid: null},
  motion: [{verb: "slide", part: "lid", by: [0, -3], hold: 220, material: "drawer"}],
};
