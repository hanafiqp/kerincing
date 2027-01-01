// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hanger-search-simple",
  label: "Hanger search simple",
  group: "Laundry & cleaning actions",
  story: "Hanger swings, lens looks round",
  color: "#12B886",
  accent: "#46C8FF",
  body: "wood",
  size: 0.3,
  simple: "hanger-search",
  line: `<g data-part="base"><path class="s n" d="M22.23 34.6 L6.48 34.6 L5.64 34.48 L5.27 34.35 L4.66 33.94 L4.2 33.38 L3.92 32.73 L3.81 32.02 L3.89 31.29 L4.17 30.59 L4.39 30.26 L4.98 29.67 L21 18.76 L28.39 23.8 L28.16 24.38 L26.11 25.93 L24.83 27.53 L23.96 28.8 L23.33 30.2 L22.86 31.65 L22.54 33.63 L22.55 34.14 Z"/><path d="M16.16 9.96 L16.22 9.22 L16.39 8.5 L16.78 7.59 L17.19 6.97 L17.7 6.42 L18.49 5.82 L19.15 5.49 L19.85 5.26 L20.83 5.12 L21.58 5.15 L22.31 5.3 L23 5.55 L23.65 5.91 L24.24 6.37 L24.91 7.1 L25.3 7.73 L25.5 8.18 L25.72 8.89 L25.84 9.88 L25.75 10.86 L25.47 11.81 L25.14 12.47 L24.7 13.08 L24.36 13.44 L23.79 13.91 L23.15 14.29 L22.46 14.57 L21.74 14.74 L21 14.8 L21 18.76 M22.37 34.6 L6.48 34.6 L5.84 34.53 L5.27 34.35 L4.8 34.05 L4.41 33.68 L4.04 33.07 L3.84 32.38 L3.81 31.84 L3.94 31.11 L4.17 30.59 L4.51 30.1 L4.98 29.67 L21 18.76 L28.6 23.94"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z"/><path class="i" d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z" fill="#12B886" stroke="#12B886"/><path d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76" fill="none" stroke="#12B886"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
