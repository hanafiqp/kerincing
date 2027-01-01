// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-arrow-down-simple",
  label: "Gauge arrow down simple",
  group: "Chart actions",
  story: "Needle swings, arrow darts",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-arrow-down",
  line: `<g data-part="base"><path class="liq" d="M7.36 33.72 L6.49 32.21 L5.78 30.61 L5.45 29.66 L5.19 28.7 L4.86 26.98 L4.73 25.24 L4.78 23.49 L4.89 22.5 L5.06 21.52 L5.51 19.83 L6.13 18.2 L6.93 16.64 L7.89 15.18 L8.51 14.39 L9.17 13.65 L10.44 12.44 L11.83 11.38 L12.67 10.84 L13.54 10.36 L15.14 9.64 L16.8 9.1 L18.51 8.74 L20.25 8.57 L21.25 8.55 L22.25 8.6 L23.98 8.83 L24.96 9.04 L25.92 9.31 L27.55 9.93 L29.11 10.72 L29.96 11.24 L30.78 11.82 L32.12 12.94 L33.33 14.2 L33.96 14.98 L34.54 15.79 L35.43 17.3 L36.16 18.89 L36.71 20.55 L36.94 21.52 L37.11 22.5"/><path class="liq" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72"/><path class="i o" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i o" d="M36.5 29 V43"/><path class="i o" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M21 24.92 L28.48 16.56" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="21" cy="24.92" r="3.4" fill="#FF5F57"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
