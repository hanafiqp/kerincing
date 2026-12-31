// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "screwdriver-simple",
  label: "Screwdriver simple",
  group: "Tools",
  story: "Slides out and back",
  color: "#FF4D5A",
  accent: "#B4C3D8",
  simple: "screwdriver",
  line: `<g data-part="driver"><path class="s" d="M20.11 23.65 L21.53 15.87 L31.78 5.62 C33.93 3.47 37.41 3.47 39.56 5.62 L42.38 8.44 C44.53 10.59 44.53 14.07 42.38 16.22 L32.13 26.47 L24.35 27.89 Z"/><path class="s" d="M11.77 35.1 L6.61 38 L10 41.39 L12.9 36.23 Z"/><path d="M22.23 25.77 L11.27 36.73"/></g>`,
  glyph: `<g data-part="driver"><path class="b" d="M20.11 23.65 L21.53 15.87 L31.78 5.62 C33.93 3.47 37.41 3.47 39.56 5.62 L42.38 8.44 C44.53 10.59 44.53 14.07 42.38 16.22 L32.13 26.47 L24.35 27.89 Z"/><path class="b" d="M11.77 35.1 L6.61 38 L10 41.39 L12.9 36.23 Z"/><path class="i" d="M22.23 25.77 L11.27 36.73"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="driver"><path d="M20.11 23.65 L21.53 15.87 L31.78 5.62 C33.93 3.47 37.41 3.47 39.56 5.62 L42.38 8.44 C44.53 10.59 44.53 14.07 42.38 16.22 L32.13 26.47 L24.35 27.89 Z" fill="#FF4D5A" stroke="#FF4D5A"/><path d="M11.77 35.1 L6.61 38 L10 41.39 L12.9 36.23 Z" fill="#FF4D5A" stroke="#FF4D5A"/><path d="M22.23 25.77 L11.27 36.73" fill="none" stroke="#FF4D5A"/></g></g></svg>`,
  parts: {driver: null},
  motion: [{verb: "slide", part: "driver", by: [-2, 2], hold: 80, material: "none", sfx: "rasp"}, {verb: "slide", part: "driver", by: [-2, 2], hold: 80, material: "none", sfx: "rasp", delay: 700}],
};
