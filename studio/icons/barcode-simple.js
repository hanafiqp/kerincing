// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "barcode-simple",
  label: "Barcode simple",
  group: "Shopping",
  story: "Lights up",
  color: "#14B8A6",
  simple: "barcode",
  line: `<g data-part="flash"><path class="s" d="M13.5 9 H15.7 A0.5 0.5 0 0 1 16.2 9.5 V38.5 A0.5 0.5 0 0 1 15.7 39 H13.5 A0.5 0.5 0 0 1 13 38.5 V9.5 A0.5 0.5 0 0 1 13.5 9 Z"/><path class="s" d="M32.2 9 H34.4 A0.5 0.5 0 0 1 34.9 9.5 V38.5 A0.5 0.5 0 0 1 34.4 39 H32.2 A0.5 0.5 0 0 1 31.7 38.5 V9.5 A0.5 0.5 0 0 1 32.2 9 Z"/></g><path d="M5 9 V39 M23.9 9 V39 M43 9 V39"/>`,
  glyph: `<g data-part="flash"><path class="b" d="M13.5 9 H15.7 A0.5 0.5 0 0 1 16.2 9.5 V38.5 A0.5 0.5 0 0 1 15.7 39 H13.5 A0.5 0.5 0 0 1 13 38.5 V9.5 A0.5 0.5 0 0 1 13.5 9 Z"/><path class="b" d="M32.2 9 H34.4 A0.5 0.5 0 0 1 34.9 9.5 V38.5 A0.5 0.5 0 0 1 34.4 39 H32.2 A0.5 0.5 0 0 1 31.7 38.5 V9.5 A0.5 0.5 0 0 1 32.2 9 Z"/></g><path class="i" d="M5 9 V39"/><path class="i" d="M23.9 9 V39"/><path class="i" d="M43 9 V39"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="flash"><path d="M13.5 9 H15.7 A0.5 0.5 0 0 1 16.2 9.5 V38.5 A0.5 0.5 0 0 1 15.7 39 H13.5 A0.5 0.5 0 0 1 13 38.5 V9.5 A0.5 0.5 0 0 1 13.5 9 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M32.2 9 H34.4 A0.5 0.5 0 0 1 34.9 9.5 V38.5 A0.5 0.5 0 0 1 34.4 39 H32.2 A0.5 0.5 0 0 1 31.7 38.5 V9.5 A0.5 0.5 0 0 1 32.2 9 Z" fill="#14B8A6" stroke="#14B8A6"/></g><path d="M5 9 V39" fill="none" stroke="#14B8A6"/><path d="M23.9 9 V39" fill="none" stroke="#14B8A6"/><path d="M43 9 V39" fill="none" stroke="#14B8A6"/></g></svg>`,
  parts: {flash: null},
  motion: [{verb: "light", glow: "flash", hold: 260, tone: "none", sfx: "beep"}],
};
