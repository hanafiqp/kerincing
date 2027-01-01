// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hanger-x-simple",
  label: "Hanger x simple",
  group: "Laundry & cleaning actions",
  story: "Hanger swings, x shakes no",
  color: "#12B886",
  accent: "#FF5263",
  body: "wood",
  size: 0.3,
  simple: "hanger-x",
  line: `<g data-part="base"><path class="s n" d="M25.68 34.6 L6.04 34.57 L5.27 34.35 L4.95 34.16 L4.41 33.68 L3.92 32.73 L3.82 31.65 L4 30.93 L4.17 30.59 L4.66 29.95 L4.98 29.67 L21 18.76 L30.04 24.91 L29.79 25.41 L29.3 25.49 L28.85 25.68 L27.27 26.72 L26.6 27.4 L25.85 28.62 L25.32 29.95 L25.13 31.37 L25.16 32.33 L25.37 33.29 L25.74 34.21 Z"/><path d="M16.16 9.96 L16.22 9.22 L16.39 8.5 L16.78 7.59 L17.19 6.97 L17.7 6.42 L18.49 5.82 L19.15 5.49 L19.85 5.26 L20.83 5.12 L21.58 5.15 L22.31 5.3 L23 5.55 L23.65 5.91 L24.24 6.37 L24.91 7.1 L25.3 7.73 L25.5 8.18 L25.72 8.89 L25.84 9.88 L25.75 10.86 L25.47 11.81 L25.14 12.47 L24.7 13.08 L24.36 13.44 L23.79 13.91 L23.15 14.29 L22.46 14.57 L21.74 14.74 L21 14.8 L21 18.76 M25.84 34.6 L6.04 34.57 L5.45 34.42 L4.95 34.16 L4.53 33.81 L4.11 33.23 L3.92 32.73 L3.81 32.02 L3.89 31.29 L4.08 30.76 L4.51 30.1 L4.98 29.67 L21 18.76 L30.24 25.05"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z"/><path class="i" d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 18.76 L37.02 29.67 C39.13 31.26 38.25 34.6 35.52 34.6 H6.48 C3.75 34.6 2.87 31.26 4.98 29.67 Z" fill="#12B886" stroke="#12B886"/><path d="M16.16 9.96 A4.84 4.84 0 1 1 21 14.8 V18.76" fill="none" stroke="#12B886"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
