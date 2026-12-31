// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-bin-simple",
  label: "Trash simple",
  group: "Interface",
  story: "Lid flips up, paper ball peeks out",
  color: "#36B3C9",
  simple: "trash-bin",
  line: `<g data-part="can"><path class="s" d="M11 13l1.7 24.3A5 5 0 0 0 17.7 42h12.6a5 5 0 0 0 5-4.7L37 13"/><path d="M20 21.5v12 M28 21.5v12"/></g><g data-part="lid"><path d="M7 13h34 M18 13V9.5A3.5 3.5 0 0 1 21.5 6h5A3.5 3.5 0 0 1 30 9.5V13"/></g>`,
  glyph: `<g data-part="can"><path class="b" d="M11 13l1.7 24.3A5 5 0 0 0 17.7 42h12.6a5 5 0 0 0 5-4.7L37 13"/><path class="ko i" d="M20 21.5v12"/><path class="ko i" d="M28 21.5v12"/></g><g data-part="lid"><path class="i" d="M7 13h34"/><path class="i" d="M18 13V9.5A3.5 3.5 0 0 1 21.5 6h5A3.5 3.5 0 0 1 30 9.5V13"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="can"><path d="M11 13l1.7 24.3A5 5 0 0 0 17.7 42h12.6a5 5 0 0 0 5-4.7L37 13" fill="#36B3C9" stroke="#36B3C9"/><path d="M20 21.5v12" fill="none" stroke="#fff"/><path d="M28 21.5v12" fill="none" stroke="#fff"/></g><g data-part="lid"><path d="M7 13h34" fill="none" stroke="#36B3C9"/><path d="M18 13V9.5A3.5 3.5 0 0 1 21.5 6h5A3.5 3.5 0 0 1 30 9.5V13" fill="none" stroke="#36B3C9"/></g></g></svg>`,
  parts: {can: null, lid: null},
  motion: [{verb: "open", part: "lid", hinge: [41, 13], angle: 11, squash: "can", hold: 420, material: "hard"}],
};
