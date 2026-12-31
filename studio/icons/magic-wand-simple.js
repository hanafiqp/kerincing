// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "magic-wand-simple",
  label: "Magic wand simple",
  group: "Editing & text",
  story: "Sways, then pops",
  color: "#8A5CFF",
  accent: "#FFC93C",
  simple: "magic-wand",
  line: `<g data-part="wand"><path class="s" d="M6.68 34.96 L25.41 16.22 C26.39 15.25 27.97 15.25 28.95 16.22 L31.78 19.05 C32.75 20.03 32.75 21.61 31.78 22.59 L13.04 41.32 C12.06 42.3 10.48 42.3 9.5 41.32 L6.68 38.5 C5.7 37.52 5.7 35.94 6.68 34.96 Z"/><path d="M21.17 20.46 L27.54 26.83"/></g><g data-part="sparks"><path d="M14 5.5 V14.5 M9.5 10 H18.5 M38 29.5 V38.5 M33.5 34 H42.5"/><circle class="pt" cx="41" cy="8" r="2.8"/></g>`,
  glyph: `<g data-part="wand"><path class="b" d="M6.68 34.96 L25.41 16.22 C26.39 15.25 27.97 15.25 28.95 16.22 L31.78 19.05 C32.75 20.03 32.75 21.61 31.78 22.59 L13.04 41.32 C12.06 42.3 10.48 42.3 9.5 41.32 L6.68 38.5 C5.7 37.52 5.7 35.94 6.68 34.96 Z"/><path class="ko i" d="M21.17 20.46 L27.54 26.83"/></g><g data-part="sparks"><path class="i" d="M14 5.5 V14.5"/><path class="i" d="M9.5 10 H18.5"/><path class="i" d="M38 29.5 V38.5"/><path class="i" d="M33.5 34 H42.5"/><circle class="pt" cx="41" cy="8" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="wand"><path d="M6.68 34.96 L25.41 16.22 C26.39 15.25 27.97 15.25 28.95 16.22 L31.78 19.05 C32.75 20.03 32.75 21.61 31.78 22.59 L13.04 41.32 C12.06 42.3 10.48 42.3 9.5 41.32 L6.68 38.5 C5.7 37.52 5.7 35.94 6.68 34.96 Z" fill="#8A5CFF" stroke="#8A5CFF"/><path d="M21.17 20.46 L27.54 26.83" fill="none" stroke="#fff"/></g><g data-part="sparks"><path d="M14 5.5 V14.5" fill="none" stroke="#8A5CFF"/><path d="M9.5 10 H18.5" fill="none" stroke="#8A5CFF"/><path d="M38 29.5 V38.5" fill="none" stroke="#8A5CFF"/><path d="M33.5 34 H42.5" fill="none" stroke="#8A5CFF"/><circle cx="41" cy="8" r="2.8" fill="#8A5CFF"/></g></g></svg>`,
  parts: {wand: null, sparks: null},
  motion: [{verb: "ring", part: "wand", pivot: [8.5, 40.5], style: "swing", amp: 6, cycles: 2, tone: "none", sfx: "sparkle"}, {verb: "pop", part: "sparks", scale: 1.12, delay: 160, beats: 2, gap: 160, tone: "none"}],
};
