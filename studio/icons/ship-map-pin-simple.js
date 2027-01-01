// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ship-map-pin-simple",
  label: "Ship map pin simple",
  group: "Rides",
  story: "Ship rocks, pin lands",
  color: "#4F7BFF",
  accent: "#FF5263",
  body: "metal",
  size: 9,
  simple: "ship-map-pin",
  line: `<g data-part="base"><path class="s n" d="M23.94 29.32 L8.24 29.32 L4.72 20.96 L21 15.68 L37.28 20.96 L36.59 21.35 L35.26 21.4 L33.94 21.57 L32.02 22.13 L31.39 22.35 L29.62 23.23 L28.53 23.98 L27.53 24.81 L26.21 26.24 L25.42 27.25 L24.56 28.95 Z"/><path d="M8.24 29.32 L4.72 20.96 L21 15.68 L37.28 20.96 L37.18 21.19 M10.88 18.76 L10.88 9.52 L31.12 9.52 L31.12 18.76 M21 9.52 L21 4.68"/><path d="M4.28 36.36 L5.54 36.27 L6.56 36.01 L7.4 35.65 L9.16 34.6 L9.96 34.2 L10.51 34.01 L11.13 33.85 L12.36 33.72 L13.18 33.74 L13.9 33.81 L14.53 33.94 L15.09 34.12 L16.05 34.57 L18.05 35.75 L18.73 36.03 L19.31 36.19 L20.21 36.33 L21.28 36.36 L22.26 36.27 L23.27 36.03"/></g><g data-part="mark"><path class="s ac" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z"/><path class="i" d="M10.88 18.76 V9.52 h20.24 V18.76"/><path class="i" d="M21 9.52 V4.68"/><path class="i" d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64"/></g><path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="mark"><path class="i" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 29.32 L4.72 20.96 L21 15.68 l16.28 5.28 l-3.52 8.36 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M10.88 18.76 V9.52 h20.24 V18.76" fill="none" stroke="#4F7BFF"/><path d="M21 9.52 V4.68" fill="none" stroke="#4F7BFF"/><path d="M4.28 36.36 c4.14 0 4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64 s4.14 -2.64 8.36 -2.64 s4.14 2.64 8.36 2.64" fill="none" stroke="#4F7BFF"/></g><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="34.6" r="2" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "ship-horn", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150}],
};
