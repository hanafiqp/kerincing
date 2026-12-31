// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-simple",
  label: "Warehouse simple",
  group: "Buildings",
  story: "The shutter rolls up",
  color: "#7C8DB5",
  accent: "#FF8A3D",
  body: "stone",
  size: 5,
  simple: "warehouse",
  line: `<path class="s" d="M4.5 41.5 V17.5 L24 6.5 L43.5 17.5 V41.5"/><path d="M13.5 41.5 V24.5 H34.5 V41.5"/><g data-part="top"><path d="M13.5 33 H34.5"/></g>`,
  glyph: `<path class="b" d="M4.5 41.5 V17.5 L24 6.5 L43.5 17.5 V41.5 Z"/><g data-part="top"><path class="ko i" d="M13.5 33 H34.5"/></g><path class="ko i" d="M13.5 41.5 V24.5 H34.5 V41.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 41.5 V17.5 L24 6.5 L43.5 17.5 V41.5 Z" fill="#7C8DB5" stroke="#7C8DB5"/><g data-part="top"><path d="M13.5 33 H34.5" fill="none" stroke="#fff"/></g><path d="M13.5 41.5 V24.5 H34.5 V41.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {top: null},
  motion: [{verb: "slide", part: "top", by: [0, -5], hold: 160, sfx: "shutter"}],
};
