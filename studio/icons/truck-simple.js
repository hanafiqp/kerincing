// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "truck-simple",
  label: "Truck simple",
  group: "Vehicles",
  story: "Slides out and back",
  color: "#FF8A3D",
  simple: "truck",
  line: `<g data-part="truck"><path class="s" d="M12 36 H7 A3 3 0 0 1 4 33 V13 A3 3 0 0 1 7 10 H25 A3 3 0 0 1 28 13 V36 H20"/><path class="s" d="M40 37 A4 4 0 0 1 36 41 A4 4 0 0 1 32 37 A4 4 0 0 1 36 33 A4 4 0 0 1 40 37 Z"/><path class="s" d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z"/><path d="M28 18 H36.5 L44 26 V33 A3 3 0 0 1 41 36 H40 M28 36 H32"/></g>`,
  glyph: `<g data-part="truck"><path class="b" d="M12 36 H7 A3 3 0 0 1 4 33 V13 A3 3 0 0 1 7 10 H25 A3 3 0 0 1 28 13 V36 H20"/><path class="b" d="M40 37 A4 4 0 0 1 36 41 A4 4 0 0 1 32 37 A4 4 0 0 1 36 33 A4 4 0 0 1 40 37 Z"/><path class="gap b" d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z"/><path class="b" d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z"/><path class="i" d="M28 18 H36.5 L44 26 V33 A3 3 0 0 1 41 36 H40"/><path class="i" d="M28 36 H32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="truck"><path d="M12 36 H7 A3 3 0 0 1 4 33 V13 A3 3 0 0 1 7 10 H25 A3 3 0 0 1 28 13 V36 H20" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M40 37 A4 4 0 0 1 36 41 A4 4 0 0 1 32 37 A4 4 0 0 1 36 33 A4 4 0 0 1 40 37 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M28 18 H36.5 L44 26 V33 A3 3 0 0 1 41 36 H40" fill="none" stroke="#FF8A3D"/><path d="M28 36 H32" fill="none" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {truck: null},
  motion: [{verb: "slide", part: "truck", by: [2, 0], hold: 420, material: "none", sfx: "engine"}],
};
