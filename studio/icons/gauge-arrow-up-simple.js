// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-arrow-up-simple",
  label: "Gauge arrow up simple",
  group: "Chart actions",
  story: "Needle swings, arrow darts",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-arrow-up",
  line: `<g data-part="base"><path class="liq" d="M7.36 33.72 L6.49 32.21 L6.06 31.3 L5.69 30.37 L5.38 29.42 L5.13 28.46 L4.83 26.74 L4.75 25.74 L4.72 24.74 L4.82 23 L5.11 21.27 L5.59 19.59 L6.24 17.97 L6.69 17.08 L7.19 16.21 L8.19 14.78 L9.34 13.47 L10.63 12.28 L11.42 11.67 L12.25 11.11 L13.1 10.6 L13.99 10.14 L15.61 9.47 L17.29 8.98 L18.27 8.78 L19.25 8.65 L21 8.55 L22.75 8.65 L23.73 8.78 L24.71 8.98 L26.39 9.47 L28.01 10.14 L28.9 10.6 L29.75 11.11 L31.18 12.12 L31.94 12.77 L32.66 13.47 L33.81 14.78 L34.81 16.21 L35.65 17.74 L36.06 18.65 L36.41 19.59 L36.89 21.27 L37.18 23"/><path class="liq" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72"/><path class="i o" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i o" d="M36.5 44 V30"/><path class="i o" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M21 24.92 L28.48 16.56" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="21" cy="24.92" r="3.4" fill="#FF5F57"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
