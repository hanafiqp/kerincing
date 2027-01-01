// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-clock-simple",
  label: "Gauge clock simple",
  group: "Chart actions",
  story: "Needle swings, hands tick",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-clock",
  line: `<g data-part="base"><path class="liq" d="M7.36 33.72 L6.49 32.21 L5.78 30.61 L5.31 29.18 L4.94 27.48 L4.75 25.74 L4.74 23.99 L4.93 22.25 L5.29 20.55 L5.84 18.89 L6.57 17.3 L7.46 15.79 L8.51 14.39 L9.7 13.11 L11.02 11.97 L12.46 10.97 L13.99 10.14 L15.61 9.47 L17.29 8.98 L19.01 8.67 L20.75 8.55 L22.5 8.62 L23.98 8.83 L25.68 9.24 L27.32 9.83 L28.9 10.6 L30.38 11.52 L31.75 12.61 L33 13.83 L34.11 15.18 L34.94 16.42 L35.76 17.97 L36.41 19.59"/><path class="liq" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="liq" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="liq" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72"/><path class="i o" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i o" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i o" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M21 24.92 L28.48 16.56" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="21" cy="24.92" r="3.4" fill="#FF5F57"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#FF5F57" stroke-width="4.8"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
