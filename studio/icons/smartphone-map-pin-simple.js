// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-map-pin-simple",
  label: "Smartphone map pin simple",
  group: "Screens",
  story: "Phone buzzes, pin lands",
  color: "#0EA5E9",
  accent: "#FF5263",
  body: "glass",
  size: 0.5,
  simple: "smartphone-map-pin",
  line: `<g data-part="base"><path class="s n" d="M23.4 38.56 L15.72 38.56 L14.28 38.36 L12.94 37.77 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.53 8.55 L10.8 7.61 L11.51 6.34 L12.16 5.62 L12.94 5.03 L14.28 4.44 L15.72 4.24 L26.28 4.24 L27.25 4.33 L28.63 4.79 L29.46 5.31 L30.49 6.34 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 21.89 L30.93 22.63 L30.16 22.97 L28.74 23.85 L26.87 25.47 L25.85 26.76 L24.55 28.79 L23.71 31.02 L23.27 33.31 L23.33 35.59 L23.67 37.78 Z"/><path d="M23.58 38.56 L15.72 38.56 L14.99 38.51 L14.28 38.36 L13.81 38.2 L13.15 37.89 L12.74 37.64 L12.16 37.18 L11.66 36.65 L11.36 36.26 L11.11 35.85 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.58 8.31 L10.71 7.84 L10.99 7.17 L11.36 6.54 L11.66 6.15 L12.16 5.62 L12.74 5.16 L13.37 4.79 L14.04 4.51 L14.51 4.38 L15.23 4.26 L26.77 4.26 L27.49 4.38 L28.19 4.6 L28.85 4.91 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.36 8.08 L31.51 8.79 L31.56 9.52 L31.56 22.14"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="mark"><path class="i" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="34.6" r="2" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150}],
};
