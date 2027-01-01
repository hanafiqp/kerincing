// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-basket-search-simple",
  label: "Shopping basket search simple",
  group: "Checkout actions",
  story: "Basket swings, lens looks round",
  color: "#E5484D",
  accent: "#46C8FF",
  body: "plastic",
  size: 0.6,
  simple: "shop-basket-search",
  line: `<g data-part="base"><path class="s n" d="M34.17 22.41 L35.08 17 L6.92 17 L9.74 33.72 L9.99 34.61 L10.44 35.42 L11.06 36.1 L11.43 36.38 L12.25 36.8 L13.15 37.03 L22.48 37.06 L22.7 36.24 L22.61 33.79 L22.8 32.14 L22.97 31.32 L23.2 30.5 L23.88 28.94 L24.83 27.53 L25.86 26.17 L27.19 25.1 L28.57 24.1 L30.1 23.38 L31.7 22.84 L33.36 22.59 Z"/><path d="M11.32 17 L17.92 5.56 M30.68 17 L24.08 5.56"/><path d="M3.84 17 L38.16 17 M6.92 17 L9.79 33.96 L10.11 34.87 L10.49 35.48 L11.16 36.18 L11.76 36.58 L12.42 36.86 L13.13 37.03 L13.61 37.06 L22.72 37.06 M34.17 22.41 L35.08 17 M17.04 24.04 L17.04 29.76 M24.96 24.04 L24.96 27.02"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 17 L9.74 33.72 A3.96 3.96 0 0 0 13.61 37.06 H28.39 A3.96 3.96 0 0 0 32.26 33.72 L35.08 17"/><path class="i" d="M11.32 17 L17.92 5.56"/><path class="i" d="M30.68 17 L24.08 5.56"/><path class="ko i" d="M3.84 17 H38.16"/><path class="ko i" d="M17.04 24.04 V29.76"/><path class="ko i" d="M24.96 24.04 V29.76"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 17 L9.74 33.72 A3.96 3.96 0 0 0 13.61 37.06 H28.39 A3.96 3.96 0 0 0 32.26 33.72 L35.08 17" fill="#E5484D" stroke="#E5484D"/><path d="M11.32 17 L17.92 5.56" fill="none" stroke="#E5484D"/><path d="M30.68 17 L24.08 5.56" fill="none" stroke="#E5484D"/><path d="M3.84 17 H38.16" fill="none" stroke="#fff"/><path d="M17.04 24.04 V29.76" fill="none" stroke="#fff"/><path d="M24.96 24.04 V29.76" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rattle", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
