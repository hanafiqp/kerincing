// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-landing-simple",
  label: "Landing simple",
  group: "Airport",
  story: "Glides down onto the runway",
  color: "#36B0F0",
  simple: "airplane-landing",
  line: `<g data-part="plane"><path class="s" d="M8.75 10.03 L12.66 11.61 L14.83 17.24 L21.64 19.99 L21.77 7.89 L26.32 9.72 L30.27 23.48 L37.54 26.41 C40.54 27.63 41.5 29.7 40.76 31.52 C40.03 33.34 37.9 34.17 34.9 32.96 L11.73 23.6 C9.55 22.71 8.46 21.22 8.45 18.89 Z"/></g><path d="M6 42 H42"/>`,
  glyph: `<g data-part="plane"><path class="b" d="M8.75 10.03 L12.66 11.61 L14.83 17.24 L21.64 19.99 L21.77 7.89 L26.32 9.72 L30.27 23.48 L37.54 26.41 C40.54 27.63 41.5 29.7 40.76 31.52 C40.03 33.34 37.9 34.17 34.9 32.96 L11.73 23.6 C9.55 22.71 8.46 21.22 8.45 18.89 Z"/></g><path class="i" d="M6 42 H42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="plane"><path d="M8.75 10.03 L12.66 11.61 L14.83 17.24 L21.64 19.99 L21.77 7.89 L26.32 9.72 L30.27 23.48 L37.54 26.41 C40.54 27.63 41.5 29.7 40.76 31.52 C40.03 33.34 37.9 34.17 34.9 32.96 L11.73 23.6 C9.55 22.71 8.46 21.22 8.45 18.89 Z" fill="#36B0F0" stroke="#36B0F0"/></g><path d="M6 42 H42" fill="none" stroke="#36B0F0"/></g></svg>`,
  parts: {plane: null},
  motion: [{verb: "slide", part: "plane", by: [-4, -2.5], hold: 320, material: "none", sfx: "jet"}],
};
