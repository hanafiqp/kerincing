// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "palette-simple",
  label: "Palette simple",
  group: "Drawing tools",
  story: "Dabs of paint pop",
  color: "#E0A05A",
  accent: "#5B7CFF",
  body: "wood",
  size: 0.6,
  simple: "palette",
  line: `<g data-part="board"><path class="s" d="M24 6 A18 18 0 1 0 24 42 C27.8 42 29 39.5 28 36.8 C26.5 33 28.6 29.5 32.5 29.5 H36.5 C40 29.5 42 27.5 42 24 C42 14 34 6 24 6 Z"/></g><g data-part="dabs"><circle class="pt" cx="14.5" cy="26" r="2.9"/><circle class="pt" cx="19" cy="15.8" r="2.9"/><circle class="pt" cx="30.5" cy="16.5" r="2.9"/></g>`,
  glyph: `<g data-part="board"><path class="b" d="M24 6 A18 18 0 1 0 24 42 C27.8 42 29 39.5 28 36.8 C26.5 33 28.6 29.5 32.5 29.5 H36.5 C40 29.5 42 27.5 42 24 C42 14 34 6 24 6 Z"/></g><g data-part="dabs"><circle class="ko pt" cx="14.5" cy="26" r="2.9"/><circle class="ko pt" cx="19" cy="15.8" r="2.9"/><circle class="ko pt" cx="30.5" cy="16.5" r="2.9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="board"><path d="M24 6 A18 18 0 1 0 24 42 C27.8 42 29 39.5 28 36.8 C26.5 33 28.6 29.5 32.5 29.5 H36.5 C40 29.5 42 27.5 42 24 C42 14 34 6 24 6 Z" fill="#E0A05A" stroke="#E0A05A"/></g><g data-part="dabs"><circle cx="14.5" cy="26" r="2.9" fill="#fff"/><circle cx="19" cy="15.8" r="2.9" fill="#fff"/><circle cx="30.5" cy="16.5" r="2.9" fill="#fff"/></g></g></svg>`,
  parts: {board: null, dabs: null},
  motion: [{verb: "pop", part: "dabs", scale: 1.24, sfx: "bubble", beats: 2, gap: 170}],
};
