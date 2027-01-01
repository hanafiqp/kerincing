// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cutlery-search-simple",
  label: "Cutlery search simple",
  group: "Everyday actions",
  story: "Fork taps, lens looks round",
  color: "#4C9BF5",
  body: "metal",
  size: 0.3,
  simple: "cutlery-search",
  line: `<g data-part="base"><path class="liq" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56 M13.52 5.56 v31.68"/><path class="liq" d="M32 22.52 L32 5.56 L30.84 6.21 L29.78 6.97 L28.82 7.84 L27.97 8.82 L27.22 9.89 L26.58 11.07 L26.05 12.34 L25.56 13.94 L25.18 15.93 L25 17.79 L24.96 18.91 L24.96 24.92 L27.14 24.92"/></g><g data-part="mark"><path class="liq" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56"/><path class="i o" d="M13.52 5.56 v31.68"/><path class="i o" d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i o" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i o" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M13.52 5.56 v31.68" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
