// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "data-center-simple",
  label: "Data center simple",
  group: "Infrastructure",
  story: "Hums all night",
  color: "#7C8DB5",
  body: "stone",
  size: 9,
  simple: "data-center",
  line: `<g data-part="all"><g data-part="tower"><path class="s" d="M32 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H32 A4 4 0 0 1 28 39 V9 A4 4 0 0 1 32 5 Z"/><circle class="pt" cx="35.5" cy="14.5" r="2.4"/><circle class="pt" cx="35.5" cy="24" r="2.4"/><path d="M35.5 33 V33.1"/></g><path class="s" d="M9 5 H16 A4 4 0 0 1 20 9 V39 A4 4 0 0 1 16 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z"/><circle class="pt" cx="12.5" cy="14.5" r="2.4"/><circle class="pt" cx="12.5" cy="24" r="2.4"/><path d="M12.5 33 V33.1"/></g>`,
  glyph: `<g data-part="all"><g data-part="tower"><path class="b" d="M32 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H32 A4 4 0 0 1 28 39 V9 A4 4 0 0 1 32 5 Z"/><circle class="ko pt" cx="35.5" cy="14.5" r="2.4"/><circle class="ko pt" cx="35.5" cy="24" r="2.4"/><path class="ko i" d="M35.5 33 V33.1"/></g><path class="b" d="M9 5 H16 A4 4 0 0 1 20 9 V39 A4 4 0 0 1 16 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z"/><circle class="ko pt" cx="12.5" cy="14.5" r="2.4"/><circle class="ko pt" cx="12.5" cy="24" r="2.4"/><path class="ko i" d="M12.5 33 V33.1"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="tower"><path d="M32 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H32 A4 4 0 0 1 28 39 V9 A4 4 0 0 1 32 5 Z" fill="#7C8DB5" stroke="#7C8DB5"/><circle cx="35.5" cy="14.5" r="2.4" fill="#fff"/><circle cx="35.5" cy="24" r="2.4" fill="#fff"/><path d="M35.5 33 V33.1" fill="none" stroke="#fff"/></g><path d="M9 5 H16 A4 4 0 0 1 20 9 V39 A4 4 0 0 1 16 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z" fill="#7C8DB5" stroke="#7C8DB5"/><circle cx="12.5" cy="14.5" r="2.4" fill="#fff"/><circle cx="12.5" cy="24" r="2.4" fill="#fff"/><path d="M12.5 33 V33.1" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {all: null, tower: "all"},
  motion: [{verb: "press", part: "all", depth: 1.4, sfx: "motor"}],
};
