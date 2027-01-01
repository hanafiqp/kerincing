// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-basket-x-simple",
  label: "Shopping basket x simple",
  group: "Checkout actions",
  story: "Basket swings, x shakes no",
  color: "#E5484D",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.6,
  simple: "shop-basket-x",
  line: `<g data-part="base"><path class="s n" d="M33.67 25.36 L35.08 17 L6.92 17 L9.84 34.17 L9.99 34.61 L10.44 35.42 L11.06 36.1 L11.43 36.38 L12.25 36.8 L12.69 36.94 L13.61 37.06 L26.91 37.06 L27.55 36.55 L26.44 35.41 L25.67 34.08 L25.26 32.64 L25.13 31.88 L25.14 31.14 L25.38 29.66 L25.96 28.3 L26.86 27.13 L27.39 26.61 L29.29 25.5 L30.01 25.29 L31.52 25.18 L32.25 25.19 L33 25.35 Z"/><path d="M11.32 17 L17.92 5.56 M30.68 17 L24.08 5.56"/><path d="M3.84 17 L38.16 17 M6.92 17 L9.79 33.96 L10.01 34.65 L10.22 35.08 L10.8 35.85 L11.35 36.32 L11.97 36.69 L12.65 36.93 L13.37 37.05 L27.16 37.06 M33.67 25.36 L35.08 17 M17.04 24.04 L17.04 29.76 M24.96 24.04 L24.96 29.76"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 17 L9.74 33.72 A3.96 3.96 0 0 0 13.61 37.06 H28.39 A3.96 3.96 0 0 0 32.26 33.72 L35.08 17"/><path class="i" d="M11.32 17 L17.92 5.56"/><path class="i" d="M30.68 17 L24.08 5.56"/><path class="ko i" d="M3.84 17 H38.16"/><path class="ko i" d="M17.04 24.04 V29.76"/><path class="ko i" d="M24.96 24.04 V29.76"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 17 L9.74 33.72 A3.96 3.96 0 0 0 13.61 37.06 H28.39 A3.96 3.96 0 0 0 32.26 33.72 L35.08 17" fill="#E5484D" stroke="#E5484D"/><path d="M11.32 17 L17.92 5.56" fill="none" stroke="#E5484D"/><path d="M30.68 17 L24.08 5.56" fill="none" stroke="#E5484D"/><path d="M3.84 17 H38.16" fill="none" stroke="#fff"/><path d="M17.04 24.04 V29.76" fill="none" stroke="#fff"/><path d="M24.96 24.04 V29.76" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rattle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
