// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-plus-simple",
  label: "Folder plus simple",
  group: "Folders",
  story: "Folder tips open, plus spins in",
  color: "#FFB431",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.2,
  simple: "folder-plus",
  line: `<g data-part="front"><path class="s" d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z"/></g><g data-part="mark"><path class="liq" d="M24 21.5v12 M18 27.5h12"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z"/></g><g data-part="mark"><path class="ko i" d="M24 21.5v12"/><path class="ko i" d="M18 27.5h12"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M6 36V13.5A4.5 4.5 0 0 1 10.5 9h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.3A4.5 4.5 0 0 1 42 19v17a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 36Z" fill="#FFB431" stroke="#FFB431"/></g><g data-part="mark"><path d="M24 21.5v12" fill="none" stroke="#fff"/><path d="M18 27.5h12" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "open", part: "front", hinge: [24, 40.5], mode: "fold", fold: 0.88, hold: 200, material: "paper"}, {verb: "spin", part: "mark", pivot: [24, 27.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
