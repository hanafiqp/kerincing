// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-takeoff-simple",
  label: "Takeoff simple",
  group: "Airport",
  story: "Noses up and climbs away",
  color: "#4C8DFF",
  simple: "airplane-takeoff",
  line: `<g data-part="plane"><path class="s" d="M4.66 23.3 L8.62 21.86 L14 24.6 L20.9 22.08 L12.9 13 L17.51 11.33 L29.65 18.9 L37.02 16.22 C40.06 15.11 42.16 16.02 42.83 17.86 C43.5 19.7 42.47 21.74 39.43 22.85 L15.95 31.4 C13.74 32.2 11.93 31.82 10.36 30.09 Z"/></g><path d="M6 41.5 H42"/>`,
  glyph: `<g data-part="plane"><path class="b" d="M4.66 23.3 L8.62 21.86 L14 24.6 L20.9 22.08 L12.9 13 L17.51 11.33 L29.65 18.9 L37.02 16.22 C40.06 15.11 42.16 16.02 42.83 17.86 C43.5 19.7 42.47 21.74 39.43 22.85 L15.95 31.4 C13.74 32.2 11.93 31.82 10.36 30.09 Z"/></g><path class="i" d="M6 41.5 H42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="plane"><path d="M4.66 23.3 L8.62 21.86 L14 24.6 L20.9 22.08 L12.9 13 L17.51 11.33 L29.65 18.9 L37.02 16.22 C40.06 15.11 42.16 16.02 42.83 17.86 C43.5 19.7 42.47 21.74 39.43 22.85 L15.95 31.4 C13.74 32.2 11.93 31.82 10.36 30.09 Z" fill="#4C8DFF" stroke="#4C8DFF"/></g><path d="M6 41.5 H42" fill="none" stroke="#4C8DFF"/></g></svg>`,
  parts: {plane: null},
  motion: [{verb: "open", sfx: "jet", part: "plane", hinge: [10, 30], angle: -8, lift: [3, -5], hold: 520, material: "soft"}],
};
