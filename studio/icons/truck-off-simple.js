// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "truck-off-simple",
  label: "Truck off simple",
  group: "Orders & delivery",
  story: "Truck pulls up, line strikes it out",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "metal",
  size: 3,
  simple: "truck-off",
  line: `<g data-part="base"><path class="s" d="M12 36 L7 36 L6.26 35.91 L5.57 35.64 L4.97 35.21 L4.49 34.64 L4.16 33.97 L4.04 33.49 L4 33 L4 13.25"/><path class="s" d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z"/><path d="M19.25 10 L25.25 10.01 L25.74 10.09 L26.21 10.25 L26.64 10.49 L27.03 10.79 L27.51 11.36 L27.75 11.79 L27.91 12.26 L27.99 12.75 L28 18.75 M26.75 36 L20 36 M28 18 L36.5 18 L44 26 L43.99 33.25 L43.84 33.97 L43.64 34.43"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12 36 H7 A3 3 0 0 1 4 33 V13 A3 3 0 0 1 7 10 H25 A3 3 0 0 1 28 13 V36 H20"/><path class="b" d="M40 37 A4 4 0 0 1 36 41 A4 4 0 0 1 32 37 A4 4 0 0 1 36 33 A4 4 0 0 1 40 37 Z"/><path class="gap b" d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z"/><path class="b" d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z"/><path class="i" d="M28 18 H36.5 L44 26 V33 A3 3 0 0 1 41 36 H40"/><path class="i" d="M28 36 H32"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12 36 H7 A3 3 0 0 1 4 33 V13 A3 3 0 0 1 7 10 H25 A3 3 0 0 1 28 13 V36 H20" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M40 37 A4 4 0 0 1 36 41 A4 4 0 0 1 32 37 A4 4 0 0 1 36 33 A4 4 0 0 1 40 37 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 37 A4 4 0 0 1 16 41 A4 4 0 0 1 12 37 A4 4 0 0 1 16 33 A4 4 0 0 1 20 37 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M28 18 H36.5 L44 26 V33 A3 3 0 0 1 41 36 H40" fill="none" stroke="#FF8A3D"/><path d="M28 36 H32" fill="none" stroke="#FF8A3D"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, sfx: "engine", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
