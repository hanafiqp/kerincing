// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-off-simple",
  label: "Save off simple",
  group: "Basic documents",
  story: "Shutter clicks, line strikes it out",
  color: "#E64980",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.6,
  simple: "save-off",
  line: `<path class="s" d="M15.25 6 L31 6 L32.05 7.05 L42 17 L42 32.75"/><path class="s" d="M32.75 42 L10.75 41.99 L10.02 41.9 L9.09 41.62 L8.22 41.16 L7.46 40.54 L6.84 39.78 L6.48 39.14 L6.15 38.21 L6.01 37.25 L6 15.25"/><path d="M15 42 L15 29 L19.75 29"/><g data-part="shutter"><path d="M25.25 16 L28 16 L28 6"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M11 6 H31 L42 17 V37 A5 5 0 0 1 37 42 H11 A5 5 0 0 1 6 37 V11 A5 5 0 0 1 11 6 Z"/><g data-part="shutter"><path class="ko i" d="M16 6 V16 H28 V6"/></g><path class="ko i" d="M15 42 V29 H33 V42"/><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 6 H31 L42 17 V37 A5 5 0 0 1 37 42 H11 A5 5 0 0 1 6 37 V11 A5 5 0 0 1 11 6 Z" fill="#E64980" stroke="#E64980"/><g data-part="shutter"><path d="M16 6 V16 H28 V6" fill="none" stroke="#fff"/></g><path d="M15 42 V29 H33 V42" fill="none" stroke="#fff"/><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {shutter: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
