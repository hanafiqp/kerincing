// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "photo-album-simple",
  label: "Photo album simple",
  group: "Photo & video",
  story: "Turns to last summer",
  color: "#FF5C93",
  accent: "#4A90FF",
  body: "paper",
  size: 0.8,
  simple: "photo-album",
  line: `<g data-part="all"><g data-part="album"><path class="s" d="M14 4.5 H38 A5 5 0 0 1 43 9.5 V38.5 A5 5 0 0 1 38 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><path class="s lt" d="M16.5 32.5 L23.5 23.5 L28 28.5 L31 25.5 L36 32.5 Z"/><circle class="pt" cx="33" cy="15" r="2.8"/></g><g data-part="rings"><path d="M4.5 15 H9 M4.5 33 H9"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="album"><path class="b" d="M14 4.5 H38 A5 5 0 0 1 43 9.5 V38.5 A5 5 0 0 1 38 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><path class="ko i" d="M16.5 32.5 L23.5 23.5 L28 28.5 L31 25.5 L36 32.5 Z"/><circle class="ko pt" cx="33" cy="15" r="2.8"/></g><g data-part="rings"><path class="i" d="M4.5 15 H9"/><path class="i" d="M4.5 33 H9"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="album"><path d="M14 4.5 H38 A5 5 0 0 1 43 9.5 V38.5 A5 5 0 0 1 38 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z" fill="#FF5C93" stroke="#FF5C93"/><path d="M16.5 32.5 L23.5 23.5 L28 28.5 L31 25.5 L36 32.5 Z" fill="none" stroke="#fff"/><circle cx="33" cy="15" r="2.8" fill="#fff"/></g><g data-part="rings"><path d="M4.5 15 H9" fill="none" stroke="#FF5C93"/><path d="M4.5 33 H9" fill="none" stroke="#FF5C93"/></g></g></g></svg>`,
  parts: {all: null, album: "all", rings: "all"},
  motion: [{verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "rustle"}],
};
