// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cursor-hand-simple",
  label: "Hand cursor simple",
  group: "Cursors & actions",
  story: "Finger taps the link",
  color: "#FFC21F",
  accent: "#2F9BFF",
  body: "ui",
  size: 0.4,
  simple: "cursor-hand",
  line: `<g data-part="hand"><path class="s" d="M34 24 A3.5 3.5 0 0 1 41 24 V30.5 A13 13 0 0 1 28 43.5 H25.5 C21 43.5 18 41.8 15.5 38 L6.2 28.4 A3.4 3.4 0 0 1 11 23.7 L13 25.8"/><path class="s" d="M13 25.8 V8 A3.5 3.5 0 0 1 20 8 V22"/><path class="s" d="M20 20.5 A3.5 3.5 0 0 1 27 20.5 V24"/><path class="s" d="M27 21.5 A3.5 3.5 0 0 1 34 21.5 V25"/></g>`,
  glyph: `<g data-part="hand"><path class="b" d="M34 24 A3.5 3.5 0 0 1 41 24 V30.5 A13 13 0 0 1 28 43.5 H25.5 C21 43.5 18 41.8 15.5 38 L6.2 28.4 A3.4 3.4 0 0 1 11 23.7 L13 25.8"/><path class="b" d="M13 22 H41 V30.5 A13 13 0 0 1 28 43.5 H25.5 C21 43.5 18 41.8 15.5 38 L13 33 Z"/><path class="b" d="M13 25.8 V8 A3.5 3.5 0 0 1 20 8 V22"/><path class="b" d="M20 20.5 A3.5 3.5 0 0 1 27 20.5 V24"/><path class="b" d="M27 21.5 A3.5 3.5 0 0 1 34 21.5 V25"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hand"><path d="M34 24 A3.5 3.5 0 0 1 41 24 V30.5 A13 13 0 0 1 28 43.5 H25.5 C21 43.5 18 41.8 15.5 38 L6.2 28.4 A3.4 3.4 0 0 1 11 23.7 L13 25.8" fill="#FFC21F" stroke="#FFC21F"/><path d="M13 22 H41 V30.5 A13 13 0 0 1 28 43.5 H25.5 C21 43.5 18 41.8 15.5 38 L13 33 Z" fill="#FFC21F" stroke="#FFC21F"/><path d="M13 25.8 V8 A3.5 3.5 0 0 1 20 8 V22" fill="#FFC21F" stroke="#FFC21F"/><path d="M20 20.5 A3.5 3.5 0 0 1 27 20.5 V24" fill="#FFC21F" stroke="#FFC21F"/><path d="M27 21.5 A3.5 3.5 0 0 1 34 21.5 V25" fill="#FFC21F" stroke="#FFC21F"/></g></g></svg>`,
  parts: {hand: null},
  motion: [{verb: "press", part: "hand", hinge: [30, 44], angle: -9, hold: 90, sfx: "key"}, {verb: "press", part: "hand", hinge: [30, 44], angle: -9, hold: 90, sfx: "none", delay: 480}],
};
