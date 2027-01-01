// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-map-pin-simple",
  label: "School map pin simple",
  group: "Building actions",
  story: "School bell rings, pin lands",
  color: "#FFB627",
  accent: "#FF5263",
  body: "stone",
  size: 6,
  simple: "school-map-pin",
  line: `<g data-part="base"><path class="s n" d="M28.2 24.04 L4.28 24.04 L4.28 37.24 L23.25 37.24 L23.4 36.68 L23.3 36.14 L23.24 33.9 L23.69 31.06 L24.29 29.4 L25.1 27.82 L26.12 26.32 L26.93 25.42 L27.82 24.58 Z"/><path class="s n" d="M23.23 37.24 L11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 22.53 L29.47 23.42 L28.84 23.79 L27.69 24.68 L26.64 25.68 L24.96 28.01 L24.36 29.29 L23.89 30.6 L23.36 32.58 L23.23 34.61 L23.4 36.58 Z"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path d="M11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 22.57 M11.32 24.04 L4.28 24.04 L4.28 37.24 L23.25 37.24 M21 37.24 L21 30.2"/><circle class="pt" cx="21" cy="21.84" r="2.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68"/><path class="gap b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="i" d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path class="ko i" d="M21 37.24 V30.2"/><circle class="ko pt" cx="21" cy="21.84" r="2.4"/></g><path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="mark"><path class="i" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68" fill="#FFB627" stroke="#FFB627"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#FFB627" stroke="#FFB627"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64" fill="none" stroke="#FFB627"/><path d="M21 37.24 V30.2" fill="none" stroke="#fff"/><circle cx="21" cy="21.84" r="2.4" fill="#fff"/></g><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="34.6" r="2" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150}],
};
