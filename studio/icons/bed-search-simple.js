// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-search-simple",
  label: "Bed search simple",
  group: "Stays",
  story: "Springs give, lens looks round",
  color: "#D6336C",
  accent: "#46C8FF",
  body: "wood",
  size: 2,
  simple: "bed-search",
  line: `<g data-part="base"><path class="s n" d="M23.32 29.76 L18.36 29.76 L18.36 20.52 L32.5 20.54 L33.48 20.71 L34.42 21.06 L35.28 21.55 L36.38 22.56 L35.77 22.61 L34.53 22.5 L32.66 22.65 L31.43 22.93 L30.22 23.32 L28.49 24.16 L25.94 26.1 L24.38 28.15 L24.03 28.68 L23.8 29.29 Z"/><path class="s" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path d="M4.28 9.96 L4.28 34.6 M4.28 29.76 L23.25 29.76"/><path d="M18.36 29.76 L18.36 20.52 L32 20.52 L32.75 20.57 L33.72 20.78 L34.19 20.96 L34.86 21.29 L35.68 21.86 L36.38 22.56"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52"/><path class="b" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path class="i" d="M4.28 9.96 v24.64"/><path class="i" d="M4.28 29.76 h33.44"/><path class="i" d="M37.72 26.68 L37.72 34.6"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52" fill="#D6336C" stroke="#D6336C"/><path d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z" fill="#D6336C" stroke="#D6336C"/><path d="M4.28 9.96 v24.64" fill="none" stroke="#D6336C"/><path d="M4.28 29.76 h33.44" fill="none" stroke="#D6336C"/><path d="M37.72 26.68 L37.72 34.6" fill="none" stroke="#D6336C"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
