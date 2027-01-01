// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-eye-simple",
  label: "Map eye simple",
  group: "Places on the map",
  story: "Map flutters, eye blinks",
  color: "#F6A24A",
  accent: "#3F9BFF",
  body: "paper",
  size: 1.1,
  simple: "map-eye",
  line: `<g data-part="base"><path class="s n" d="M26.72 27.04 L26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L21.23 34.25 L21.82 33.96 L22.73 32.3 L22.83 31.96 L23.72 30.79 L24.27 29.9 L25.23 28.88 L25.63 28.33 L25.91 28.12 L26.34 27.61 L26.64 27.42 Z"/><path class="s n" d="M26.72 27.04 L26.72 10.84 L36.84 6.44 L36.84 23.13 L36.4 23.6 L35.54 23.54 L34.26 23.69 L31.34 24.46 L29.8 25.24 L29.37 25.39 L28.31 26.15 L27.91 26.35 L27.25 26.94 Z"/><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L21.46 34.34 M15.28 6.44 L15.28 31.96"/><path d="M26.72 27.19 L26.72 10.84 L36.84 6.44 L36.84 23.29"/></g><g data-part="mark"><path class="s ac" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36"/><path class="gap b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="ko i" d="M15.28 6.44 V31.96"/></g><path class="gap b" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><path class="gap b" d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z"/><g data-part="mark"><path class="i" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36" fill="#F6A24A" stroke="#F6A24A"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#F6A24A" stroke="#F6A24A"/><path d="M15.28 6.44 V31.96" fill="none" stroke="#fff"/></g><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="none" stroke="#3F9BFF"/><circle cx="36.5" cy="36.5" r="2.2" fill="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "view", delay: 150}],
};
