// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rolling-suitcase-simple",
  label: "Rolling suitcase simple",
  group: "Trips",
  story: "Wheels rattle over the tiles",
  color: "#FF8A3D",
  accent: "#7C8DB5",
  body: "plastic",
  size: 1.6,
  simple: "rolling-suitcase",
  line: `<g data-part="all"><g data-part="body"><path class="s" d="M16 15 H32 A5 5 0 0 1 37 20 V34 A5 5 0 0 1 32 39 H16 A5 5 0 0 1 11 34 V20 A5 5 0 0 1 16 15 Z"/><path d="M20 23 V31 M28 23 V31"/></g><g data-part="handle"><path d="M18 15 V9 A3.5 3.5 0 0 1 21.5 5.5 H26.5 A3.5 3.5 0 0 1 30 9 V15"/></g><g data-part="wheels"><path d="M17 39 V43 M31 39 V43"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="body"><path class="b" d="M16 15 H32 A5 5 0 0 1 37 20 V34 A5 5 0 0 1 32 39 H16 A5 5 0 0 1 11 34 V20 A5 5 0 0 1 16 15 Z"/><path class="ko i" d="M20 23 V31"/><path class="ko i" d="M28 23 V31"/></g><g data-part="handle"><path class="i" d="M18 15 V9 A3.5 3.5 0 0 1 21.5 5.5 H26.5 A3.5 3.5 0 0 1 30 9 V15"/></g><g data-part="wheels"><path class="i" d="M17 39 V43"/><path class="i" d="M31 39 V43"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="body"><path d="M16 15 H32 A5 5 0 0 1 37 20 V34 A5 5 0 0 1 32 39 H16 A5 5 0 0 1 11 34 V20 A5 5 0 0 1 16 15 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M20 23 V31" fill="none" stroke="#fff"/><path d="M28 23 V31" fill="none" stroke="#fff"/></g><g data-part="handle"><path d="M18 15 V9 A3.5 3.5 0 0 1 21.5 5.5 H26.5 A3.5 3.5 0 0 1 30 9 V15" fill="none" stroke="#FF8A3D"/></g><g data-part="wheels"><path d="M17 39 V43" fill="none" stroke="#FF8A3D"/><path d="M31 39 V43" fill="none" stroke="#FF8A3D"/></g></g></g></svg>`,
  parts: {all: null, body: "all", handle: "all", wheels: "all"},
  motion: [{verb: "slide", part: "all", by: [5, 0], hold: 80, sfx: "skate"}],
};
