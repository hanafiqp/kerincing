// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "crescent-star-simple",
  label: "Crescent star simple",
  group: "Faith",
  story: "Glows at night",
  color: "#2FC274",
  accent: "#FFBE2E",
  body: "metal",
  size: 0.6,
  simple: "crescent-star",
  line: `<g data-part="moon"><path class="s" d="M39.5 29A17 17 0 1 1 20.5 8.5 13.5 13.5 0 0 0 39.5 29Z"/></g><g data-part="star"><path class="s" d="M36.5 7.5 L38 11.4 L42.2 11.7 L39 14.4 L40 18.5 L36.5 16.2 L33 18.5 L34 14.4 L30.8 11.7 L35 11.4 Z"/></g>`,
  glyph: `<g data-part="moon"><path class="b" d="M39.5 29A17 17 0 1 1 20.5 8.5 13.5 13.5 0 0 0 39.5 29Z"/></g><g data-part="star"><path class="b" d="M36.5 7.5 L38 11.4 L42.2 11.7 L39 14.4 L40 18.5 L36.5 16.2 L33 18.5 L34 14.4 L30.8 11.7 L35 11.4 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="moon"><path d="M39.5 29A17 17 0 1 1 20.5 8.5 13.5 13.5 0 0 0 39.5 29Z" fill="#2FC274" stroke="#2FC274"/></g><g data-part="star"><path d="M36.5 7.5 L38 11.4 L42.2 11.7 L39 14.4 L40 18.5 L36.5 16.2 L33 18.5 L34 14.4 L30.8 11.7 L35 11.4 Z" fill="#2FC274" stroke="#2FC274"/></g></g></svg>`,
  parts: {moon: null, star: null},
  motion: [{verb: "pop", part: "star", scale: 1.24, sfx: "sparkle"}, {verb: "ring", part: "moon", pivot: [24, 24], amp: 6, cycles: 2, tone: "none", sfx: "none"}],
};
