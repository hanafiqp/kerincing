// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "graduation-cap-dollar-simple",
  label: "Graduation cap dollar simple",
  group: "Money states",
  story: "Cap is thrown, dollar chimes",
  color: "#5B6BB5",
  accent: "#2FC274",
  body: "cloth",
  size: 0.2,
  simple: "graduation-cap-dollar",
  line: `<g data-part="base0"><path class="s" d="M21 9.08 L3.4 17 L21 24.92 L21.23 24.82 L38.6 17 L21 9.08 Z"/><path d="M10.44 20.52 L10.44 29.32 L11.72 30.51 L13.08 31.5 L13.89 31.98 L14.72 32.41 L16.24 33 L17.14 33.26 L18.07 33.46 L20 33.69 L22 33.69 L23.93 33.46 L25.54 33.07 M31.56 23.7 L31.56 20.52 M38.6 17 L38.6 21.72"/></g><g data-part="mark"><path class="liq" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41 M36.5 27.8 V30 M36.5 43.4 V45.6"/></g>`,
  glyph: `<g data-part="base0"><path class="b" d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z"/><path class="i" d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52"/><path class="i" d="M38.6 17 v9.68"/></g><path class="gap i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="gap i" d="M36.5 27.8 V30"/><path class="gap i" d="M36.5 43.4 V45.6"/><g data-part="mark"><path class="i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="i" d="M36.5 27.8 V30"/><path class="i" d="M36.5 43.4 V45.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base0"><path d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52" fill="none" stroke="#5B6BB5"/><path d="M38.6 17 v9.68" fill="none" stroke="#5B6BB5"/></g><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 27.8 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#2FC274"/><path d="M36.5 27.8 V30" fill="none" stroke="#2FC274"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base0: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.6], hold: 50, sfx: "cheer", part: "base0"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "coin", delay: 150}],
};
