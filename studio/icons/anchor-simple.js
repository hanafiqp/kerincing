// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "anchor-simple",
  label: "Anchor simple",
  group: "Beach & sea",
  story: "Drops to the seabed",
  color: "#4B5BD6",
  accent: "#FF8A3D",
  body: "metal",
  size: 6,
  simple: "anchor",
  line: `<g data-part="all"><g data-part="ring"><path class="s" d="M28.5 9 A4.5 4.5 0 0 1 24 13.5 A4.5 4.5 0 0 1 19.5 9 A4.5 4.5 0 0 1 24 4.5 A4.5 4.5 0 0 1 28.5 9 Z"/></g><g data-part="anchor"><path d="M24 13.5 V43.5 M15.5 21 H32.5 M5 32 L7.5 26 L13.5 28.5 M34.5 28.5 L40.5 26 L43 32 M7.5 26 C8.5 37 15 43.5 24 43.5 C33 43.5 39.5 37 40.5 26"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="ring"><path class="b" d="M28.5 9 A4.5 4.5 0 0 1 24 13.5 A4.5 4.5 0 0 1 19.5 9 A4.5 4.5 0 0 1 24 4.5 A4.5 4.5 0 0 1 28.5 9 Z"/></g><g data-part="anchor"><path class="i" d="M24 13.5 V43.5"/><path class="i" d="M15.5 21 H32.5"/><path class="i" d="M5 32 L7.5 26 L13.5 28.5"/><path class="i" d="M34.5 28.5 L40.5 26 L43 32"/><path class="i" d="M7.5 26 C8.5 37 15 43.5 24 43.5 C33 43.5 39.5 37 40.5 26"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="ring"><path d="M28.5 9 A4.5 4.5 0 0 1 24 13.5 A4.5 4.5 0 0 1 19.5 9 A4.5 4.5 0 0 1 24 4.5 A4.5 4.5 0 0 1 28.5 9 Z" fill="#4B5BD6" stroke="#4B5BD6"/></g><g data-part="anchor"><path d="M24 13.5 V43.5" fill="none" stroke="#4B5BD6"/><path d="M15.5 21 H32.5" fill="none" stroke="#4B5BD6"/><path d="M5 32 L7.5 26 L13.5 28.5" fill="none" stroke="#4B5BD6"/><path d="M34.5 28.5 L40.5 26 L43 32" fill="none" stroke="#4B5BD6"/><path d="M7.5 26 C8.5 37 15 43.5 24 43.5 C33 43.5 39.5 37 40.5 26" fill="none" stroke="#4B5BD6"/></g></g></g></svg>`,
  parts: {all: null, ring: "all", anchor: "all"},
  motion: [{verb: "slide", part: "all", by: [0, 2.5], hold: 50, sfx: "clink"}],
};
