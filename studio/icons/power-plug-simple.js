// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "power-plug-simple",
  label: "Power plug simple",
  group: "Devices",
  story: "Slides out and back",
  color: "#FFC233",
  accent: "#C9D3E0",
  simple: "power-plug",
  line: `<g data-part="plug"><path class="s" d="M9.5 14.5 H38.5 V21 C38.5 29.5 32.5 34.5 24 34.5 C15.5 34.5 9.5 29.5 9.5 21 Z"/><path d="M17 5 V14 M31 5 V14 M24 34.5 V43.5"/></g>`,
  glyph: `<g data-part="plug"><path class="b" d="M9.5 14.5 H38.5 V21 C38.5 29.5 32.5 34.5 24 34.5 C15.5 34.5 9.5 29.5 9.5 21 Z"/><path class="i" d="M17 5 V14"/><path class="i" d="M31 5 V14"/><path class="i" d="M24 34.5 V43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="plug"><path d="M9.5 14.5 H38.5 V21 C38.5 29.5 32.5 34.5 24 34.5 C15.5 34.5 9.5 29.5 9.5 21 Z" fill="#FFC233" stroke="#FFC233"/><path d="M17 5 V14" fill="none" stroke="#FFC233"/><path d="M31 5 V14" fill="none" stroke="#FFC233"/><path d="M24 34.5 V43.5" fill="none" stroke="#FFC233"/></g></g></svg>`,
  parts: {plug: null},
  motion: [{verb: "slide", part: "plug", by: [0, -2.5], hold: 700, material: "switch"}],
};
