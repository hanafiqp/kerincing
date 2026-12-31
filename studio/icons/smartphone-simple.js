// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-simple",
  label: "Smartphone simple",
  group: "Office & tech",
  story: "Shakes",
  color: "#0EA5E9",
  body: "plastic",
  size: 0.5,
  simple: "smartphone",
  line: `<g data-part="phone"><path class="s" d="M18 4.5 H30 A6 6 0 0 1 36 10.5 V37.5 A6 6 0 0 1 30 43.5 H18 A6 6 0 0 1 12 37.5 V10.5 A6 6 0 0 1 18 4.5 Z"/><path d="M21.5 36h5"/></g>`,
  glyph: `<g data-part="phone"><path class="b" d="M18 4.5 H30 A6 6 0 0 1 36 10.5 V37.5 A6 6 0 0 1 30 43.5 H18 A6 6 0 0 1 12 37.5 V10.5 A6 6 0 0 1 18 4.5 Z"/><path class="ko i" d="M21.5 36h5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="phone"><path d="M18 4.5 H30 A6 6 0 0 1 36 10.5 V37.5 A6 6 0 0 1 30 43.5 H18 A6 6 0 0 1 12 37.5 V10.5 A6 6 0 0 1 18 4.5 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M21.5 36h5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {phone: null},
  motion: [{verb: "ring", part: "phone", pivot: [24, 24], style: "rattle", amp: 5, pitch: 1760, sfx: "beep"}],
};
