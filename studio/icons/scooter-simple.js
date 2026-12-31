// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scooter-simple",
  label: "Scooter simple",
  group: "Vehicles",
  story: "Slides out and back",
  color: "#5CCB8A",
  simple: "scooter",
  line: `<g data-part="scooter"><path class="s" d="M16.5 37 A5.5 5.5 0 0 1 11 42.5 A5.5 5.5 0 0 1 5.5 37 A5.5 5.5 0 0 1 11 31.5 A5.5 5.5 0 0 1 16.5 37 Z"/><path class="s" d="M43 37 A5.5 5.5 0 0 1 37.5 42.5 A5.5 5.5 0 0 1 32 37 A5.5 5.5 0 0 1 37.5 31.5 A5.5 5.5 0 0 1 43 37 Z"/><path d="M26 7.5 H31.5 L36 31.5 M33.2 16.5 C34 28 31 37 26 37 H16.5 M4.5 29 C4.5 23 8 19 14 19 H22 L24.5 37"/></g>`,
  glyph: `<g data-part="scooter"><path class="b" d="M16.5 37 A5.5 5.5 0 0 1 11 42.5 A5.5 5.5 0 0 1 5.5 37 A5.5 5.5 0 0 1 11 31.5 A5.5 5.5 0 0 1 16.5 37 Z"/><path class="b" d="M43 37 A5.5 5.5 0 0 1 37.5 42.5 A5.5 5.5 0 0 1 32 37 A5.5 5.5 0 0 1 37.5 31.5 A5.5 5.5 0 0 1 43 37 Z"/><path class="i" d="M26 7.5 H31.5 L36 31.5"/><path class="i" d="M33.2 16.5 C34 28 31 37 26 37 H16.5"/><path class="i" d="M4.5 29 C4.5 23 8 19 14 19 H22 L24.5 37"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="scooter"><path d="M16.5 37 A5.5 5.5 0 0 1 11 42.5 A5.5 5.5 0 0 1 5.5 37 A5.5 5.5 0 0 1 11 31.5 A5.5 5.5 0 0 1 16.5 37 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M43 37 A5.5 5.5 0 0 1 37.5 42.5 A5.5 5.5 0 0 1 32 37 A5.5 5.5 0 0 1 37.5 31.5 A5.5 5.5 0 0 1 43 37 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M26 7.5 H31.5 L36 31.5" fill="none" stroke="#5CCB8A"/><path d="M33.2 16.5 C34 28 31 37 26 37 H16.5" fill="none" stroke="#5CCB8A"/><path d="M4.5 29 C4.5 23 8 19 14 19 H22 L24.5 37" fill="none" stroke="#5CCB8A"/></g></g></svg>`,
  parts: {scooter: null},
  motion: [{verb: "slide", part: "scooter", by: [2.5, 0], hold: 420, material: "none", sfx: "engine"}],
};
