// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "agenda-simple",
  label: "Agenda simple",
  group: "Time",
  story: "Strap snaps, cover swings open",
  color: "#8E5BE8",
  accent: "#FFA62B",
  simple: "agenda",
  line: `<g data-part="cover"><path class="s" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path d="M15 14.5 H23.5 M15 23 H23.5"/></g><g data-part="strap"><path d="M32 4.5 V43.5"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z"/><path class="ko i" d="M15 14.5 H23.5"/><path class="ko i" d="M15 23 H23.5"/></g><g data-part="strap"><path class="ko i" d="M32 4.5 V43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M12 4.5 H36 A5 5 0 0 1 41 9.5 V38.5 A5 5 0 0 1 36 43.5 H12 A5 5 0 0 1 7 38.5 V9.5 A5 5 0 0 1 12 4.5 Z" fill="#8E5BE8" stroke="#8E5BE8"/><path d="M15 14.5 H23.5" fill="none" stroke="#fff"/><path d="M15 23 H23.5" fill="none" stroke="#fff"/></g><g data-part="strap"><path d="M32 4.5 V43.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cover: null, strap: null},
  motion: [{verb: "open", part: "cover", hinge: [8, 24], mode: "fold", axis: "x", fold: -0.26, pop: "strap", hold: 650, material: "leather"}],
};
