// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-warning-simple",
  label: "Gauge warning simple",
  group: "Chart actions",
  story: "Needle swings, warning wobbles",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-warning",
  line: `<g data-part="base"><path class="liq" d="M7.36 33.72 L6.49 32.21 L5.78 30.61 L5.45 29.66 L5.19 28.7 L4.86 26.98 L4.73 25.24 L4.78 23.49 L5.01 21.76 L5.43 20.07 L6.03 18.42 L6.81 16.86 L7.32 16 L7.89 15.18 L9 13.83 L10.25 12.61 L11.02 11.97 L11.83 11.38 L13.32 10.48 L14.91 9.74 L16.56 9.17 L18.27 8.78 L20 8.58 L21 8.55 L22 8.58 L23.73 8.78 L25.44 9.17 L27.09 9.74 L28.68 10.48 L30.17 11.38 L31.56 12.44 L32.3 13.11 L33 13.83 L34.11 15.18 L34.68 16 L35.19 16.86 L35.97 18.42 L36.57 20.07 L36.99 21.76"/><path class="liq" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="base"><path class="i o" d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72"/><path class="i o" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="i o" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M21 24.92 L28.48 16.56" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="21" cy="24.92" r="3.4" fill="#FF5F57"/></g><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5F57"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
