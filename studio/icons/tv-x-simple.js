// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-x-simple",
  label: "TV x simple",
  group: "Device actions",
  story: "Screen flickers, x shakes no",
  color: "#F2B632",
  accent: "#FF5263",
  body: "plastic",
  size: 1.8,
  simple: "tv-x",
  line: `<g data-part="base"><path class="s n" d="M26.89 37.24 L7.75 37.21 L7.26 37.13 L6.33 36.8 L5.5 36.28 L5.13 35.95 L4.8 35.58 L4.28 34.75 L3.95 33.82 L3.84 32.84 L3.87 16.07 L3.95 15.58 L4.28 14.65 L4.51 14.22 L5.13 13.45 L5.9 12.83 L6.33 12.6 L7.26 12.27 L8.24 12.16 L33.76 12.16 L34.74 12.27 L35.67 12.6 L36.5 13.12 L36.87 13.45 L37.2 13.82 L37.72 14.65 L38.05 15.58 L38.13 16.07 L38.16 25.93 L37.32 27.17 L36.66 27.65 L35.16 26.27 L34.3 25.82 L33.37 25.44 L31.41 25.12 L29.51 25.47 L28.62 25.84 L27.04 26.94 L25.93 28.52 L25.54 29.4 L25.23 30.3 L25.19 32.26 L25.38 33.23 L26.19 35.04 L27.55 36.56 Z"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12"/><path d="M27.07 37.24 L7.99 37.23 L7.26 37.13 L6.33 36.8 L5.5 36.28 L4.96 35.77 L4.51 35.18 L4.17 34.52 L3.95 33.82 L3.85 33.09 L3.84 16.56 L3.95 15.58 L4.17 14.88 L4.51 14.22 L5.13 13.45 L5.69 12.97 L6.33 12.6 L7.02 12.33 L7.99 12.17 L33.76 12.16 L34.74 12.27 L35.44 12.49 L36.1 12.83 L36.5 13.12 L37.2 13.82 L37.61 14.43 L37.83 14.88 L38.1 15.82 L38.16 16.56 L38.16 26.18"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z"/><path class="i" d="M13.96 5.12 L21 12.16 L28.04 5.12"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z" fill="#F2B632" stroke="#F2B632"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12" fill="none" stroke="#F2B632"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
