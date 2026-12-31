// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cable-usb-simple",
  label: "USB cable simple",
  group: "AI & hardware",
  story: "Plug pushes in with a click",
  color: "#FF8A3D",
  body: "plastic",
  size: 0.4,
  simple: "cable-usb",
  line: `<g data-part="plug"><path class="s" d="M10 19.5 H38 V29.5 A5 5 0 0 1 33 34.5 H15 A5 5 0 0 1 10 29.5 Z"/><path d="M14 19.5 V8.5 A3 3 0 0 1 17 5.5 H31 A3 3 0 0 1 34 8.5 V19.5"/><circle class="pt" cx="20.5" cy="12.5" r="2.4"/><circle class="pt" cx="27.5" cy="12.5" r="2.4"/><path d="M24 34.5 V43.5"/></g>`,
  glyph: `<g data-part="plug"><path class="b" d="M10 19.5 H38 V29.5 A5 5 0 0 1 33 34.5 H15 A5 5 0 0 1 10 29.5 Z"/><path class="i" d="M14 19.5 V8.5 A3 3 0 0 1 17 5.5 H31 A3 3 0 0 1 34 8.5 V19.5"/><path class="i" d="M24 34.5 V43.5"/><circle class="pt" cx="20.5" cy="12.5" r="2.4"/><circle class="pt" cx="27.5" cy="12.5" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="plug"><path d="M10 19.5 H38 V29.5 A5 5 0 0 1 33 34.5 H15 A5 5 0 0 1 10 29.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14 19.5 V8.5 A3 3 0 0 1 17 5.5 H31 A3 3 0 0 1 34 8.5 V19.5" fill="none" stroke="#FF8A3D"/><path d="M24 34.5 V43.5" fill="none" stroke="#FF8A3D"/><circle cx="20.5" cy="12.5" r="2.4" fill="#FF8A3D"/><circle cx="27.5" cy="12.5" r="2.4" fill="#FF8A3D"/></g></g></svg>`,
  parts: {plug: null},
  motion: [{verb: "slide", sfx: "click", sfxAt: 90, part: "plug", by: [0, -3], hold: 420, material: "switch"}, {verb: "pop", sfx: "success", part: "plug", scale: 1.04, delay: 760, tone: "none"}],
};
