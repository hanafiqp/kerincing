// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-search-simple",
  label: "Coffee cup search simple",
  group: "Kitchen & dining actions",
  story: "Cup clinks, lens looks round",
  color: "#F26B3A",
  accent: "#46C8FF",
  body: "ceramic",
  size: 0.3,
  simple: "coffee-cup-search",
  line: `<g data-part="base"><path class="s n" d="M22.47 36.24 L21 36.36 L15.72 36.36 L14.73 36.3 L13.76 36.14 L12.35 35.69 L11.04 35.01 L9.86 34.12 L8.84 33.05 L8.27 32.24 L7.59 30.93 L7.14 29.52 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 23.08 L29.41 23.73 L28.8 23.96 L28.26 24.3 L26.2 25.84 L24.6 27.84 L23.9 28.91 L23.38 30.09 L22.98 31.29 L22.69 32.52 L22.52 34.39 L22.61 35.63 Z"/><path d="M22.47 36.24 L21.25 36.36 L15.47 36.36 L14.49 36.27 L13.52 36.08 L12.81 35.87 L12.13 35.59 L11.46 35.26 L10.83 34.88 L10.23 34.44 L9.67 33.95 L9.16 33.42 L8.69 32.85 L8.14 32.03 L7.59 30.93 L7.2 29.76 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 23.33"/><path d="M29.8 19.64 L32.5 19.67 L33.23 19.8 L33.94 20.05 L34.8 20.54 L35.55 21.19 L36.15 21.99 L36.48 22.66"/><path d="M13.96 5.56 v4.4"/><path d="M22.76 5.56 v4.4"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z"/><path class="i" d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path class="i" d="M13.96 5.56 v4.4"/><path class="i" d="M22.76 5.56 v4.4"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38" fill="none" stroke="#F26B3A"/><path d="M13.96 5.56 v4.4" fill="none" stroke="#F26B3A"/><path d="M22.76 5.56 v4.4" fill="none" stroke="#F26B3A"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
