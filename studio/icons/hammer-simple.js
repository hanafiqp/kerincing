// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hammer-simple",
  label: "Hammer simple",
  group: "Tools",
  story: "Opens and shuts",
  color: "#FF8A3D",
  accent: "#B4C3D8",
  simple: "hammer",
  line: `<g data-part="hammer"><path class="s" d="M7 6 H27 C35 6 40 10 42.5 17.5 C37 15 32.5 15.5 29 19 H7 Z"/><path d="M16 19 V38.5 A4 4 0 0 0 20 42.5 A4 4 0 0 0 24.5 38.5 V19"/></g>`,
  glyph: `<g data-part="hammer"><path class="b" d="M7 6 H27 C35 6 40 10 42.5 17.5 C37 15 32.5 15.5 29 19 H7 Z"/><path class="i" d="M16 19 V38.5 A4 4 0 0 0 20 42.5 A4 4 0 0 0 24.5 38.5 V19"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hammer"><path d="M7 6 H27 C35 6 40 10 42.5 17.5 C37 15 32.5 15.5 29 19 H7 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M16 19 V38.5 A4 4 0 0 0 20 42.5 A4 4 0 0 0 24.5 38.5 V19" fill="none" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {hammer: null},
  motion: [{verb: "open", part: "hammer", hinge: [24, 32], angle: 14, hold: 60, sfx: "clink", sfxAt: 420}],
};
