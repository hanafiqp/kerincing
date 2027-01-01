// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gift-card-off-simple",
  label: "Gift card off simple",
  group: "Checkout actions",
  story: "Ribbon shakes, line strikes it out",
  color: "#E546A8",
  accent: "#FF5263",
  body: "paper",
  size: 0.1,
  simple: "gift-card-off",
  line: `<g data-part="base"><path class="s" d="M32.75 42 L10 41.98 L9.03 41.82 L8.09 41.49 L7.22 41.02 L6.62 40.58 L6.26 40.24 L5.92 39.88 L5.48 39.28 L5.01 38.41 L4.68 37.47 L4.52 36.5 L4.51 21.75 L4.58 21.01 L4.75 20.29 L5.01 19.59 L5.35 18.93 L5.92 18.12 L6.44 17.59 L7.01 17.12 L7.64 16.72"/><path class="s n" d="M19.22 10.02 L19.98 8.36 L20.91 7.05 L21.45 6.55 L22.02 6.14 L22.96 5.74 L23.64 5.62 L24.49 5.62 L25.93 5.97 L27.21 6.71 L28.24 7.78 L28.73 8.64 L29.15 10.06 L29.19 11.05 L28.91 12.5 L28.5 13.4 L27.59 14.56 L26.81 15.17 L25.47 15.79 L24.98 15.91 L24.56 15.62 L19.71 10.67 Z"/><path d="M25.25 16 L37.5 16 L38.24 16.05 L39.21 16.25 L40.14 16.61 L40.99 17.12 L41.74 17.76 L42.38 18.51 L42.89 19.36 L43.25 20.29 L43.45 21.26 L43.5 22 L43.5 34.25"/><path d="M18 27.25 L18 42 M19.22 10.02 L19.58 9.15 L19.98 8.36 L20.43 7.66 L20.79 7.2 L21.31 6.66 L21.73 6.33 L22.32 5.98 L22.8 5.79 L23.47 5.63 L24 5.6 L24.74 5.65 L25.47 5.81 L26.16 6.07 L26.6 6.3 L27.21 6.71 L27.76 7.21 L28.09 7.59 L28.5 8.2 L28.83 8.87 L29.05 9.57 L29.18 10.31 L29.19 11.05 L29.11 11.78 L28.99 12.27 L28.73 12.96 L28.37 13.61 L27.93 14.21 L27.41 14.73 L26.81 15.17 L26.16 15.53 L25.7 15.71 L24.98 15.91"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.5 16 H37.5 A6 6 0 0 1 43.5 22 V36 A6 6 0 0 1 37.5 42 H10.5 A6 6 0 0 1 4.5 36 V22 A6 6 0 0 1 10.5 16 Z"/><path class="gap b" d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18"/><path class="b" d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18"/><path class="ko i" d="M18 16 V42"/><path class="ko i" d="M28.5 33 H35"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.5 16 H37.5 A6 6 0 0 1 43.5 22 V36 A6 6 0 0 1 37.5 42 H10.5 A6 6 0 0 1 4.5 36 V22 A6 6 0 0 1 10.5 16 Z" fill="#E546A8" stroke="#E546A8"/><path d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M18 16 H12 A5.2 5.2 0 0 1 12 5.6 C15.5 5.6 17.5 10 18 16 C18.5 10 20.5 5.6 24 5.6 A5.2 5.2 0 0 1 24 16 H18" fill="#E546A8" stroke="#E546A8"/><path d="M18 16 V42" fill="none" stroke="#fff"/><path d="M28.5 33 H35" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
