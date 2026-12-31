// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "camera-simple",
  label: "Camera simple",
  group: "Travel",
  story: "Pops",
  color: "#9B5DE5",
  simple: "camera",
  line: `<path class="s" d="M6 17.5A4.5 4.5 0 0 1 10.5 13h4.2l2.9-4.4A3.4 3.4 0 0 1 20.4 7h7.2a3.4 3.4 0 0 1 2.8 1.6l2.9 4.4h4.2a4.5 4.5 0 0 1 4.5 4.5v18a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 35.5Z"/><g data-part="shutter"><path class="s lt" d="M31 26 A7 7 0 0 1 24 33 A7 7 0 0 1 17 26 A7 7 0 0 1 24 19 A7 7 0 0 1 31 26 Z"/></g>`,
  glyph: `<path class="b" d="M6 17.5A4.5 4.5 0 0 1 10.5 13h4.2l2.9-4.4A3.4 3.4 0 0 1 20.4 7h7.2a3.4 3.4 0 0 1 2.8 1.6l2.9 4.4h4.2a4.5 4.5 0 0 1 4.5 4.5v18a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 35.5Z"/><g data-part="shutter"><path class="ko i" d="M31 26 A7 7 0 0 1 24 33 A7 7 0 0 1 17 26 A7 7 0 0 1 24 19 A7 7 0 0 1 31 26 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 17.5A4.5 4.5 0 0 1 10.5 13h4.2l2.9-4.4A3.4 3.4 0 0 1 20.4 7h7.2a3.4 3.4 0 0 1 2.8 1.6l2.9 4.4h4.2a4.5 4.5 0 0 1 4.5 4.5v18a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 35.5Z" fill="#9B5DE5" stroke="#9B5DE5"/><g data-part="shutter"><path d="M31 26 A7 7 0 0 1 24 33 A7 7 0 0 1 17 26 A7 7 0 0 1 24 19 A7 7 0 0 1 31 26 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {shutter: null},
  motion: [{verb: "pop", part: "shutter", scale: 0.55, tone: "none", sfx: "shutter"}],
};
