// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-circle-simple",
  label: "Lock circle simple",
  group: "Basic circles",
  story: "Button swells, lock snaps",
  color: "#FFAE1F",
  body: "ui",
  size: 1,
  simple: "lock-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M17.95 21.8 H30.05 A3.58 3.58 0 0 1 33.63 25.38 V32.53 A3.58 3.58 0 0 1 30.05 36.11 H17.95 A3.58 3.58 0 0 1 14.37 32.53 V25.38 A3.58 3.58 0 0 1 17.95 21.8 Z"/><g data-part="shackle"><path d="M18.5 24 V19.32 A5.5 5.5 0 0 1 29.5 19.32 V24"/></g><circle class="pt" cx="24" cy="28.82" r="2.4"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><g data-part="shackle"><path class="ko i" d="M18.5 24 V19.32 A5.5 5.5 0 0 1 29.5 19.32 V24"/></g><path class="ko i" d="M17.95 21.8 H30.05 A3.58 3.58 0 0 1 33.63 25.38 V32.53 A3.58 3.58 0 0 1 30.05 36.11 H17.95 A3.58 3.58 0 0 1 14.37 32.53 V25.38 A3.58 3.58 0 0 1 17.95 21.8 Z"/><circle class="ko pt" cx="24" cy="28.82" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FFAE1F" stroke="#FFAE1F"/><g data-part="mark"><g data-part="shackle"><path d="M18.5 24 V19.32 A5.5 5.5 0 0 1 29.5 19.32 V24" fill="none" stroke="#fff"/></g><path d="M17.95 21.8 H30.05 A3.58 3.58 0 0 1 33.63 25.38 V32.53 A3.58 3.58 0 0 1 30.05 36.11 H17.95 A3.58 3.58 0 0 1 14.37 32.53 V25.38 A3.58 3.58 0 0 1 17.95 21.8 Z" fill="none" stroke="#fff"/><circle cx="24" cy="28.82" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1", shackle: "mark"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "slide", part: "shackle", by: [0, -4.128], hold: 320, sfx: "latch", delay: 150}],
};
