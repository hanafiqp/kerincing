// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-basket-arrow-up-simple",
  label: "Shopping basket arrow up simple",
  group: "Checkout actions",
  story: "Basket swings, arrow darts",
  color: "#E5484D",
  accent: "#2FC274",
  body: "plastic",
  size: 0.6,
  simple: "shop-basket-arrow-up",
  line: `<g data-part="base"><path class="s n" d="M34 23.39 L35.08 17 L6.92 17 L9.84 34.17 L9.99 34.61 L10.44 35.42 L11.06 36.1 L11.83 36.62 L12.69 36.94 L13.61 37.06 L23.96 37.06 L24.21 36.36 L24.13 34.95 L24.41 33.57 L25.39 31.7 L27.28 29.71 L31.05 25.95 L32.72 24.42 L33.35 23.93 Z"/><path d="M11.32 17 L17.92 5.56 M30.68 17 L24.08 5.56"/><path d="M3.84 17 L38.16 17 M6.92 17 L9.79 33.96 L10.11 34.87 L10.64 35.67 L11.16 36.18 L11.76 36.58 L12.42 36.86 L13.13 37.03 L13.61 37.06 L24.2 37.06 M34 23.39 L35.08 17 M17.04 24.04 L17.04 29.76 M24.96 24.04 L24.96 29.76"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 17 L9.74 33.72 A3.96 3.96 0 0 0 13.61 37.06 H28.39 A3.96 3.96 0 0 0 32.26 33.72 L35.08 17"/><path class="i" d="M11.32 17 L17.92 5.56"/><path class="i" d="M30.68 17 L24.08 5.56"/><path class="ko i" d="M3.84 17 H38.16"/><path class="ko i" d="M17.04 24.04 V29.76"/><path class="ko i" d="M24.96 24.04 V29.76"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 17 L9.74 33.72 A3.96 3.96 0 0 0 13.61 37.06 H28.39 A3.96 3.96 0 0 0 32.26 33.72 L35.08 17" fill="#E5484D" stroke="#E5484D"/><path d="M11.32 17 L17.92 5.56" fill="none" stroke="#E5484D"/><path d="M30.68 17 L24.08 5.56" fill="none" stroke="#E5484D"/><path d="M3.84 17 H38.16" fill="none" stroke="#fff"/><path d="M17.04 24.04 V29.76" fill="none" stroke="#fff"/><path d="M24.96 24.04 V29.76" fill="none" stroke="#fff"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rattle", part: "base"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
