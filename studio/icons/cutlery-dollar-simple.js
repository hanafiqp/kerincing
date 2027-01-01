// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cutlery-dollar-simple",
  label: "Cutlery dollar simple",
  group: "Kitchen & dining actions",
  story: "Fork taps, dollar chimes",
  color: "#4C9BF5",
  body: "metal",
  size: 0.2,
  simple: "cutlery-dollar",
  line: `<g data-part="base"><path class="liq" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56 M13.52 5.56 v31.68"/><path class="liq" d="M32 23.02 L32 5.56 L30.84 6.21 L29.78 6.97 L28.82 7.84 L27.97 8.82 L27.11 10.08 L26.39 11.48 L25.82 13.01 L25.34 14.91 L25.11 16.45 L24.98 18.07 L24.96 24.92 L30.54 24.92"/></g><g data-part="mark"><path class="liq" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41 M36.5 27.8 V30 M36.5 43.4 V45.6"/></g>`,
  glyph: `<path class="gap i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="gap i" d="M36.5 27.8 V30"/><path class="gap i" d="M36.5 43.4 V45.6"/><g data-part="base"><path class="i o" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56"/><path class="i o" d="M13.52 5.56 v31.68"/><path class="i o" d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04"/></g><g data-part="mark"><path class="i o" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="i o" d="M36.5 27.8 V30"/><path class="i o" d="M36.5 43.4 V45.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 27.8 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M13.52 5.56 v31.68" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g><g data-part="mark"><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M36.5 27.8 V30" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "coin", delay: 150}],
};
