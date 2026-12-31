// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pen-simple",
  label: "Pen simple",
  group: "Front desk",
  story: "Slides out and back",
  color: "#9150E0",
  simple: "pen",
  line: `<g data-part="pen"><path class="s" d="M7.03 40.97 C10.56 31.78 9.15 23.29 16.93 14.1 L25.77 11.63 L36.37 22.23 L33.9 31.07 C24.71 38.85 16.22 37.44 7.03 40.97 Z"/><path d="M25.77 11.63 L32.13 5.26 L42.74 15.87 L36.37 22.23 M7.03 40.97 L17.64 30.36"/><circle class="pt" cx="20.5" cy="27.5" r="3"/></g>`,
  glyph: `<g data-part="pen"><path class="b" d="M7.03 40.97 C10.56 31.78 9.15 23.29 16.93 14.1 L25.77 11.63 L36.37 22.23 L33.9 31.07 C24.71 38.85 16.22 37.44 7.03 40.97 Z"/><path class="i" d="M25.77 11.63 L32.13 5.26 L42.74 15.87 L36.37 22.23"/><path class="ko i" d="M7.03 40.97 L17.64 30.36"/><circle class="ko pt" cx="20.5" cy="27.5" r="3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pen"><path d="M7.03 40.97 C10.56 31.78 9.15 23.29 16.93 14.1 L25.77 11.63 L36.37 22.23 L33.9 31.07 C24.71 38.85 16.22 37.44 7.03 40.97 Z" fill="#9150E0" stroke="#9150E0"/><path d="M25.77 11.63 L32.13 5.26 L42.74 15.87 L36.37 22.23" fill="none" stroke="#9150E0"/><path d="M7.03 40.97 L17.64 30.36" fill="none" stroke="#fff"/><circle cx="20.5" cy="27.5" r="3" fill="#fff"/></g></g></svg>`,
  parts: {pen: null},
  motion: [{verb: "slide", part: "pen", by: [3, 0], hold: 380, material: "zip"}],
};
