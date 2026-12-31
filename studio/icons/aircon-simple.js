// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "aircon-simple",
  label: "Air conditioner simple",
  group: "Room",
  story: "Lights up, then slides out and back",
  color: "#2FB4D6",
  simple: "aircon",
  line: `<path class="s" d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V20.5 A5 5 0 0 1 38.5 25.5 H9.5 A5 5 0 0 1 4.5 20.5 V12 A5 5 0 0 1 9.5 7 Z"/><g data-part="flap"><path d="M13 17.5 H35"/></g><g data-part="air"><path d="M13 33 C13 36.5 10 37 10 41 M24 33 V41 M35 33 C35 36.5 38 37 38 41"/></g>`,
  glyph: `<path class="b" d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V20.5 A5 5 0 0 1 38.5 25.5 H9.5 A5 5 0 0 1 4.5 20.5 V12 A5 5 0 0 1 9.5 7 Z"/><g data-part="flap"><path class="ko i" d="M13 17.5 H35"/></g><g data-part="air"><path class="i" d="M13 33 C13 36.5 10 37 10 41"/><path class="i" d="M24 33 V41"/><path class="i" d="M35 33 C35 36.5 38 37 38 41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V20.5 A5 5 0 0 1 38.5 25.5 H9.5 A5 5 0 0 1 4.5 20.5 V12 A5 5 0 0 1 9.5 7 Z" fill="#2FB4D6" stroke="#2FB4D6"/><g data-part="flap"><path d="M13 17.5 H35" fill="none" stroke="#fff"/></g><g data-part="air"><path d="M13 33 C13 36.5 10 37 10 41" fill="none" stroke="#2FB4D6"/><path d="M24 33 V41" fill="none" stroke="#2FB4D6"/><path d="M35 33 C35 36.5 38 37 38 41" fill="none" stroke="#2FB4D6"/></g></g></svg>`,
  parts: {flap: null, air: null},
  motion: [{verb: "light", glow: "air", hold: 900, tone: "hum"}, {verb: "slide", part: "air", by: [0, 2.5], hold: 600, material: "none"}],
};
