// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shopping-bag-simple",
  label: "Shopping bag simple",
  group: "Shopping",
  story: "Swings",
  color: "#FF8A3D",
  accent: "#7C5CFA",
  simple: "shopping-bag",
  line: `<g data-part="bag"><path class="s" d="M10.5 16h27a2.5 2.5 0 0 1 2.5 2.2l2 19.3a4 4 0 0 1-4 4.5H10a4 4 0 0 1-4-4.5l2-19.3A2.5 2.5 0 0 1 10.5 16Z"/><path d="M16.5 23.5v-10a7.5 7.5 0 0 1 15 0v10"/></g>`,
  glyph: `<g data-part="bag"><path class="b" d="M10.5 16h27a2.5 2.5 0 0 1 2.5 2.2l2 19.3a4 4 0 0 1-4 4.5H10a4 4 0 0 1-4-4.5l2-19.3A2.5 2.5 0 0 1 10.5 16Z"/><path class="i" d="M16.5 15.5 L16.52 13.01 L16.64 12.04 L16.76 11.56 L17.07 10.63 L17.27 10.18 L17.76 9.33 L18.36 8.55 L19.05 7.86 L19.83 7.26 L20.68 6.77 L21.13 6.57 L22.06 6.26 L23.02 6.06 L23.51 6.02 L24.49 6.02 L24.98 6.06 L25.94 6.26 L26.87 6.57 L27.75 7 L28.57 7.55 L29.3 8.2 L29.95 8.93 L30.24 9.33 L30.73 10.18 L30.93 10.63 L31.24 11.56 L31.36 12.04 L31.48 13.01 L31.5 16"/><path class="ko i" d="M16.5 23.5 L16.5 15.5"/><path class="ko i" d="M31.5 16 L31.5 23.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bag"><path d="M10.5 16h27a2.5 2.5 0 0 1 2.5 2.2l2 19.3a4 4 0 0 1-4 4.5H10a4 4 0 0 1-4-4.5l2-19.3A2.5 2.5 0 0 1 10.5 16Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M16.5 15.5 L16.52 13.01 L16.64 12.04 L16.76 11.56 L17.07 10.63 L17.27 10.18 L17.76 9.33 L18.36 8.55 L19.05 7.86 L19.83 7.26 L20.68 6.77 L21.13 6.57 L22.06 6.26 L23.02 6.06 L23.51 6.02 L24.49 6.02 L24.98 6.06 L25.94 6.26 L26.87 6.57 L27.75 7 L28.57 7.55 L29.3 8.2 L29.95 8.93 L30.24 9.33 L30.73 10.18 L30.93 10.63 L31.24 11.56 L31.36 12.04 L31.48 13.01 L31.5 16" fill="none" stroke="#FF8A3D"/><path d="M16.5 23.5 L16.5 15.5" fill="none" stroke="#fff"/><path d="M31.5 16 L31.5 23.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {bag: null},
  motion: [{verb: "ring", part: "bag", pivot: [24, 7], amp: 4.5, cycles: 2, tone: "none", sfx: "rustle"}],
};
